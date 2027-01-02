'use strict';
const $=id=>document.getElementById(id);
const games=['chess','xiangqi','gomoku','weiqi','army','jungle','landlord','flight'];
const studies=['chinese','math','english','poetry','idiom','riddle','music','grading'];
const lists={all:games.concat(studies),chessList:games,studyList:studies};
let filter='all';
const pages={
  "sky": {
    "title": "星屿方块",
    "key": "lexue-sky-1",
    "url": "games/sky.html?v=32"
  },
  "ride": {
    "title": "赵云与阿斗",
    "key": "lexue-ride-1",
    "url": "games/ride.html?v=32"
  },
  "night": {
    "title": "躺平守夜",
    "key": "lexue-night-1",
    "url": "games/night.html?v=32"
  },
  "chess": {
    "title": "国际象棋",
    "key": "cloud-chess-v1",
    "url": "games/chess.html?v=32"
  },
  "xiangqi": {
    "title": "中国象棋",
    "key": "landscape-xiangqi-v1",
    "url": "games/xiangqi.html?v=32"
  },
  "gomoku": {
    "title": "五子棋",
    "key": "bamboo-gomoku-v1",
    "url": "games/gomoku.html?v=32"
  },
  "weiqi": {
    "title": "围棋",
    "key": "pine-weiqi-v1",
    "url": "games/weiqi.html?v=32"
  },
  "army": {
    "title": "军棋",
    "key": "jade-army-1",
    "url": "games/army.html?v=32"
  },
  "jungle": {
    "title": "斗兽棋",
    "key": "jade-jungle-1",
    "url": "games/jungle.html?v=32"
  },
  "landlord": {
    "title": "斗地主",
    "key": "landlord-1",
    "url": "games/landlord.html?v=32"
  },
  "flight": {
    "title": "飞行棋",
    "key": "lexue-flight-1",
    "url": "games/flight.html?v=32"
  },
  "poetry": {
    "title": "古诗背诵",
    "key": "lexue-poetry-1",
    "url": "games/poetry.html?v=32"
  },
  "idiom": {
    "title": "成语接龙",
    "key": "lexue-idiom-1",
    "url": "games/idiom.html?v=32"
  },
  "chinese": {
    "title": "语文学习器",
    "key": "school-chinese-1",
    "url": "games/chinese.html?v=32"
  },
  "math": {
    "title": "数学学习器",
    "key": "school-math-1",
    "url": "games/math.html?v=32"
  },
  "english": {
    "title": "英语学习器",
    "key": "school-english-1",
    "url": "games/english.html?v=32"
  },
  "riddle": {
    "title": "脑筋急转弯",
    "key": "school-riddle-1",
    "url": "games/riddle.html?v=32"
  },
  "music": {
    "title": "音乐教室",
    "key": "lexue-music-1",
    "url": "games/music.html?v=32"
  },
  "grading": {
    "title": "作业批改器",
    "key": "lexue-grading-1",
    "url": "games/grading.html?v=32"
  }
};
function showList(){
  $('quests').hidden=filter!=='all';
  $('rideStart').textContent=record('ride')?.state?.fort?'继续守营 →':'布阵守营 →';
  $('nightStart').textContent=record('night')?'继续守夜 →':'守护小屋 →';
  $('launch').textContent=record('sky')?'继续冒险 →':'进入世界 →';
  $('games').innerHTML=lists[filter].map(card).join('');
  $('games').className=filter;
  for(const id of Object.keys(lists))$(id).setAttribute('aria-pressed',filter===id);
}

