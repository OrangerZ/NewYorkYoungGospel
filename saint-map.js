(function () {
  // 2026 roster snapshot, 2026-12-18. Approximate public area centers only.
  const counties = [
  {
    "id": "c0",
    "name": "New York County · 曼哈顿",
    "region": "曼哈顿",
    "lat": 40.783,
    "lng": -73.967,
    "cities": [
      {
        "id": "c0d0",
        "name": "Morningside Heights / 上西区",
        "lat": 40.806,
        "lng": -73.963,
        "count": 5
      },
      {
        "id": "c0d1",
        "name": "Midtown / 中城",
        "lat": 40.754,
        "lng": -73.986,
        "count": 5
      },
      {
        "id": "c0d2",
        "name": "Lower Manhattan / 下城",
        "lat": 40.728,
        "lng": -74.003,
        "count": 4
      },
      {
        "id": "c0d3",
        "name": "Upper East Side / 上东区",
        "lat": 40.774,
        "lng": -73.956,
        "count": 2
      },
      {
        "id": "c0d4",
        "name": "Roosevelt Island / 罗斯福岛",
        "lat": 40.762,
        "lng": -73.95,
        "count": 2
      },
      {
        "id": "c0d5",
        "name": "曼哈顿（社区待确认）",
        "lat": null,
        "lng": null,
        "count": 1
      }
    ]
  },
  {
    "id": "c1",
    "name": "Queens County · 皇后区",
    "region": "皇后区",
    "lat": 40.736,
    "lng": -73.831,
    "cities": [
      {
        "id": "c1d0",
        "name": "Astoria",
        "lat": 40.767,
        "lng": -73.921,
        "count": 1
      },
      {
        "id": "c1d1",
        "name": "Long Island City",
        "lat": 40.747,
        "lng": -73.943,
        "count": 10
      },
      {
        "id": "c1d2",
        "name": "Queens（LIC/Astoria 分组，地址待确认）",
        "lat": null,
        "lng": null,
        "count": 2
      },
      {
        "id": "c1d3",
        "name": "Fresh Meadows",
        "lat": 40.734,
        "lng": -73.794,
        "count": 3
      },
      {
        "id": "c1d4",
        "name": "Auburndale",
        "lat": 40.761,
        "lng": -73.789,
        "count": 1
      },
      {
        "id": "c1d5",
        "name": "Flushing",
        "lat": 40.765,
        "lng": -73.829,
        "count": 11
      },
      {
        "id": "c1d6",
        "name": "Bayside",
        "lat": 40.768,
        "lng": -73.775,
        "count": 5
      },
      {
        "id": "c1d7",
        "name": "Jamaica",
        "lat": 40.699,
        "lng": -73.807,
        "count": 1
      },
      {
        "id": "c1d8",
        "name": "Queens 东南（社区待确认）",
        "lat": null,
        "lng": null,
        "count": 1
      },
      {
        "id": "c1d9",
        "name": "Whitestone",
        "lat": 40.794,
        "lng": -73.817,
        "count": 2
      },
      {
        "id": "c1d10",
        "name": "Woodside",
        "lat": 40.746,
        "lng": -73.903,
        "count": 0
      },
      {
        "id": "c1d11",
        "name": "Forest Hills",
        "lat": 40.719,
        "lng": -73.844,
        "count": 0
      },
      {
        "id": "c1d12",
        "name": "Little Neck",
        "lat": 40.774,
        "lng": -73.735,
        "count": 0
      },
      {
        "id": "c1d13",
        "name": "Jackson Heights",
        "lat": 40.755,
        "lng": -73.883,
        "count": 0
      }
    ]
  },
  {
    "id": "c2",
    "name": "Kings County · 布鲁克林",
    "region": "布鲁克林",
    "lat": 40.659,
    "lng": -73.955,
    "cities": [
      {
        "id": "c2d0",
        "name": "Coney Island",
        "lat": 40.575,
        "lng": -73.982,
        "count": 1
      },
      {
        "id": "c2d1",
        "name": "Brooklyn（社区待确认）",
        "lat": null,
        "lng": null,
        "count": 4
      }
    ]
  },
  {
    "id": "c3",
    "name": "Richmond County · 史坦顿岛",
    "region": "史坦顿岛",
    "lat": 40.578,
    "lng": -74.15,
    "cities": [
      {
        "id": "c3d0",
        "name": "Staten Island（社区未细分）",
        "lat": 40.578,
        "lng": -74.15,
        "count": 3
      }
    ]
  },
  {
    "id": "c4",
    "name": "Nassau County · 长岛",
    "region": "长岛",
    "lat": 40.776,
    "lng": -73.59,
    "cities": [
      {
        "id": "c4d0",
        "name": "Great Neck",
        "lat": 40.787,
        "lng": -73.726,
        "count": 1
      },
      {
        "id": "c4d1",
        "name": "New Hyde Park",
        "lat": 40.735,
        "lng": -73.688,
        "count": 1
      },
      {
        "id": "c4d2",
        "name": "Jericho",
        "lat": 40.792,
        "lng": -73.539,
        "count": 1
      },
      {
        "id": "c4d3",
        "name": "Syosset",
        "lat": 40.826,
        "lng": -73.502,
        "count": 2
      },
      {
        "id": "c4d4",
        "name": "大颈周边（城镇待确认）",
        "lat": null,
        "lng": null,
        "count": 1
      }
    ]
  },
  {
    "id": "c5",
    "name": "Suffolk County · 长岛",
    "region": "长岛",
    "lat": 40.909,
    "lng": -73.122,
    "cities": [
      {
        "id": "c5d0",
        "name": "Stony Brook",
        "lat": 40.913,
        "lng": -73.123,
        "count": 2
      }
    ]
  },
  {
    "id": "c6",
    "name": "Bergen County · 新泽西",
    "region": "新泽西",
    "lat": 40.887,
    "lng": -74.042,
    "cities": [
      {
        "id": "c6d0",
        "name": "Fort Lee",
        "lat": 40.851,
        "lng": -73.971,
        "count": 1
      },
      {
        "id": "c6d1",
        "name": "Fairview",
        "lat": 40.813,
        "lng": -74.002,
        "count": 1
      },
      {
        "id": "c6d2",
        "name": "Hackensack",
        "lat": 40.886,
        "lng": -74.043,
        "count": 1
      },
      {
        "id": "c6d3",
        "name": "Edgewater",
        "lat": 40.827,
        "lng": -73.975,
        "count": 0
      },
      {
        "id": "c6d4",
        "name": "Cliffside Park",
        "lat": 40.821,
        "lng": -73.988,
        "count": 0
      },
      {
        "id": "c6d5",
        "name": "Palisades Park",
        "lat": 40.848,
        "lng": -73.998,
        "count": 0
      },
      {
        "id": "c6d6",
        "name": "Englewood",
        "lat": 40.894,
        "lng": -73.973,
        "count": 0
      },
      {
        "id": "c6d7",
        "name": "Teaneck",
        "lat": 40.898,
        "lng": -74.015,
        "count": 0
      },
      {
        "id": "c6d8",
        "name": "Leonia",
        "lat": 40.866,
        "lng": -73.989,
        "count": 0
      },
      {
        "id": "c6d9",
        "name": "Paramus",
        "lat": 40.944,
        "lng": -74.075,
        "count": 0
      }
    ]
  },
  {
    "id": "c7",
    "name": "Hudson County · 新泽西",
    "region": "新泽西",
    "lat": 40.745,
    "lng": -74.073,
    "cities": [
      {
        "id": "c7d0",
        "name": "Jersey City",
        "lat": 40.717,
        "lng": -74.043,
        "count": 9
      },
      {
        "id": "c7d2",
        "name": "Secaucus",
        "lat": 40.79,
        "lng": -74.056,
        "count": 2
      },
      {
        "id": "c7d3",
        "name": "Hoboken",
        "lat": 40.744,
        "lng": -74.032,
        "count": 0
      },
      {
        "id": "c7d4",
        "name": "North Bergen",
        "lat": 40.804,
        "lng": -74.013,
        "count": 0
      },
      {
        "id": "c7d5",
        "name": "Union City",
        "lat": 40.779,
        "lng": -74.024,
        "count": 0
      },
      {
        "id": "c7d6",
        "name": "Weehawken",
        "lat": 40.769,
        "lng": -74.02,
        "count": 0
      }
    ]
  },
  {
    "id": "c8",
    "name": "Essex County · 新泽西",
    "region": "新泽西",
    "lat": 40.824,
    "lng": -74.29,
    "cities": [
      {
        "id": "c8d0",
        "name": "Livingston",
        "lat": 40.795,
        "lng": -74.315,
        "count": 1
      },
      {
        "id": "c8d1",
        "name": "Caldwell",
        "lat": 40.84,
        "lng": -74.277,
        "count": 1
      },
      {
        "id": "c8d2",
        "name": "Newark",
        "lat": 40.735,
        "lng": -74.172,
        "count": 0
      },
      {
        "id": "c8d3",
        "name": "Montclair",
        "lat": 40.825,
        "lng": -74.209,
        "count": 0
      }
    ]
  }
];
  let total = 104, outside=11, unlocated=5;
  const extras=[{id:'地址待确认',name:'地址待确认',count:unlocated},{id:'大纽约以外',name:'大纽约以外',count:outside}];
  const details=counties.flatMap(c=>c.cities.map(d=>Object.assign(d,{county:c.id,region:c.region})));
  counties.forEach(c=>c.count=c.cities.reduce((s,d)=>s+d.count,0));
  let mapped=counties.reduce((s,c)=>s+c.count,0);
  let cityMapped=details.filter(d=>d.lat!==null).reduce((s,d)=>s+d.count,0);
  const bounds=[[40.45,-74.40],[41.00,-73.04]], detailZoom=11;
  const el=id=>document.getElementById(id);
  const colors={'曼哈顿':'#426f98','皇后区':'#a36d30','布鲁克林':'#468977','史坦顿岛':'#63788c','长岛':'#8164a3','新泽西':'#5175a6'};
  let map, loading, roster, rosterLoading, layer, activeLevel, selected, tileFailed=false, markerMap=new Map();
  const local=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  const SYNC_KEY='saint-map-sync-config-v1';
  let syncing=false, saving=false, lastSync=0, records=[], canEdit=false, editing=null, editConfig=null;
  function syncStatus(message){el('saintMapSyncStatus').textContent=message;}
  function config(){
    try{return JSON.parse(localStorage.getItem(SYNC_KEY)||'null');}catch(_){return null;}
  }
  function validUrl(value){return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(value||'');}
  function applyRoster(data){
    if(!data||typeof data!=='object'||Array.isArray(data))throw new Error('Invalid roster');
    const known=[...details,...extras];
    const keys=new Set(known.map(a=>a.id));
    if(Object.keys(data).some(id=>!keys.has(id)))throw new Error('Region definitions differ');
    const normalized={};
    known.forEach(a=>{
      const value=Object.prototype.hasOwnProperty.call(data,a.id)?data[a.id]:[];
      if(!Array.isArray(value)||value.some(n=>typeof n!=='string'||!n.trim()))throw new Error('Invalid roster entry');
      normalized[a.id]=value;
    });
    roster=normalized;
    known.forEach(a=>a.count=roster[a.id].length);
    counties.forEach(c=>c.count=c.cities.reduce((sum,d)=>sum+d.count,0));
    mapped=counties.reduce((sum,c)=>sum+c.count,0);
    cityMapped=details.filter(d=>d.lat!==null).reduce((sum,d)=>sum+d.count,0);
    unlocated=extras[0].count;outside=extras[1].count;total=mapped+unlocated+outside;
    selected=null;activeLevel=null;renderList();redraw();
    el('saintMapPrivacy').textContent='搜索姓名或点击区域定位。';
  }
  async function syncRoster(){
    if(syncing||saving)return;
    const cfg=config();
    if(!cfg||!validUrl(cfg.url)||! /^[a-f0-9]{64}$/i.test(cfg.token||'')){
      syncStatus('未连接 Google Sheet · 显示区域统计');return;
    }
    syncing=true;syncStatus('正在同步 Google Sheet…');
    const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),25000);
    try {
      const res=await fetch(cfg.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({action:'saintMap',token:cfg.token}),credentials:'omit',cache:'no-store',signal:ctrl.signal});
      if(!res.ok)throw new Error('HTTP error');
      const result=await res.json();
      if(!result.ok)throw new Error('Rejected');
      const latest=config();
      if(!latest||latest.url!==cfg.url||latest.token!==cfg.token)return;
      applySyncResult(result);
      lastSync=Date.now();syncStatus('已同步 · '+new Date(lastSync).toLocaleString('zh-CN',{hour12:false}));
    }catch(_){if(config())syncStatus('同步失败 · 保留'+(lastSync?'上次成功数据':'本地快照')+'，请检查部署地址及密钥');}
    finally{clearTimeout(timer);syncing=false;}
  }
  function applySyncResult(result){
    records=Array.isArray(result.records)?result.records:[];
    canEdit=result.canEdit===true&&Array.isArray(result.records);
    el('saintMapAdd').disabled=!canEdit;
    applyRoster(result.roster);
    el('saintMapPrivacy').textContent=canEdit?'点击姓名修改地址；也可搜索姓名或区域。':'当前接口仅支持查看；更新地图同步脚本后可新增和修改地址。';
  }
  function openEditor(record=null){
    if(!canEdit||saving)return;
    editing=record?{...record}:null;editConfig=config();
    el('saintMapEditTitle').textContent=record?'修改地址':'新增圣徒';
    el('saintMapEditName').value=record?.name||'';
    el('saintMapEditName').readOnly=Boolean(record);
    el('saintMapEditAddress').value=record?.address||'';
    el('saintMapEditError').textContent='';
    el('saintMapEditDialog').showModal();
    el(record?'saintMapEditAddress':'saintMapEditName').focus();
  }
  async function saveRecord(event){
    event.preventDefault();
    if(saving)return;
    const error=el('saintMapEditError'),cfg=config();
    if(!canEdit||!cfg||cfg.url!==editConfig?.url||cfg.token!==editConfig?.token){error.textContent='连接已变化，请重新同步后再编辑。';return;}
    if(syncing){error.textContent='名单正在同步，请稍后再保存。';return;}
    const name=el('saintMapEditName').value.trim(),address=el('saintMapEditAddress').value.trim();
    if(!name||!address){error.textContent='请填写姓名和地址。';return;}
    saving=true;error.textContent='正在保存…';
    el('saintMapEditSave').disabled=true;el('saintMapEditCancel').disabled=true;
    const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),25000);
    try{
      const body=editing?{action:'saintMapUpdate',row:editing.row,version:editing.version,address}:{action:'saintMapAdd',name,address};
      const res=await fetch(cfg.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({...body,token:cfg.token}),credentials:'omit',cache:'no-store',signal:ctrl.signal});
      if(!res.ok)throw new Error('Network');
      const result=await res.json();
      if(!result.ok){
        const messages={Conflict:'该记录已变化，请取消后立即同步，再重新打开修改。',Busy:'其他人正在保存，请稍后重试。','Access denied':'访问密钥无效，请重新连接。','Unknown action':'请先更新 Apps Script 部署，再保存。','Invalid input':'请检查姓名和地址的长度及内容。'};
        throw new Error(messages[result.error]||'保存未确认，请取消后同步查看结果，再决定是否重试。');
      }
      const latest=config();
      if(!latest||latest.url!==cfg.url||latest.token!==cfg.token)throw new Error('连接已变化，请重新同步确认保存结果。');
      applySyncResult(result);lastSync=Date.now();
      const saved=records.find(r=>editing?r.row===editing.row:r.name===name&&r.address===address);
      const unknown=saved?.region==='地址待确认';
      syncStatus((result.duplicate?'相同姓名和地址的记录已存在，未重复新增':unknown?'已保存 · 地址尚未识别地区，可补充城市或社区':'已保存并同步')+' · '+new Date(lastSync).toLocaleTimeString('zh-CN',{hour12:false}));
      el('saintMapEditDialog').close();
      editing=null;
    }catch(err){
      error.textContent=err.name==='AbortError'||err.message==='Network'||err instanceof TypeError?'保存结果未确认，请取消后点击“立即同步”核实，避免重复提交。':err.message;
    }finally{
      clearTimeout(timer);saving=false;
      el('saintMapEditSave').disabled=false;el('saintMapEditCancel').disabled=false;
    }
  }
  function status(message){el('saintMapStatus').textContent=message;}
  const namesFor=a=>a.cities?a.cities.flatMap(d=>namesFor(d)):(roster?.[a.id]||[]);
  const countText=a=>a.count+' 条名单记录';
  function loadRoster(){
    if(rosterLoading)return rosterLoading;
    if(!local){el('saintMapPrivacy').textContent='连接 Google Sheet 后显示姓名并自动更新。';return Promise.resolve();}
    rosterLoading=new Promise(resolve=>{
      const script=document.createElement('script');script.src='saint-map-private.js';
      script.onload=()=>{
        const data=window.SAINT_MAP_ROSTER;
        if(data&&[...details,...extras].every(a=>Array.isArray(data[a.id]||[])&&(data[a.id]||[]).length===a.count)){
          roster=data;el('saintMapPrivacy').textContent='搜索姓名或点击区域定位。';
        }else el('saintMapPrivacy').textContent='实名名单与新版地图不匹配，请检查数据文件。';
        renderList(); refreshLabels(); resolve();
      };
      script.onerror=()=>{el('saintMapPrivacy').textContent='未找到本地实名名单文件。';resolve();};
      document.head.append(script);
    });
    return rosterLoading;
  }
  function loadLeaflet(){
    if(window.L)return Promise.resolve();
    if(loading)return loading;
    loading=new Promise((resolve,reject)=>{
      const css=document.createElement('link');
      css.rel='stylesheet';css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';css.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';css.crossOrigin='anonymous';
      const script=document.createElement('script');
      script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';script.crossOrigin='anonymous';
      let ready=0;const done=()=>{if(++ready===2)resolve();};
      const fail=()=>{script.remove();css.remove();loading=null;reject(new Error('map unavailable'));};
      css.onload=done;script.onload=done;css.onerror=fail;script.onerror=fail;document.head.append(css,script);
    });return loading;
  }
  function nameList(area,names=namesFor(area)){
    const list=document.createElement('div');list.className='saint-map-person-list';
    const used=new Map();
    names.forEach(value=>{
      const index=used.get(value)||0;used.set(value,index+1);
      const record=canEdit?records.filter(r=>r.region===area.id&&r.name===value)[index]:null;
      const item=document.createElement(record?'button':'span');item.textContent=value;
      if(record){
        item.type='button';item.className='saint-map-edit-person';
        item.title='修改地址';item.setAttribute('aria-label',value+'：修改地址');
        item.addEventListener('click',event=>{event.stopPropagation();openEditor(record);});
      }
      list.append(item);
    });return list;
  }
  function mapArea(area){
    if(area.lat!=null)return area;
    const county=counties.find(c=>c.id===area.county);
    return county?{...area,lat:county.lat,lng:county.lng,countyOnly:true}:area;
  }
  function popup(area){
    const root=document.createElement('div');root.className='saint-map-popup';
    const title=document.createElement('strong');title.textContent=area.name;
    const count=document.createElement('p');count.textContent=countText(area)+(area.countyOnly?' · 仅知 County，标记为县域中心，非实际住址':' · 近似区域中心');
    root.append(title,count);
    const names=namesFor(area);
    if(names.length)root.append(nameList(area,names));
    return root;
  }
  function choose(a,drill=true){
    selected=a;highlight();
    if(!map)return;
    if(a.cities){drillCounty(a);return;}
    a=mapArea(a);
    if(a.lat==null)return;
    if(drill){
      map.setView([a.lat,a.lng],Math.max(13,map.getZoom()),{animate:false});
      redraw();
    }
    markerMap.get(a.id)?.marker.openPopup();
  }
  function drillCounty(c){
    const cities=c.cities.filter(d=>d.count>0).map(mapArea);
    map.closePopup();
    if(cities.length>1){
      map.fitBounds(window.L.latLngBounds(cities.map(d=>[d.lat,d.lng])),{padding:[48,48],maxZoom:13,animate:false});
      if(map.getZoom()<detailZoom)map.setView([c.lat,c.lng],detailZoom,{animate:false});
    }else map.setView(cities.length?[cities[0].lat,cities[0].lng]:[c.lat,c.lng],13,{animate:false});
    redraw();
  }
  function highlight(){
    el('saintMapAreas').querySelectorAll('button[data-area]').forEach(b=>b.setAttribute('aria-pressed',String(selected?.id===b.dataset.area)));
  }
  function reset(){
    selected=null;highlight();
    if(map){map.closePopup();map.fitBounds(bounds,{padding:[30,30],maxZoom:10,animate:false});redraw();}
  }
  function groupButton(a,level){
    const b=document.createElement('button');b.type='button';b.dataset.area=a.id;
    b.className=level==='county'?'saint-map-county-button':'saint-map-city-button';
    b.setAttribute('aria-pressed',String(selected?.id===a.id));
    const dot=document.createElement('span');dot.className='saint-map-dot';dot.style.backgroundColor=colors[a.region]||'#9ca3af';
    const title=document.createElement('span');title.className='saint-map-location';title.textContent=a.name;
    const n=document.createElement('strong');n.textContent=a.count;
    b.append(dot,title,n);b.addEventListener('click',()=>choose(a));return b;
  }
  function cityGroup(a,names){
    const g=document.createElement('div');g.className='saint-map-area-group';
    g.append(groupButton(a,'city'));
    if(names.length){
      const list=nameList(a,names);
      if(mapArea(a).lat!=null)list.addEventListener('click',()=>choose(a));
      g.append(list);
    }
    return g;
  }
  function renderList(){
    el('saintMapTotal').textContent=total;el('saintMapMapped').textContent=mapped;
    el('saintMapUnknown').textContent=unlocated;el('saintMapOutside').textContent=outside;
    el('saintMapCityCount').textContent=cityMapped+' 条可细分到城市／社区；'+(mapped-cityMapped)+' 条仅知 county。';
    const list=el('saintMapAreas'),q=el('saintMapSearch').value.trim().toLocaleLowerCase();
    list.replaceChildren();
    const match=s=>s.toLocaleLowerCase().includes(q);
    [...counties].filter(c=>c.count>0).sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name)).forEach(c=>{
      const countyMatch=match(c.name);
      const items=c.cities.filter(a=>a.count>0).map(a=>({a,names:namesFor(a).filter(n=>countyMatch||match(a.name)||match(n)),match:countyMatch||match(a.name)})).filter(x=>x.match||x.names.length);
      if(!items.length)return;
      const g=document.createElement('section');g.className='saint-map-county-group';
      g.append(groupButton(c,'county'));
      [...items].sort((a,b)=>b.a.count-a.a.count||a.a.name.localeCompare(b.a.name)).forEach(x=>g.append(cityGroup(x.a,x.names)));
      list.append(g);
    });
    extras.filter(a=>a.count>0).forEach(a=>{
      const names=namesFor(a).filter(n=>match(a.name)||match(n));
      if(match(a.name)||names.length)list.append(cityGroup(a,names));
    });
    if(!list.children.length){const p=document.createElement('p');p.className='saint-map-privacy';p.textContent='没有匹配的姓名或区域。';list.append(p);}
  }
  function redraw(){
    if(!map)return;
    const zoom=map.getZoom(),level=zoom<detailZoom?'county':'city';
    if(level!==activeLevel){
      activeLevel=level;map.closePopup();layer.clearLayers();markerMap.clear();
      const shown=level==='county'?counties.filter(c=>c.count>0):details.filter(d=>d.count>0).map(mapArea);
      shown.forEach(a=>{
        const size=(level==='county'?27:22)+Math.min(26,Math.sqrt(a.count)*5);
        const color=colors[a.region]||'#64748b';
        const icon=window.L.divIcon({className:'saint-map-icon',html:'<span style="background:'+color+';width:'+size+'px;height:'+size+'px">'+a.count+'</span>',iconSize:[size,size],iconAnchor:[size/2,size/2]});
        const marker=window.L.marker([a.lat,a.lng],{icon,title:a.name+'：'+a.count+' 条',alt:a.name}).addTo(layer);
        if(!a.cities)marker.bindPopup(()=>popup(a),{minWidth:180,maxWidth:300,maxHeight:240,autoPan:true});
        marker.on('click',()=>choose(a,false));
        markerMap.set(a.id,{marker,area:a,size});
      });
    }
    el('saintMapLevel').textContent=level==='county'?'County 总览':'城市／社区';
    status(tileFailed?'底图部分未加载；区域标记仍可使用。':level==='county'?'点击 county 或放大地图，查看其城市与社区。':'点击圆点查看完整姓名；右侧可搜索定位。');
    refreshLabels();
  }
  function refreshLabels(){
    if(!map||!markerMap.size)return;
    // Never display full name stacks permanently. At high zoom, show compact one-line labels
    // only where sufficient space exists, otherwise markers remain clickable.
    const zoom=map.getZoom(),showNames=Boolean(roster&&el('saintMapShowNames').checked&&zoom>=14);
    const view=map.getSize();
    const placed=[];
    const entries=[...markerMap.values()].sort((a,b)=>(b.area.id===selected?.id)-(a.area.id===selected?.id)||b.area.count-a.area.count);
    const visible=entries.map(e=>({e,p:map.latLngToContainerPoint([e.area.lat,e.area.lng])})).filter(({p})=>p.x>=0&&p.x<=view.x&&p.y>=0&&p.y<=view.y);
    const markerBoxes=visible.map(({e,p})=>({id:e.area.id,x:p.x-e.size/2-4,y:p.y-e.size/2-4,w:e.size+8,h:e.size+8}));
    const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
    entries.forEach(({marker})=>{if(marker.getTooltip())marker.unbindTooltip();});
    visible.forEach(({e,p})=>{
      const a=e.area;
      const title=a.cities?a.name.split(' · ')[0]:a.name;
      const n=namesFor(a),short=showNames&&n.length?(' · '+n.slice(0,2).join('、')+(n.length>2?' +'+(n.length-2):'')):'';
      const label=title+short;
      const width=Math.min(230,Math.max(55,Array.from(label).reduce((s,c)=>s+(c.charCodeAt(0)>255?12:7),20)));
      const box={x:p.x+e.size/2+8,y:p.y-12,w:width+5,h:24};
      const fits=box.x+box.w<=view.x&&box.y>=0&&box.y+box.h<=view.y&&!placed.some(b=>overlap(box,b))&&!markerBoxes.some(b=>b.id!==a.id&&overlap(box,b));
      const span=document.createElement('span');span.className='saint-map-compact-label';span.textContent=fits?label:title+' · '+a.count+' 条';
      span.style.width=fits?width+'px':'auto';
      if(fits)placed.push(box);
      e.marker.bindTooltip(span,{permanent:fits,direction:'right',offset:[e.size/2+4,0],opacity:.98,className:'saint-map-leaflet-label'});
    });
  }
  async function show(){
    loadRoster().then(()=>syncRoster());
    if(map){requestAnimationFrame(()=>{map.invalidateSize();redraw();});return;}
    status('正在载入地图…');
    try{
      await loadLeaflet();
      if(map||document.querySelector('.workspace-layout').dataset.view!=='saintMap')return;
      const L=window.L;map=L.map('saintMapCanvas',{scrollWheelZoom:true,minZoom:8,maxZoom:16});
      const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
      tiles.on('tileerror',()=>{tileFailed=true;status('底图部分未加载；区域标记仍可使用。');});
      layer=L.layerGroup().addTo(map);
      map.on('zoomend',redraw);map.on('moveend',refreshLabels);map.on('resize',refreshLabels);
      const previous=selected;reset();if(previous)choose(previous);
    }catch(_){status('在线地图暂时无法加载；仍可查看右侧名单。');}
  }
  renderList();
  el('saintMapAdd').addEventListener('click',()=>openEditor());
  el('saintMapEditForm').addEventListener('submit',saveRecord);
  el('saintMapEditCancel').addEventListener('click',()=>el('saintMapEditDialog').close());
  el('saintMapEditDialog').addEventListener('cancel',event=>{if(saving)event.preventDefault();});
  el('saintMapReset').addEventListener('click',reset);
  el('saintMapSearch').addEventListener('input',renderList);
  el('saintMapShowNames').addEventListener('change',refreshLabels);
  el('saintMapSyncSetup').addEventListener('click',()=>{
    const cfg=config()||{};
    el('saintMapSyncUrl').value=cfg.url||'';
    el('saintMapSyncToken').value=cfg.token||'';el('saintMapSyncError').textContent='';
    el('saintMapSyncDialog').showModal();
  });
  el('saintMapSyncNow').addEventListener('click',()=>loadRoster().then(syncRoster));
  el('saintMapSyncForm').addEventListener('submit',e=>{
    e.preventDefault();
    const url=el('saintMapSyncUrl').value.trim(),token=el('saintMapSyncToken').value.trim();
    if(!validUrl(url)||! /^[a-f0-9]{64}$/i.test(token)){el('saintMapSyncError').textContent='请输入有效的 Apps Script Web App /exec 地址及64位密钥。';return;}
    localStorage.setItem(SYNC_KEY,JSON.stringify({url,token}));
    el('saintMapSyncDialog').close();
    loadRoster().then(syncRoster);
  });
  el('saintMapSyncCancel').addEventListener('click',()=>el('saintMapSyncDialog').close());
  el('saintMapSyncDisconnect').addEventListener('click',()=>{
    localStorage.removeItem(SYNC_KEY);records=[];canEdit=false;el('saintMapAdd').disabled=true;renderList();el('saintMapSyncDialog').close();syncStatus('已断开自动同步 · 刷新网页回到本地快照');
  });
  setInterval(()=>{if(document.visibilityState==='visible'&&document.querySelector('.workspace-layout').dataset.view==='saintMap')syncRoster();},60000);
  window.SaintMap={show};
})();
