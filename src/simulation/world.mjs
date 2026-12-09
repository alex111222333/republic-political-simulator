// Pure simulation: all changes happen through daily ticks.
const secretary = 'Segretario nazionale';
const treasurer = 'Tesoriere';
const organizer = 'Responsabile organizzativo';
const member = 'Iscritto';
export const FOUNDING_BUDGET = Object.freeze({minimum: 5000, maximum: 25000, defaultValue: 15000});
const templates = [
  ['Unione Conservatrice',8400000,124000,180,142,[organizer,member]],
  ['Partito Socialdemocratico',6200000,96000,140,112,[treasurer,member]],
  ['Alleanza Liberale',2800000,42000,65,58,[organizer,member]],
  ['Rinascita Civica',42000,850,3,0,[secretary,treasurer,member]],
];
const names=['Elena Ricci','Marco Ferri','Giulia Conti','Luca Moretti','Anna Serra','Paolo Martini'];
export const partyNames = templates.map(t=>t[0]);
export function availableRoles(custom, name) {
  return custom ? [secretary,treasurer,organizer,member] : [...(templates.find(t=>t[0]===name)?.[5]||[member])];
}
function buildParty(name,cash,members,offices,seats,available,id) {
  return {id,name,cash,members,offices,seats,arrears:0,income:0,expenses:0,
    officers:[secretary,treasurer,organizer].map((role,i)=>({role,name:available.includes(role)?null:names[(id*3+i)%names.length]}))};
}
export function createWorld({custom,name,role,budget=FOUNDING_BUDGET.defaultValue}) {
  name=name.trim();
  if(!name||!availableRoles(custom,name).includes(role)) throw new Error('Invalid career');
  if(custom && (!Number.isInteger(budget)||budget<FOUNDING_BUDGET.minimum||budget>FOUNDING_BUDGET.maximum)) throw new Error('Invalid budget');
  const parties=templates.map((t,id)=>buildParty(...t,id));
  const partyId=custom?parties.length:partyNames.indexOf(name);
  if(custom) parties.push(buildParty(name,budget,100,0,0,[],partyId));
  const party=parties[partyId];
  party.officers=party.officers.map(o=>o.role===role?{...o,name:'Tu'}:o);
  return {day:0,partyId,role,parties};
}
export function advanceWorld(world,days=1) {
  if(!Number.isInteger(days)||days<1||days>365) throw new Error('Invalid duration');
  let next=world;
  for(let i=0;i<days;i++){
    const day=next.day+1;
    const parties=next.parties.map(p=>{
      // Illustrative balancing model: annual dues accrue daily, office costs monthly.
      const income=Math.round(p.members*30/365);
      const expenses=Math.round((100+p.offices*600+p.members*0.12)/30);
      const available=p.cash+income;
      const due=expenses+p.arrears;
      const paid=Math.min(available,due);
      const cash=available-paid;
      const arrears=due-paid;
      const change=day%30===0?(arrears>0?-Math.ceil(p.members*0.02):Math.floor(p.members*0.003)+1):0;
      return {...p,cash,arrears,members:Math.max(0,p.members+change),income:p.income+income,expenses:p.expenses+paid};
    });
    next={...next,day,parties};
  }
  return next;
}
export function canViewFinances(role){return role===secretary||role===treasurer;}
export function gameDate(day){return new Date(2027,0,1+day);}