const arrow='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
const fallback=new Map();
window.gameStore={
  getItem(k){
    if(fallback.has(k))return fallback.get(k);
    try{return localStorage.getItem('qiyuan:'+k);}catch{return null;}
  },
  setItem(k,s){
    fallback.set(k,s);
    try{localStorage.setItem('qiyuan:'+k,s);}catch{}
  }
};
function record(id){
  try{
    const saved=JSON.parse((id==='ride'&&gameStore.getItem(pages[id].key+'-fort'))||gameStore.getItem(pages[id].key));
    if(saved?.started || id==='flight'&&saved?.die || saved?.moves?.length || saved?.round && (saved.round.i>0 || saved.round.answers.length>0 || saved.wrong.length>0))return saved;
  }catch{}
  return null;
}
function card(id){
  const data=record(id),name=pages[id].title;
  return '<button class="card '+id+(data?' resume':'')+'" data-open="'+id+'"><span class="cover"><span class="art"></span></span>'+
    '<span class="name">'+name+'</span><span class="start">'+(studies.includes(id)?(data?'继续学习':'开始学习'):(data?(id==='landlord'?(data.stage==='end'?'查看结果':'继续打牌'):id==='flight'&&data.winner>=0?'查看结果':'继续对弈'):'进入游戏'))+arrow+'</span></button>';
}
function row(id){
  const data=record(id),n=data?.moves?.length;
  const desc=['ride','night'].includes(id)?(id==='ride'?(data.state?.fort?'塔防 · ':'护送 · '):'')+'第 '+(Number(data.level)+1)+' 关 · 已通关 '+data.cleared+' / 3':id==='sky'?'浮岛冒险 · '+(Number(data?.stars)||0)+' 颗星星':id==='flight'?data.n+' 方对弈 · '+(data.winner>=0?'已结束':'已掷 '+(n+(data.die?1:0))+' 次'):id==='landlord'?'人机对战 · '+({bid:'正在叫分',play:'手中还有 '+data.hands[0].length+' 张牌',end:'已结束'})[data.stage]:n?(data.mode==='cpu'?'人机对弈':'双人对弈')+' · 已下 '+n+' 手':'从原存档开始';
  return '<button class="row '+id+'" data-open="'+id+'"><span class="art"></span><span><b>'+pages[id].title+'</b><small>'+desc+'</small></span>'+arrow+'</button>';
}
function showSaves(){
  const current=['sky','ride','night'].concat(games).filter(record);
  $('recent').innerHTML=current.length?current.map(row).join(''):'<p>在大厅里冒险、下棋或打牌后，可以从这里继续。</p>';

  $('archive').showModal();
}
let active='';
let request;
async function route(){
  request?.abort();
  const id=location.hash.startsWith('#sky/')?'sky':location.hash.slice(1);
  const page=Object.hasOwn(pages,id)?pages[id]:null;
  $('archive').close();
  $('lobby').hidden=!!page;$('play').hidden=!page;
  if(!page){
    $('play').replaceChildren();
    document.title='游戏大厅 · 乐学';
    showList();
    if(['sky','ride','night'].includes(active))$(active+'Banner').focus({preventScroll:true});
    else if(active)$('games').querySelector('[data-open="'+active.replace(/\d+$/,'')+'"]')?.focus({preventScroll:true});
    active='';return;
  }
  active=id;document.title=page.title+' · 乐学';
const controller=request=new AbortController();
  const loading=document.createElement('div');loading.id='loading';
  loading.innerHTML='<span role="status"></span><div><button type="button" id="toLobby">返回大厅</button><button type="button" id="retry" hidden>重新加载</button></div>';
  $('play').replaceChildren(loading);
  const status=loading.querySelector('span');
  status.textContent='正在打开'+page.title+'…';
  $('toLobby').onclick=()=>{location.hash='';};
  $('retry').onclick=route;
  const timer=setTimeout(()=>controller.abort(),25000);
  try{
    const reply=await fetch(page.url,{signal:controller.signal});
    if(!reply.ok)throw new Error('load failed');
    const html=await reply.text();
    if(controller!==request || $('play').hidden)return;
    if(!html.includes('id="home"') || !html.includes('</html>'))throw new Error('incomplete');
    const frame=document.createElement('iframe');
    frame.title=page.title;
    if(['idiom','poetry','chinese','math','english','riddle','music'].includes(id))frame.allow="microphone 'self'";
    frame.srcdoc=html;
    $('play').replaceChildren(frame);
    frame.focus();
  }catch{
    if(request!==controller || $('play').hidden)return;
    status.textContent=page.title+'暂时没能打开，请检查网络后重试。';
    $('retry').hidden=false;
  }finally{clearTimeout(timer);}
}
document.addEventListener('click',e=>{
  const tab=e.target.closest('[data-filter]');
  if(tab){filter=tab.dataset.filter;showList();return;}
  const button=e.target.closest('[data-open]');
  if(button)location.hash=button.dataset.open;
  if(e.target===$('archive') || e.target===$('close'))$('archive').close();
});
$('saves').onclick=showSaves;
window.addEventListener('message',e=>{
  if(e.source===$('play').firstElementChild?.contentWindow && e.data==='lobby-home'){
    // Replace the game URL so the browser's Back button doesn't bounce to it.
    try{history.replaceState(null,'',location.href.split('#')[0]);route();}
    catch{location.hash='';}
  }
});
window.addEventListener('hashchange',route);

route();
