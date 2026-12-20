const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function frontend(){
  function element(){return {value:'',dataset:{},style:{},children:[],events:{},disabled:false,append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x},setAttribute(){},addEventListener(k,f){this.events[k]=f},close(){this.open=false},showModal(){this.open=true},focus(){},querySelectorAll(){return []}}}
  const els={},store={'saint-map-sync-config-v1':JSON.stringify({url:'https://script.google.com/macros/s/test/exec',token:'a'.repeat(64)})},requests=[];
  let result={ok:true,canEdit:true,records:[{row:2,name:'同名',address:'Flushing',region:'c1d5',version:'v1'},{row:3,name:'同名',address:'Flushing 2',region:'c1d5',version:'v2'}],roster:{c1d5:['同名','同名']}};
  const ctx={window:{},document:{getElementById:id=>els[id]??=element(),createElement:element},location:{protocol:'https:',hostname:'example.org'},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setInterval(){},setTimeout,clearTimeout,AbortController,fetch:async(url,opts)=>{requests.push(JSON.parse(opts.body));return {ok:true,json:async()=>result}}};
  vm.createContext(ctx);vm.runInContext(fs.readFileSync('saint-map.js','utf8'),ctx);
  const tick=()=>new Promise(r=>setImmediate(r));
  const buttons=()=>{const out=[];function walk(e){if(e.className==='saint-map-edit-person')out.push(e);e.children.forEach(walk)}walk(els.saintMapAreas);return out;};
  return {els,requests,tick,buttons,setResult:r=>result=r};
}
test('sync enables edit buttons; selected duplicate uses its own row and version',async()=>{
  const f=frontend();f.els.saintMapSyncNow.events.click();await f.tick();assert.equal(f.els.saintMapAdd.disabled,false);
  assert.equal(f.buttons().length,2);f.buttons()[1].events.click({stopPropagation(){}});assert.equal(f.els.saintMapEditAddress.value,'Flushing 2');assert.equal(f.els.saintMapEditName.readOnly,true);
  f.els.saintMapEditAddress.value='Brooklyn';f.setResult({ok:true,canEdit:true,roster:{c2d1:['同名']},records:[{row:3,name:'同名',address:'Brooklyn',region:'c2d1',version:'v3'}]});
  await f.els.saintMapEditForm.events.submit({preventDefault(){}});
  assert.equal(f.requests[1].row,3);assert.equal(f.requests[1].version,'v2');assert.equal(f.requests[1].address,'Brooklyn');assert.equal(f.els.saintMapEditDialog.open,false);assert.match(f.els.saintMapSyncStatus.textContent,/已保存并同步/);
});
test('add request, conflict preserves form and disconnect disables edits',async()=>{
  const f=frontend();f.els.saintMapSyncNow.events.click();await f.tick();f.els.saintMapAdd.events.click();
  f.els.saintMapEditName.value='新记录';f.els.saintMapEditAddress.value='Bayside';f.setResult({ok:false,error:'Conflict'});
  await f.els.saintMapEditForm.events.submit({preventDefault(){}});assert.equal(f.requests[1].action,'saintMapAdd');assert.equal(f.els.saintMapEditDialog.open,true);assert.match(f.els.saintMapEditError.textContent,/已变化/);assert.equal(f.els.saintMapEditAddress.value,'Bayside');assert.equal(f.els.saintMapEditSave.disabled,false);
  f.els.saintMapSyncDisconnect.events.click();assert.equal(f.els.saintMapAdd.disabled,true);assert.equal(f.buttons().length,0);
});
test('old read-only backend remains viewable without offering edits',async()=>{const f=frontend();f.setResult({ok:true,roster:{c1d5:['姓名']}});f.els.saintMapSyncNow.events.click();await f.tick();assert.equal(f.els.saintMapAdd.disabled,true);assert.equal(f.buttons().length,0);assert.match(f.els.saintMapPrivacy.textContent,/更新地图同步脚本/);});
