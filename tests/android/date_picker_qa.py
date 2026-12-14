"""Black-box UI tests against a disposable Android emulator. No app hooks."""

import calendar
import datetime as dt
import json
import pathlib
import re
import subprocess
import sys
import time
import xml.etree.ElementTree as ET

APP = "com.republic.politicalsimulator"
OUT = pathlib.Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)
RESULTS = []


def adb(*args, binary=False):
    result = subprocess.run(["adb", *args], check=True, capture_output=True, timeout=45)
    return result.stdout if binary else result.stdout.decode("utf-8", errors="replace").strip()


def shell(*args):
    return adb("shell", *args)


def nodes():
    shell("uiautomator", "dump", "/sdcard/republic-qa.xml")
    return list(ET.fromstring(adb("exec-out", "cat", "/sdcard/republic-qa.xml")).iter("node"))


def bounds(node):
    return tuple(map(int, re.findall(r"\d+", node.get("bounds", ""))))


def labels(node):
    return (node.get("text", ""), node.get("content-desc", ""), node.get("resource-id", ""))


def find(pattern, tree, *, enabled=True, predicate=lambda node: True):
    return next((node for node in tree if len(bounds(node)) == 4 and bounds(node)[2] > bounds(node)[0]
                 and bounds(node)[3] > bounds(node)[1] and predicate(node)
                 and (not enabled or node.get("enabled") == "true")
                 and any(re.fullmatch(pattern, value, re.IGNORECASE) for value in labels(node))), None)


def wait(pattern, *, seconds=15, enabled=True, predicate=lambda node: True):
    deadline = time.monotonic() + seconds
    while time.monotonic() < deadline:
        try:
            target = find(pattern, nodes(), enabled=enabled, predicate=predicate)
            if target is not None:
                return target
        except (ET.ParseError, subprocess.CalledProcessError):
            pass
        time.sleep(0.4)
    raise AssertionError(f"UI element not found: {pattern}")


