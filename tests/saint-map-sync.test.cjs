const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
function backend(){
  const rows=[['','名字','身份','备注','住址','联系人'],['1','同名','弟兄','保留备注','Flushing','保留联系人'],['2','同名','姊妹','另一条','Brooklyn','联系人二']];
  let writes=0,opened=0,released=0;
  const sheet={getLastRow:()=>rows.length,getRange:(row,col,height=1,width=1)=>({getDisplayValues:()=>rows.slice(row-1,row-1+height).map(r=>r.slice(col-1,col-1+width)),setValue:value=>{writes++;rows[row-1][col-1]=value;}}),appendRow:row=>{writes++;rows.push(row);}};
  const ctx={PropertiesService:{getScriptProperties:()=>({getProperty:()=> 'a'.repeat(64)})},LockService:{getScriptLock:()=>({tryLock:()=>true,hasLock:()=>true,releaseLock:()=>released++})},SpreadsheetApp:{openById:()=>{opened++;return {getSheetByName:()=>sheet}},flush(){}},ContentService:{MimeType:{JSON:'json'},createTextOutput:text=>({setMimeType:()=>JSON.parse(text)})}};
  vm.createContext(ctx);vm.runInContext(fs.readFileSync('saint-map-sync.gs','utf8'),ctx);
  const post=body=>ctx.doPost({postData:{contents:JSON.stringify({token:'a'.repeat(64),...body})}});
  return {rows,post,ctx,stats:()=>({writes,opened,released})};
}
test('authentication checked before sheet access',()=>{const b=backend();assert.equal(b.post({action:'saintMapAdd',token:'x',name:'新',address:'Flushing'}).ok,false);assert.equal(b.stats().opened,0);});
test('edit changes only address of the selected duplicate-name row',()=>{
  const b=backend(),r=b.post({action:'saintMap'}).records[1];
  const result=b.post({action:'saintMapUpdate',row:r.row,version:r.version,address:'La Guardia Place, New York'});
  assert.equal(result.ok,true);assert.equal(b.rows[1][4],'Flushing');assert.equal(b.rows[2][4],'La Guardia Place, New York');assert.equal(b.rows[2][5],'联系人二');assert.equal(b.rows[2][3],'另一条');assert.deepEqual(result.roster.c0d2,['同名']);
});
test('stale edits and moved rows are rejected',()=>{const b=backend(),r=b.post({action:'saintMap'}).records[0];b.rows[1][4]='Bayside';assert.equal(b.post({action:'saintMapUpdate',row:r.row,version:r.version,address:'Brooklyn'}).error,'Conflict');assert.equal(b.stats().writes,0);});
test('add, retry deduplication, validation and new-row grouping',()=>{
  const b=backend();b.rows.push(['Philly','','','','']);
  const body={action:'saintMapAdd',name:'新记录',address:'未知街道'};
  let result=b.post(body);assert.equal(result.ok,true);assert.deepEqual(result.roster['地址待确认'],['新记录']);
  result=b.post(body);assert.equal(result.duplicate,true);assert.equal(b.stats().writes,1);
  assert.equal(b.post({...body,name:''}).error,'Invalid input');assert.equal(b.post({...body,address:'x'.repeat(1001)}).error,'Invalid input');
});
test('formula-like input is written as literal text',()=>{const b=backend();b.post({action:'saintMapAdd',name:'=1+1',address:'=2+2'});assert.deepEqual(Array.from(b.rows.at(-1)),['网站新增',"'=1+1",'','',"'=2+2"]);});
test('unrecognized and spelling-variant addresses',()=>{const b=backend();assert.equal(b.ctx.region_('561 La Guardia Place, 52 W 3rd St, New York,',''),'c0d2');assert.equal(b.ctx.region_('LaGuardia Airport',''),'地址待确认');});
