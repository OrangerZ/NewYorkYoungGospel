const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const app = fs.readFileSync('app.js', 'utf8');
const context = vm.createContext({});
vm.runInContext(app.match(/function normalizedName\(name\)\{[^\n]+/)[0] + '\n' + app.slice(app.indexOf('  function buildContactGroups('), app.indexOf('  function renderServants(')), context);
const groups = (servants, people) => JSON.parse(JSON.stringify(context.buildContactGroups(servants, people)));

test('contacts include introducers without a servant and preserve list identity', () => {
  const result = groups([], [
    {person:{id:'1', name:'甲', introducer:' 王先生 '}, key:'main'},
    {person:{id:'1', name:'乙', introducer:'王先生'}, key:'flushing'},
    {person:{id:'2', name:'旧资料'}, key:'main'}
  ]);
  assert.equal(result.length, 1);
  assert.equal(result[0].name, '王先生');
  assert.deepEqual(result[0].members.map(m => [m.key, m.roles]), [['main',['介绍人']], ['flushing',['介绍人']]]);
});
test('same contact combines roles once; distinct contacts retain their own roles', () => {
  const servants = [{id:'s1', name:'Alice'}, {id:'s2', name:'未分配人员的服事者'}];
  const result = groups(servants, [
    {person:{id:'1', servantId:'s1', introducer:' alice '}},
    {person:{id:'2', servantId:'s1', introducer:'Bob'}}
  ]);
  assert.equal(result[0].members.length, 2);
  assert.deepEqual(result[0].members.map(m=>m.roles), [['服事者','介绍人'], ['服事者']]);
  assert.equal(result[1].members.length, 0);
  assert.deepEqual(result[2].members[0].roles, ['介绍人']);
  assert.equal(groups([], [{person:{introducer:''}}]).length, 0);
});
test('spreadsheet export retains introducer and supports old records', () => {
  const ctx = vm.createContext({});
  vm.runInContext(fs.readFileSync('google-apps-script.gs', 'utf8'), ctx);
  let exported;
  ctx.getOrCreateSheet_ = () => ({});
  ctx.writeRows_ = (sheet, headers, rows) => {exported = {headers, rows};};
  ctx.writePeopleData_({}, {servants:[]}, {people:[{name:'甲',introducer:'介绍人'}, {name:'乙'}]}, 'test');
  assert.equal(exported.headers.at(-1), '介绍人');
  assert.equal(exported.rows[0].at(-1), '介绍人');
  assert.equal(exported.rows[1].at(-1), '');
});