def tap(node):
    x1, y1, x2, y2 = bounds(node)
    shell("input", "tap", str((x1 + x2) // 2), str((y1 + y2) // 2))
    time.sleep(0.4)


def click(pattern, **options):
    tap(wait(pattern, **options))


def screenshot(name):
    (OUT / f"{name}.png").write_bytes(adb("exec-out", "screencap", "-p", binary=True))
    try:
        shell("uiautomator", "dump", "/sdcard/republic-qa.xml")
        (OUT / f"{name}.xml").write_text(adb("exec-out", "cat", "/sdcard/republic-qa.xml"), encoding="utf-8")
    except (ET.ParseError, subprocess.CalledProcessError):
        pass


def swipe(direction, rectangle=None):
    if rectangle is None:
        width, height = map(int, re.findall(r"(\d+)x(\d+)", shell("wm", "size"))[-1])
        rectangle = (0, height // 6, width, height * 9 // 10)
    x1, y1, x2, y2 = rectangle
    x = (x1 + x2) // 2
    upper, lower = y1 + (y2 - y1) // 5, y2 - (y2 - y1) // 5
    start, end = (lower, upper) if direction == "down" else (upper, lower)
    shell("input", "swipe", str(x), str(start), str(x), str(end), "450")
    time.sleep(0.3)


def scroll_find(pattern, *, direction="down", predicate=lambda node: True):
    for movement in (direction, "up" if direction == "down" else "down"):
        previous = None
        for _ in range(16):
            tree = nodes()
            target = find(pattern, tree, predicate=predicate)
            if target is not None:
                return target
            signature = [(labels(n), bounds(n)) for n in tree]
            if signature == previous:
                break
            previous = signature
            swipe(movement)
    raise AssertionError(f"Scrollable UI element not found: {pattern}")


def scroll_click(pattern, **options):
    tap(scroll_find(pattern, **options))


def date_field(label, *, direction="down"):
    print(f"Opening date field: {label}", flush=True)
    # A visible label can be at the bottom of a ScrollView with its WebView still clipped.
    density = int(re.findall(r"\d+", shell("wm", "density"))[-1]) / 160
    for _ in range(3):
        visible = scroll_find(re.escape(label), direction=direction)
        x1, _, x2, label_bottom = bounds(visible)
        tree = nodes()
        scroll_views = [bounds(n) for n in tree if n.get("class") == "android.widget.ScrollView"
                        and len(bounds(n)) == 4]
        if scroll_views:
            viewport = max(scroll_views, key=lambda rect: rect[3] - rect[1])
            if label_bottom + 56 * density > viewport[3]:
                # Move just enough to bring the entire 48dp target into the viewport.
                x = viewport[2] - int(12 * density)
                y = (viewport[1] + viewport[3]) // 2
                shell("input", "swipe", str(x), str(y), str(x), str(y - int(100 * density)), "550")
                continue
        # Prefer the WebView directly below the matching native label.
        candidates = [node for node in tree if node.get("class", "").endswith("WebView")
                      and len(bounds(node)) == 4 and bounds(node)[1] >= label_bottom - 4
                      and bounds(node)[3] - bounds(node)[1] >= 36 * density]
        if candidates:
            field = min(candidates, key=lambda node: bounds(node)[1])
            if bounds(field)[1] - label_bottom <= 24 * density:
                tap(field)
                try:
                    wait(r"SET|OK|android:id/button1", seconds=5)
                    return
                except AssertionError:
                    pass
        # The HTML input may be absent from the accessibility tree because it is transparent.
        # The approved DateField layout has an 8dp gap and a field at least 48dp high.
        if scroll_views and label_bottom + 32 * density < viewport[3]:
            shell("input", "tap", str((x1 + x2) // 2), str(int(label_bottom + 32 * density)))
            try:
                wait(r"SET|OK|android:id/button1", seconds=5)
                return
            except AssertionError:
                pass
        direction = "down"
    raise AssertionError(f"Native date popup did not open for {label}")


MONTH = r"(" + "|".join(calendar.month_name[1:]) + r")\s+(\d{4})"
FULL_DAY = r"(?:[A-Za-z]+,? )?(?:\d{1,2} " + MONTH + r"|(" + "|".join(calendar.month_name[1:]) + r") \d{1,2},? (\d{4}))"


def month_title():
    deadline = time.monotonic() + 15
    while time.monotonic() < deadline:
        tree = nodes()
        node = find(MONTH, tree)
        if node is not None:
            match = next(re.fullmatch(MONTH, value, re.I) for value in labels(node) if re.fullmatch(MONTH, value, re.I))
            return node, list(calendar.month_name).index(match[1].capitalize()), int(match[2])
        # AOSP SimpleMonthView can draw the title without a separate accessibility node.
        for item in tree:
            match = re.fullmatch(FULL_DAY, item.get("content-desc", ""), re.I)
            if match and len(bounds(item)) == 4:
                month, year = (match[1], match[2]) if match[1] else (match[3], match[4])
                return None, list(calendar.month_name).index(month.capitalize()), int(year)
        time.sleep(0.3)
    raise AssertionError("Native calendar month not found")


def select_year(year):
    click(r"android:id/date_picker_header_year|\d{4}")
    for _ in range(24):
        tree = nodes()
        years = [node for node in tree if re.fullmatch(r"\d{4}", node.get("text", ""))
                 and not node.get("resource-id", "").endswith("header_year")
                 and len(bounds(node)) == 4 and bounds(node)[3] > bounds(node)[1]]
        if not years:
            time.sleep(0.5)
            continue
        match = next((node for node in years if node.get("text") == str(year)), None)
        if match is not None:
            tap(match)
            month_title()
            return
        values = [int(node.get("text")) for node in years]
        rect = (min(bounds(n)[0] for n in years), min(bounds(n)[1] for n in years),
                max(bounds(n)[2] for n in years), max(bounds(n)[3] for n in years))
        swipe("up" if year < min(values) else "down", rect)
    raise AssertionError(f"Year {year} was not selectable")


def navigate_month(target):
    _, month, year = month_title()
    if year != target.year:
        select_year(target.year)
    for _ in range(13):
        title, month, year = month_title()
        if (year, month) == (target.year, target.month):
            return
        forward = (year, month) < (target.year, target.month)
        pattern = r"android:id/next|Next month" if forward else r"android:id/prev|Previous month"
        arrow = find(pattern, nodes())
        if arrow is None:
            raise AssertionError(f"Cannot navigate from {month}/{year}: missing {pattern}")
        tap(arrow)
    raise AssertionError(f"Month not reached: {target}")


def day_node(target, *, enabled=True):
    # Android's calendar exposes full dates as content descriptions (en-US emulator).
    month = calendar.month_name[target.month]
    day = target.day
    year = target.year
    pattern = rf"(?:(?:[A-Za-z]+,? )?0?{day} {month} {year}|(?:[A-Za-z]+,? )?{month} {day},? {year}|{day})"
    title, _, _ = month_title()
    bottom = bounds(title)[3] if title is not None else 0
    footer = bounds(wait(r"SET|OK|android:id/button1"))[1]
    return find(pattern, nodes(), enabled=enabled, predicate=lambda n: bounds(n)[1] >= bottom and bounds(n)[3] <= footer)


def choose_date(label, iso, *, cancel=False, direction="down", evidence=None):
    print(f"{'Cancel' if cancel else 'Set'} {label}: {iso}", flush=True)
    target = dt.date.fromisoformat(iso)
    date_field(label, direction=direction)
    navigate_month(target)
    day = day_node(target)
    if day is None:
        raise AssertionError(f"Date is not selectable: {label} {target}")
    tap(day)
    if evidence:
        screenshot(evidence + "-open")
    click(r"CANCEL|android:id/button2" if cancel else r"SET|OK|android:id/button1")
    if evidence:
        screenshot(evidence + "-closed")


def expect_date(label, iso, *, direction="down"):
    print(f"Verify {label}: {iso}", flush=True)
    # Reopen to check the actual native value, not only the rendered display text.
    target = dt.date.fromisoformat(iso)
    date_field(label, direction=direction)
    _, month, year = month_title()
    assert (year, month) == (target.year, target.month), f"Wrong month/year for {label}"
    day = day_node(target)
    assert day is not None and (day.get("selected") == "true" or day.get("checked") == "true"), f"Wrong selected day for {label}: {target}"
    click(r"CANCEL|android:id/button2")


def start_identity():
    shell("am", "force-stop", APP)
    shell("am", "start", "-W", "-n", APP + "/.MainActivity")
    click("Nuova partita", seconds=40)
    click("Nome", predicate=lambda n: n.get("class") == "android.widget.EditText")
    shell("input", "text", "QA%sDate")
    shell("input", "keyevent", "4")  # dismiss keyboard
    wait("Identità")


def identity_case():
    start_identity()
    choose_date("Data di nascita", "1998-04-10", evidence="identity-1998")
    wait("28 anni")
    expect_date("Data di nascita", "1998-04-10")
    choose_date("Data di nascita", "2000-04-10", cancel=True)
    wait("28 anni")
    choose_date("Data di nascita", "2000-04-10", evidence="identity-2000")
    wait("26 anni")
    choose_date("Data di nascita", "2009-01-01", evidence="identity-18")
    wait("18 anni")
    date_field("Data di nascita")
    assert day_node(dt.date(2009, 1, 2)) is None, "17 years old is selectable"
    click(r"CANCEL|android:id/button2")
    choose_date("Data di nascita", "1961-01-02", evidence="identity-65")
    wait("65 anni")
    date_field("Data di nascita")
    assert day_node(dt.date(1961, 1, 1)) is None, "66 years old is selectable"
    click(r"CANCEL|android:id/button2")
    choose_date("Data di nascita", "2000-02-29", evidence="identity-leap")
    expect_date("Data di nascita", "2000-02-29")
    date_field("Data di nascita")
    navigate_month(dt.date(2001, 2, 28))
    assert find(r"29|29 February 2001", nodes()) is None, "Invalid leap day exists"
    click(r"CANCEL|android:id/button2")


def biography_fixture():
    start_identity()
    choose_date("Data di nascita", "1998-04-10")
    click("Continua")
    wait("Biografia")
    scroll_click("Aggiungi un impiego")
    expect_date("Lavoro · Inizio", "2016-04-10", direction="up")
    expect_date("Lavoro · Fine", "2027-01-01")


def biography_case():
    biography_fixture()
    choose_date("Abitazione · Inizio", "2016-04-11", cancel=True, evidence="housing-cancel")
    expect_date("Abitazione · Inizio", "2016-04-10", direction="up")
    scroll_click("Apri biografia avanzata")
    scroll_click("Formazione")
    scroll_click("Aggiungi periodo")
    choose_date("Formazione · Inizio", "2015-04-10", direction="up", evidence="education-pre18")
    expect_date("Formazione · Inizio", "2015-04-10", direction="up")
    scroll_click("Rimuovi periodo di formazione")
    scroll_click("Aggiungi sostegno")
    choose_date("Sostegno · Inizio", "2027-01-01", evidence="support-zero-start")
    expect_date("Sostegno · Fine", "2027-01-01")
    scroll_click("Aggiungi prestito")
    choose_date("Prestito biografico · Data", "2016-04-11", evidence="loan")
    expect_date("Prestito biografico · Data", "2016-04-11", direction="up")
    scroll_click("Rimuovi prestito biografico")
    scroll_click("Indietro")
    choose_date("Data di nascita", "2000-04-10")
    click("Continua")
    wait("Biografia")
    screenshot("biography-incompatible")
    wait(r".*(?:Serve esattamente|Controlla l.età iniziale|fuori dall.intervallo|I periodi partono dai 18 anni|non coprono).*", enabled=False)
    choose_date("Lavoro · Inizio", "2018-04-10", direction="up")
    scroll_click("Riallinea")
    expect_date("Abitazione · Inizio", "2018-04-10", direction="up")
    scroll_click("Continua")
    wait("Personalità")
    scroll_click("Continua")
    wait("Ideologia")
    scroll_click("Continua")
    wait("Riepilogo")
    wait(r"26 anni.*10/04/2000")
    screenshot("summary-before-edit")
    click("Modifica biografia")
    scroll_click("Apri biografia avanzata")
    scroll_click("Aggiungi sostegno")
    choose_date("Sostegno · Inizio", "2018-04-10")
    choose_date("Lavoro · Fine", "2026-01-01", direction="up")
    scroll_click("Torna al riepilogo")
    wait("Riepilogo")
    click("Biografia")
    scroll_find(r".*10/04/2018.*01/01/2026")
    screenshot("summary-recalculated")
    scroll_click("Continua")
    wait("Ingresso in politica")
    click(r"Ingresso in politica, seleziona")
    scroll_click("Rinascita Civica")
    scroll_click("Iscritto")
    scroll_click("Inizia la sessione")
    wait("Bentornato, QA Date", seconds=30)
    screenshot("session-created")


def run_case(name, case):
    try:
        case()
        RESULTS.append({"case": name, "result": "PASS"})
    except Exception as error:
        RESULTS.append({"case": name, "result": "FAIL", "detail": str(error)})
        try:
            screenshot(name + "-failure")
            print("Visible UI on failure:", [labels(node) for node in nodes() if any(labels(node))], flush=True)
        except Exception:
            pass
    print(json.dumps(RESULTS[-1], ensure_ascii=False), flush=True)


if __name__ == "__main__":
    environment = {key: shell(*args) for key, args in {
        "model": ("getprop", "ro.product.model"), "api": ("getprop", "ro.build.version.sdk"),
        "android": ("getprop", "ro.build.version.release"), "locale": ("getprop", "persist.sys.locale"),
        "size": ("wm", "size"), "density": ("wm", "density"),
        "font_scale": ("settings", "get", "system", "font_scale"),
        "webview": ("dumpsys", "webviewupdate"), "night_mode": ("cmd", "uimode", "night"),
    }.items()}
    (OUT / "environment.json").write_text(json.dumps(environment, ensure_ascii=False, indent=2), encoding="utf-8")
    run_case("identity-dates", identity_case)
    run_case("biography-recalculation", biography_case)
    (OUT / "results.json").write_text(json.dumps(RESULTS, ensure_ascii=False, indent=2), encoding="utf-8")
    (OUT / "logcat.txt").write_text(adb("logcat", "-d", "-t", "500"), encoding="utf-8")
    sys.exit(any(row["result"] != "PASS" for row in RESULTS))
