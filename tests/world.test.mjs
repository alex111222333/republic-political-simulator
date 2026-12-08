import test from 'node:test';
import assert from 'node:assert/strict';
import {createWorld,advanceWorld,availableRoles,canViewFinances,gameDate} from '../src/simulation/world.mjs';
test('founding budget and role constraints',()=>{
 const w=createWorld({custom:true,name:'Test',role:'Tesoriere',budget:5000});
 assert.equal(w.parties[w.partyId].cash,5000);
 assert.equal(w.parties[w.partyId].officers.find(o=>o.role==='Tesoriere').name,'Tu');
 assert.throws(()=>createWorld({custom:true,name:'Test',role:'Iscritto',budget:25001}));
 assert(!availableRoles(false,'Unione Conservatrice').includes('Segretario nazionale'));
 assert(canViewFinances('Tesoriere'));assert(!canViewFinances('Iscritto'));
});
test('daily ticks update all parties without mutating input',()=>{
 const w=createWorld({custom:true,name:'Test',role:'Iscritto'});
 const next=advanceWorld(w,30);
 assert.equal(w.day,0);assert.equal(next.day,30);
 assert.equal(w.parties[w.partyId].cash,15000);
 assert.notEqual(next.parties[w.partyId].cash,15000);
 assert.notEqual(next.parties[0].cash,w.parties[0].cash);
 assert.deepEqual(advanceWorld(w,7),advanceWorld(advanceWorld(w,1),6));
 assert.equal(gameDate(8).getDate(),9);
 for(const p of next.parties)assert(p.cash>=0&&p.members>=0&&p.arrears>=0);
});
