import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Rack } from './rack.js';
const catalog=[{id:'kick',kind:'kick'},{id:'keys',kind:'tone'},{id:'hat',kind:'hat'}];

test('Le chargement de motifs enregistrés ne révèle ni ne joue aucun widget',()=>{
  const rack=new Rack(catalog);
  rack.loadPatterns({kick:[0,4,8,12],keys:[2,6]});
  assert.deepEqual(rack.widgets,[]);
  assert.deepEqual(rack.audible,[]);
  assert.deepEqual(rack.patterns.kick,[0,4,8,12]);
});
test('Un choix explicite ajoute uniquement le widget choisi, sans doublon',()=>{
  const rack=new Rack(catalog);
  assert.equal(rack.add('unknown'),false);
  assert.equal(rack.add('kick'),true);
  assert.equal(rack.add('kick'),false);
  assert.deepEqual(rack.widgets.map(i=>i.id),['kick']);
  assert.deepEqual(rack.audible.map(i=>i.id),['kick']);
});
test('Changer de preset conserve la sélection et ne joue aucun instrument caché',()=>{
  const rack=new Rack(catalog);rack.add('keys');
  rack.loadPatterns({kick:[0,4],keys:[2,6],hat:[1,3]});
  assert.deepEqual(rack.widgets.map(i=>i.id),['keys']);
  assert.deepEqual(rack.audible.map(i=>i.id),['keys']);
});
test('Couper puis retirer un widget l’exclut de la lecture ; le réajout le réactive',()=>{
  const rack=new Rack(catalog);rack.add('kick');rack.add('keys');
  rack.muted.add('kick');assert.deepEqual(rack.audible.map(i=>i.id),['keys']);
  rack.remove('kick');assert.deepEqual(rack.widgets.map(i=>i.id),['keys']);
  rack.add('kick');assert.deepEqual(rack.audible.map(i=>i.id),['kick','keys']);
  rack.remove('kick');rack.remove('keys');assert.deepEqual(rack.audible,[]);
});
test('Les motifs mal formés sont bornés sans modifier le choix de widgets',()=>{
  const rack=new Rack(catalog);rack.add('kick');
  rack.loadPatterns({kick:[-1,0,0,3,15,16,1.5,'4'],keys:{},hat:null,unknown:[0]});
  assert.deepEqual(rack.patterns,{kick:[0,3,15],keys:[],hat:[]});
  rack.toggle('keys',1);assert.deepEqual(rack.patterns.keys,[]);
  rack.toggle('kick',3);rack.toggle('kick',5);rack.toggle('kick',16);
  assert.deepEqual(rack.patterns.kick,[0,5,15]);
});
test('Un widget communautaire ajouté au catalogue est disponible sans être présélectionné',()=>{
  const rack=new Rack([...catalog,{id:'new-bell',kind:'tone'}]);
  rack.loadPatterns({});assert.deepEqual(rack.widgets,[]);
  assert.equal(rack.add('new-bell'),true);
  assert.deepEqual(rack.widgets.map(i=>i.id),['new-bell']);
  assert.deepEqual(rack.patterns['new-bell'],[]);
});
