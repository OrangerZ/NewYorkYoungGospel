// Separate, read-only Google Apps Script web app. Do not paste into the existing invite sync project.
const ROSTER_ID = '1q7g0CxNXlSVsBWmM388ZCsxIS5f13RMcdiDlq2XaJW8';
const ROSTER_TAB = '2026年圣徒名单';
const TOKEN_KEY = 'SAINT_MAP_SYNC_TOKEN';
const UNKNOWN = '地址待确认', OUTSIDE = '大纽约以外';

// Run once from the editor and copy the value from the execution log.
// Calling again returns the existing token; to rotate it, delete the script property first.
function setupSaintMapToken() {
  const props = PropertiesService.getScriptProperties();
  let token = props.getProperty(TOKEN_KEY);
  if (!token) {
    token = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g,'');
    props.setProperty(TOKEN_KEY,token);
  }
  console.log(token);
}
function response_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
function doGet() { return response_({ok:false,error:'POST required'}); }
function sameToken_(a,b) {
  if(typeof a!=='string'||typeof b!=='string'||a.length!==64||b.length!==64)return false;
  let result=0;for(let i=0;i<a.length;i++)result|=a.charCodeAt(i)^b.charCodeAt(i);
  return result===0;
}
function doPost(e) {
  try {
    const body=JSON.parse(e && e.postData && e.postData.contents || '{}');
    const secret=PropertiesService.getScriptProperties().getProperty(TOKEN_KEY);
    if(body.action!=='saintMap'||!sameToken_(body.token,secret))return response_({ok:false,error:'Access denied'});
    const sheet=SpreadsheetApp.openById(ROSTER_ID).getSheetByName(ROSTER_TAB);
    if(!sheet) return response_({ok:false,error:'Roster tab missing'});
    const rows=sheet.getRange(1,1,Math.max(1,sheet.getLastRow()),5).getDisplayValues();
    return response_({ok:true,roster:groupRoster_(rows),fetchedAt:new Date().toISOString()});
  } catch(err) {
    // Never include source addresses, names or credentials in logs or errors.
    return response_({ok:false,error:'Unable to read roster'});
  }
}
function normalize_(v) { return String(v||'').trim().toLowerCase().normalize('NFKC'); }
function region_(address,group) {
  const a=normalize_(address), g=normalize_(group);
  // Explicit location wins over section heading. Match specific localities first.
  const rules=[
    ['c6d0',/\bfort\s*lee\b|李堡|利堡/], ['c6d1',/\bfairview\b/], ['c6d2',/\bhackensack\b/],
    ['c6d3',/\bedgewater\b/], ['c6d4',/\bcliffside park\b/], ['c6d5',/\bpalisades park\b/],
    ['c6d6',/\benglewood\b/], ['c6d7',/\bteaneck\b/], ['c6d8',/\bleonia\b/], ['c6d9',/\bparamus\b/],
    ['c7d0',/\bjersey city\b|\bjsq\b|journal square|泽西市/], ['c7d2',/\bsecaucus\b/],
    ['c7d3',/\bhoboken\b/], ['c7d4',/\bnorth bergen\b/], ['c7d5',/\bunion city\b/], ['c7d6',/\bweehawken\b/],
    ['c8d0',/\blivingston\b/], ['c8d1',/\bcaldwell\b/], ['c8d2',/\bnewark\b/], ['c8d3',/\bmontclair\b/],
    ['c4d0',/\bgreat neck\b|大颈/], ['c4d1',/\bnew hyde park\b/], ['c4d2',/\bjericho\b/], ['c4d3',/\bsyosset\b/],
    ['c5d0',/\bstony brook\b|石溪/],
    ['c1d0',/\bastoria\b/], ['c1d1',/\blong island city\b|\blic\b/], ['c1d3',/\bfresh meadows\b/],
    ['c1d4',/\bauburndale\b/], ['c1d5',/\bflushing\b|法拉盛/], ['c1d6',/\bbayside\b/],
    ['c1d7',/\bjamaica\b/], ['c1d9',/\bwhitestone\b|white stone/],
    ['c1d10',/\bwoodside\b/], ['c1d11',/\bforest hills?\b/], ['c1d12',/\blittle neck\b/], ['c1d13',/\bjackson heights\b/],
    ['c0d0',/morningside heights|上西区|哥大边上|哥大宿舍|upper west side/],
    ['c0d1',/\bmidtown\b|中城|曼岛 lyra|\bw\s*38th\s*st/],
    ['c0d2',/lower manhattan|下城|华尔街|wall street|greenwich village|格林威治村/], ['c0d3',/upper east side|上东区/],
    ['c0d4',/roosevelt island|罗岛|罗斯福岛/], ['c2d0',/coney island/],
    ['c3d0',/staten island|史坦顿岛/],
    [OUTSIDE,/\bphilly\b|philadelphia|\bupenn\b|\bbethlehem\b|\bblue bell\b|\bexton\b|renssel?er|albany|\blenox\b|great barrington|\byale\b|费城/],
    ['c2d1',/\bbrooklyn\b|布鲁克林/], ['c1d8',/\bqueens\b|皇后区/], ['c0d5',/manhattan|曼岛|曼哈顿/]
  ];
  for(const [id,re] of rules)if(re.test(a))return id;
  // LaGuardia Place is in the Washington Square area. Require city context
  // so an airport mention or a similarly named street elsewhere is not enough.
  if(/\bla\s*guardia\s+(?:place|pl)\b/.test(a) &&
     /\bnew york\b|\bmanhattan\b|曼哈顿|曼岛/.test(a))return 'c0d2';
  // These source-specific address shorthands are only used with corroborating group.
  if(/哥大/.test(g)&&/amsterdam ave/.test(a))return 'c0d0';
  if(/曼岛纽大/.test(g)&&/washington st/.test(a))return 'c0d2';
  if(/lic.astoria/.test(g)&&/40th rd/.test(a))return 'c1d1';
  if(/brooklyn/.test(g)&&/bedford ave/.test(a))return 'c2d1';
  if(/lic.astoria/.test(g)&&/skyline/.test(a))return 'c1d2';
  if(/曼岛/.test(g)&&/\bwest\s*$/.test(a))return 'c0d5';
  if(/staten island|史坦顿岛/.test(g)&&!a)return 'c3d0';
  if(/大颈周围/.test(g)&&!a)return 'c4d4';
  if(/philly|albany|lenox|yale/.test(g)&&(!a||a==='工作'))return OUTSIDE;
  // An unspecified or unknown locality is never guessed based on a name or prior row.
  return UNKNOWN;
}
function groupRoster_(rows) {
  let groups={}, group='', header=-1;
  for(let i=0;i<rows.length;i++) {
    if(String(rows[i][1]||'').trim()==='名字' && /住址/.test(rows[i][4]||'')){header=i;break;}
  }
  if(header<0)throw new Error('Unexpected sheet layout');
  for(let i=header+1;i<rows.length;i++) {
    const [number,name,,,address]=rows[i].map(s=>String(s||'').trim());
    if(!name) {
      if(number && !/^\d+$/.test(number))group=number;
      continue;
    }
    const id=region_(address,group);
    (groups[id]||(groups[id]=[])).push(name);
  }
  return groups;
}
