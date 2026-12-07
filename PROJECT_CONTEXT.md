# PROJECT CONTEXT
- Path: C:\Users\cookie_cao\Downloads\pawhouse
- Time: 2026-12-07 11:51
- Total files: 12

## 1. FILE LIST
```
.gitignore  (0 KB)
.nojekyll  (0 KB)
index.html  (18.4 KB)
README.md  (5.6 KB)
assets\ambient.js  (10.1 KB)
assets\music.js  (28.8 KB)
assets\pixel.js  (3.2 KB)
assets\room.js  (49.6 KB)
assets\scenes.js  (47.3 KB)
assets\style.css  (12.6 KB)
assets\vpop.js  (7.7 KB)
assets\wildlife.js  (36.5 KB)
```

## 2. SOURCE + CONFIG

### index.html
````html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PawHouse · Pixel 🐾</title>
<meta name="description" content="A pixel-art room with cats and dogs plus calm nature scenes (beach, cliffs, forest, stars, aurora…) and piano, lofi, US/UK oldies and Russian music for studying.">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🐾</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<canvas id="room" aria-label="Pixel room and nature scenes"></canvas>

<div class="top">
  <div class="brand glass"><span style="font-size:22px">🐾</span><div><b>Paw<i>House</i></b><small id="sub">Cats & dogs · pixel</small></div></div>
  <div class="tools glass" role="toolbar" aria-label="Tools">
    <button id="scn" title="Choose a scene"><span>🗺️</span><em>Scenes</em></button>
    <i class="sep"></i>
    <button data-t="hand" class="on room-only" title="Click a pet to pet it"><span>🖐️</span><em>Pet</em></button>
    <button data-t="ball" class="room-only" title="Click the floor to throw a ball for the dogs"><span>🎾</span><em>Ball</em></button>
    <button data-t="laser" class="room-only" title="Move the mouse over the floor, the cats will chase it"><span>🔴</span><em>Laser</em></button>
    <button data-t="yarn" class="room-only" title="Drop a ball of yarn for the cats"><span>🧶</span><em>Yarn</em></button>
    <button id="feed" class="room-only" title="Fill the food bowls"><span>🐟</span><em>Feed</em></button>
    <button id="light" class="room-only" title="Lighting: auto by time / day / night"><span>🕰️</span><em>Auto</em></button>
    <button id="lamp" class="room-only" title="Toggle the floor lamp"><span>💡</span><em>Lamp</em></button>
    <button id="sfx" class="room-only" title="Pet sounds"><span>🔈</span><em>Pet sounds</em></button>
    <button id="amb" class="scene-only" title="Nature sounds (random)"><span>🌿</span><em>Nature</em></button>
    <i class="sep"></i>
    <button id="focus" title="Focus mode: music + 25-minute timer"><span>📖</span><em>Focus</em></button>
  </div>
  <div class="chip glass focusbar" id="fbar">⏳ <span id="ftime">25:00</span></div>
</div>

<aside class="pets glass room-only" id="pets" aria-label="Pets"><h3>Pets <button id="pmin" title="Collapse">➖</button></h3><div id="plist"></div></aside>

<div class="scenes glass" id="scenes" role="dialog" aria-label="Choose a scene">
  <div class="lib-top"><b class="ttl">🗺️ Scenes</b><button id="scx" class="x" title="Close">✕</button></div>
  <div class="sgrid" id="sgrid"></div>
  <div class="ambrow"><span>🌿 Nature sounds</span><input type="range" id="ambvol" min="0" max="100" aria-label="Nature volume"><button id="ambtest" class="mini">▶ Preview</button></div>
</div>

<div class="hint glass" id="hint">🗺️ Open <b>Scenes</b> to visit the beach, cliffs, forest, stars, aurora… · 🎼 opens the music library</div>

<div class="lib glass" id="list" role="dialog" aria-label="Music library">
  <div class="lib-top"><div class="tabs" role="tablist"><button data-tab="piano" class="on">🎹 Piano</button><button data-tab="lofi">🌙 Lofi</button><button data-tab="oldies">📻 Oldies</button><button data-tab="ru">🇷🇺 Russian</button><button data-tab="search">🔎 Search</button></div><button id="libx" class="x" title="Close">✕</button></div>
  <div class="sbox"><span>🔎</span><input id="q" type="search" placeholder="Search songs, artists… (lofi, piano, jazz…)" autocomplete="off"><button id="qgo">Search</button></div>
  <div class="chips" id="chips"></div>
  <div id="tracks" class="tracks"></div>
  <div class="modes"><button data-m="all">🔁 In order</button><button data-m="one">🔂 Repeat one</button><button data-m="shuffle">🔀 Shuffle</button><button class="off" id="off">⏹ Stop music</button></div>
</div>

<div class="player glass" id="player">
  <div class="disc" id="disc" aria-hidden="true"></div>
  <div class="np"><div class="tt"><b id="title">—</b><small id="comp"></small></div>
    <div class="prog"><span id="cur">0:00</span><input type="range" id="seek" min="0" max="1000" value="0" aria-label="Seek"><span id="dur">0:00</span></div></div>
  <div class="ctl"><button id="prev" title="Previous">⏮</button><button id="pp" class="pp" title="Play / pause (Space)">▶</button><button id="next" title="Next">⏭</button><button id="lbtn" title="Music library">🎼</button></div>
  <div class="vol"><button id="mute" style="all:unset;cursor:pointer" title="Mute">🔊</button><input type="range" id="vol" min="0" max="100" value="60" aria-label="Volume"></div>
</div>

<div class="toast glass" id="toast"></div>
<div class="caption" id="cap"><b id="capt"></b><i id="capl"></i></div>

<script src="assets/pixel.js"></script>
<script src="assets/music.js"></script>
<script src="assets/scenes.js"></script>
<script src="assets/wildlife.js"></script>
<script src="assets/ambient.js"></script>
<script src="assets/room.js"></script>
<script>
(function(){
  const $=id=>document.getElementById(id),M=PawMusic,R=PawRoom,AMB=PawAmbient;
  const toast=(t)=>{const e=$('toast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2200)};
  const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  const esc=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  /* ---- scenes ---- */
  const SCN=[{id:'room',name:'Pet House',emoji:'🏠',desc:'Five cats and dogs living their best life',line:''},...PawScenes.list];
  let capT;function caption(s){const c=$('cap');$('capt').textContent=s.emoji+'  '+s.name;$('capl').textContent=s.line||s.desc;c.classList.remove('show');void c.offsetWidth;c.classList.add('show');clearTimeout(capT);capT=setTimeout(()=>c.classList.remove('show'),7500)}
  function setScene(id,quiet){R.scene(id);const s=SCN.find(x=>x.id===id)||SCN[0];document.body.classList.toggle('outdoor',id!=='room');
    $('sub').textContent=id==='room'?'Cats & dogs · pixel':s.emoji+' '+s.name;AMB.scene(id);
    $('sgrid').querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===id));if(!quiet)caption(s)}
  $('sgrid').innerHTML=SCN.map(s=>`<button data-s="${s.id}"><span>${s.emoji}</span><b>${esc(s.name)}</b><small>${esc(s.desc)}</small></button>`).join('');
  $('sgrid').onclick=e=>{const b=e.target.closest('[data-s]');if(b){try{const c=M.ctx();c.state==='suspended'&&c.resume()}catch(_){}setScene(b.dataset.s)}};
  const openScn=v=>{$('scenes').classList.toggle('open',v);$('scn').classList.toggle('on',v)};
  $('scn').onclick=e=>{e.stopPropagation();openScn(!$('scenes').classList.contains('open'))};$('scx').onclick=()=>openScn(false);
  $('ambvol').value=AMB.vol*100;$('ambvol').oninput=e=>AMB.vol=e.target.value/100;
  $('ambtest').onclick=()=>{const id=R.G.scene==='room'?'forest':R.G.scene;AMB.preview(id)};
  const setAmb=v=>{AMB.on=v;$('amb').innerHTML=`<span>${v?'🌿':'🔇'}</span><em>Nature</em>`;$('amb').classList.toggle('on',v)};setAmb(AMB.on);
  $('amb').onclick=()=>{setAmb(!AMB.on);toast(AMB.on?'🌿 Nature sounds on (random, quiet)':'🔇 Nature sounds off')};
  setScene(R.G.scene,true);

  /* ---- tools ---- */
  const TOOL_TIP={hand:'🖐️ Click a pet to pet it',ball:'🎾 Click the floor to throw a ball — the dogs will fetch it',laser:'🔴 Move over the floor — the cats will pounce',yarn:'🧶 Click the floor to drop yarn for the cats'};
  document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));R.tool(b.dataset.t);toast(TOOL_TIP[b.dataset.t])});
  $('feed').onclick=()=>{R.feed();toast('🐟 Bowls filled — here they come!')};
  const LIGHT=[['auto','🕰️','Auto'],['day','☀️','Day'],['night','🌙','Night']];
  const setLight=m=>{const L=LIGHT.find(x=>x[0]===m);$('light').innerHTML=`<span>${L[1]}</span><em>${L[2]}</em>`;R.light(m)};
  setLight(R.G.light);$('light').onclick=()=>{const i=LIGHT.findIndex(x=>x[0]===R.G.light);setLight(LIGHT[(i+1)%3][0]);toast('Lighting: '+LIGHT[(i+1)%3][2])};
  const setLamp=v=>{R.lamp(v);$('lamp').classList.toggle('on',v)};setLamp(R.G.lamp);$('lamp').onclick=()=>{setLamp(!R.G.lamp);toast(R.G.lamp?'💡 Lamp on (glows when it is dark)':'Lamp off')};
  const setSfx=v=>{R.sfx(v);$('sfx').innerHTML=`<span>${v?'🔈':'🔇'}</span><em>Pet sounds</em>`};setSfx(R.G.sfx);$('sfx').onclick=()=>setSfx(!R.G.sfx);

  /* ---- focus mode + timer ---- */
  let fEnd=0,fT=null;
  function setFocus(v){document.body.classList.toggle('focus',v);$('focus').classList.toggle('on',v);R.focus(v);clearInterval(fT);
    if(v){fEnd=Date.now()+25*60e3;if(!M.state().playing)M.play();toast(R.G.scene==='room'?'📖 25-minute focus — the pets are napping, time to concentrate':'📖 25-minute focus — breathe slowly and settle in');
      fT=setInterval(()=>{const left=(fEnd-Date.now())/1000;$('ftime').textContent=fmt(left);if(left<=0){R.chime();setFocus(false);toast('🎉 25 minutes done! Take a 5-minute break')}},500)}
    else $('ftime').textContent='25:00'}
  $('focus').onclick=()=>setFocus(!document.body.classList.contains('focus'));

  /* ---- pet cards ---- */
  const AV={muop:['🐱','#f6c79b'],mun:['🐈‍⬛','#c9c7d6'],bo:['🐕','#f0c08e'],lac:['🐶','#f3d1a8'],xam:['🐱','#cfd5e2']};
  $('plist').innerHTML=R.pets.map(p=>`<div class="pet" data-id="${p.id}"><div class="hd"><div class="av" style="background:${AV[p.id][1]}">${AV[p.id][0]}</div>
    <div><b>${p.name}</b> <small class="sp">${p.sp==='cat'?'cat':'dog'}</small><div class="md"></div></div>
    <div class="bt"><button data-a="call" title="Call over">📣</button><button data-a="pet" title="Pet">💗</button></div></div>
    <div class="bars"><div class="bar"><span>🍖</span><i><b class="h"></b></i></div><div class="bar"><span>😊</span><i><b class="f"></b></i></div><div class="bar"><span>⚡</span><i><b class="e"></b></i></div></div></div>`).join('');
  $('plist').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.closest('.pet').dataset.id;b.dataset.a==='call'?R.call(id):R.pet(id)});
  const col=(v,good)=>{const k=good?v:100-v;return k>60?'#63c74d':k>30?'#feae34':'#e43b44'};
  function refreshPets(){R.pets.forEach(p=>{const el=document.querySelector(`.pet[data-id="${p.id}"]`);el.querySelector('.md').textContent=R.mood(p);
    const fill=(cls,v,good)=>{const b=el.querySelector('.'+cls);b.style.width=(Math.round((good?v:100-v)/10)*10)+'%';b.style.background=col(v,good)};
    fill('h',p.hunger,false);fill('f',p.fun,true);fill('e',p.energy,true)})}
  R.on(ev=>{if(ev==='tick')refreshPets()});refreshPets();
  $('pmin').onclick=()=>{const m=$('pets').classList.toggle('min');$('pmin').textContent=m?'➕':'➖'};
  if(innerWidth<620){$('pets').classList.add('min');$('pmin').textContent='➕'}

  /* ---- music ---- */
  const TABS={
    piano:{off:['🎹 Classical piano · offline',()=>M.piano],on:[['au_piano','🌐 Online piano · Audius']],chips:['relaxing piano','classical piano','piano study','sleep piano']},
    lofi:{off:['🌙 US/UK lofi · synthesized · offline',()=>M.lofi],on:[['au_lofi','🌐 Lofi hip hop · Audius'],['rb_lofi','📻 Radio lofi 24/7 · Radio Browser']],chips:['lofi hip hop','chillhop','lofi jazz','lofi rain','study beats']},
    oldies:{on:[['ia_oldies','💿 US/UK 78rpm records · Internet Archive'],['rb_oldies','📻 US/UK oldies radio · Radio Browser']],chips:['oldies','jazz 1940s','swing','motown','50s rock']},
    ru:{off:['❄️ Russian-style offline lofi',()=>M.lofi.filter(t=>/moscow/i.test(t.id))],on:[['au_ru','🌐 Russian lofi · Audius'],['rb_ru','📻 Russian radio: retro / lofi · Radio Browser'],['ia_ru','💿 Russian records · Internet Archive']],chips:['russian lofi','soviet','russian rock','phonk','soviet retro']},
    search:{chips:['lofi','piano','chill','jazz','oldies','russian']}};
  let tab='piano',lists={},online={},sres={st:'idle',list:[],q:''};
  const dur=t=>t.live?'LIVE':t.sec?fmt(t.sec):'—';
  function row(t,i,key){const on=M.state().track===t,art=t.art?`<img src="${esc(t.art)}" alt="" loading="lazy" onerror="this.remove()">`:`<span>${t.kind==='radio'?'📻':t.kind==='archive'?'💿':t.cat==='lofi'?'🌙':t.cat==='ru'?'🇷🇺':'🎹'}</span>`;
    return`<button class="tr ${on?'cur':''}" data-k="${key}" data-i="${i}"><i class="art">${on&&M.state().playing?'<b class="eq"><s></s><s></s><s></s></b>':art}</i><div class="meta"><b>${esc(t.title)}</b><small>${esc(t.artist)}${t.year?' · '+esc(t.year):''}</small></div>
      <em class="${t.src==='stream'?'onl':''}">${t.kind==='radio'?'LIVE':t.kind==='archive'?'78rpm':t.src==='stream'?'Online':esc(t.mood||'')}</em><span class="d">${dur(t)}</span></button>`}
  function section(title,key,list,extra=''){lists[key]=list;return`<div class="sec"><h4>${title}<span>${list.length} items</span></h4>${extra}${list.map((t,i)=>row(t,i,key)).join('')}</div>`}
  function onlineSec(key,T){const o=online[key]||{st:'idle'};
    if(o.st==='loading')return`<div class="sec"><h4>${T}</h4><p class="note">⏳ Loading…</p></div>`;
    if(o.st==='err')return`<div class="sec"><h4>${T}</h4><p class="note">⚠️ Could not reach this source. <button class="lnk" data-reload="${key}">Retry</button></p></div>`;
    if(o.st==='ok')return section(T,key,o.list,o.list.length?'':'<p class="note">Nothing here yet.</p>');return''}
  function render(){lists={};let h='';const T=TABS[tab];$('tracks').dataset.tab=tab;
    if(tab!=='search'){if(T.off){const l=T.off[1]();if(l.length)h+=section(T.off[0],'off_'+tab,l)}(T.on||[]).forEach(([k,t])=>h+=onlineSec(k,t))}
    else{const off=sres.q?M.findOffline(sres.q):[];
      if(!sres.q)h='<p class="note big">Type a song, artist or genre and press <b>Enter</b>.<br>Searches offline music + the open Audius catalogue.</p>';
      else{if(off.length)h+=section('📀 On this device','s_off',off);
        h+=sres.st==='loading'?'<p class="note">⏳ Searching Audius…</p>':sres.st==='err'?'<p class="note">⚠️ Could not reach Audius.</p>':section(`🌐 Results for “${esc(sres.q)}”`,'s_on',sres.list,sres.list.length?'':'<p class="note">No tracks found.</p>')}}
    $('tracks').innerHTML=h;
    $('chips').innerHTML=(T.chips||[]).map(c=>`<button data-q="${esc(c)}">${esc(c)}</button>`).join('');
    document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
    document.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===M.state().mode))}
  async function loadKey(key,force){const o=online[key]=online[key]||{st:'idle',list:[]};if(o.st==='loading'||(o.st==='ok'&&!force))return;o.st='loading';render();
    try{o.list=await M.loadOnline(key,force);o.st='ok'}catch(e){o.st='err'}render()}
  const loadTab=t=>(TABS[t].on||[]).forEach(([k])=>loadKey(k));
  let sTok=0;async function doSearch(q){q=q.trim();if(!q)return;tab='search';sres={st:'loading',list:[],q};render();const tok=++sTok;
    try{const r=await M.search(q);if(tok!==sTok)return;sres={st:'ok',list:r,q}}catch(e){if(tok!==sTok)return;sres={st:'err',list:[],q}}render()}
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();if(tab!=='search')loadTab(tab);else $('q').focus()});
  $('tracks').onclick=e=>{const rl=e.target.closest('[data-reload]');if(rl){loadKey(rl.dataset.reload,true);return}
    const b=e.target.closest('.tr');if(!b)return;const list=lists[b.dataset.k],t=list[+b.dataset.i];M.setQueue(list);M.play(t);render()};
  $('chips').onclick=e=>{const b=e.target.closest('[data-q]');if(b){$('q').value=b.dataset.q;doSearch(b.dataset.q)}};
  $('q').onkeydown=e=>{if(e.key==='Enter')doSearch($('q').value)};$('qgo').onclick=()=>doSearch($('q').value);
  let qT;$('q').oninput=()=>{clearTimeout(qT);const v=$('q').value;if(v.trim().length>=3)qT=setTimeout(()=>doSearch(v),650)};
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{M.mode(b.dataset.m);render()});
  $('off').onclick=()=>{M.stop();openLib(false);toast('⏹ Music stopped')};
  $('pp').onclick=()=>M.toggle();$('next').onclick=()=>M.next();$('prev').onclick=()=>M.prev();
  const openLib=v=>{$('list').classList.toggle('open',v);$('lbtn').classList.toggle('on',v);if(v){const c=M.state().track&&M.state().track.cat;if(c&&TABS[c])tab=c;render();if(tab!=='search')loadTab(tab)}};
  $('lbtn').onclick=e=>{e.stopPropagation();openLib(!$('list').classList.contains('open'))};$('libx').onclick=()=>openLib(false);
  document.addEventListener('pointerdown',e=>{if(!$('list').contains(e.target)&&!$('lbtn').contains(e.target))openLib(false);
    if(!$('scenes').contains(e.target)&&!$('scn').contains(e.target))openScn(false)});
  let lastVol=.6;$('vol').value=M.state().vol*100;
  $('vol').oninput=e=>{M.vol(e.target.value/100);$('mute').textContent=e.target.value==0?'🔇':'🔊'};
  $('mute').onclick=()=>{const v=M.state().vol;if(v>0){lastVol=v;M.vol(0);$('vol').value=0;$('mute').textContent='🔇'}else{M.vol(lastVol||.6);$('vol').value=(lastVol||.6)*100;$('mute').textContent='🔊'}};
  let seeking=false;$('seek').oninput=()=>seeking=true;$('seek').onchange=e=>{seeking=false;M.seek(e.target.value/1000)};
  let lastErr='';
  function ui(s){const t=s.track;if(!t)return;$('title').textContent=t.title;$('comp').textContent=t.artist+(t.mood?' · '+t.mood:'');
    $('pp').textContent=s.loading?'⏳':s.playing?'⏸':'▶';$('player').classList.toggle('on',s.playing&&!s.loading);
    const d=$('disc');d.style.backgroundImage=t.art?`url("${t.art}")`:'';d.classList.toggle('img',!!t.art);d.dataset.k=t.cat;
    $('dur').textContent=dur(t);$('seek').disabled=!!t.live||!t.sec;if(s.err&&s.err!==lastErr)toast('⚠️ '+s.err);lastErr=s.err;
    if($('list').classList.contains('open'))document.querySelectorAll('.tr').forEach(b=>{const l=lists[b.dataset.k];if(!l)return;b.classList.toggle('cur',l[+b.dataset.i]===t)})}
  M.on(ui);ui(M.state());render();
  setInterval(()=>{const s=M.state();$('cur').textContent=fmt(s.pos);if(!seeking)$('seek').value=s.track&&s.track.sec&&!s.track.live?s.pos/s.track.sec*1000:0},250);
  document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.code==='Space'){e.preventDefault();M.toggle()}else if(e.key==='Escape'){openLib(false);openScn(false)}});
  setTimeout(()=>$('hint').style.display='none',14000);
})();
</script>
</body>
</html>

````

### README.md
````md
# 🐾 PawHouse · Pixel

A calm, pixel-art place to study: a cosy room with five cats and dogs, **13 painterly nature scenes**,
and a music player with classical piano, US/UK lofi, oldies and Russian music.
Pure HTML/CSS/JS — no build step, no images, no audio files. Everything is drawn and synthesized in code.

## 🗺️ Scenes (🗺️ Scenes button)
Rendered at low resolution with soft posterization and light dithering, then upscaled without smoothing.
Each scene uses aerial perspective, rim light, mist, light rays, water reflections and colour grading,
and has a small story element and a short caption. All motion is slowed down for a quiet, unhurried feel.

| Scene | What happens | Nature sounds (random) |
|---|---|---|
| 🏠 Pet House | Five cats and dogs, day/night by real time | pet sounds |
| 🏖️ Golden Hour Beach | Slow waves, sun path on the sea, a sailboat, lighthouse | waves, gulls, wind |
| ⛰️ Cliffside at Dusk | Someone sits at the edge as the sun sets | wind, distant waves, gulls |
| 🌲 Morning Forest | Light rays, drifting mist, a grazing deer | birds, woodpecker, leaves, stream |
| 🌌 Under the Milky Way | Galaxy, shooting stars, tent and campfire | crickets, owl, crackling fire |
| 🌠 Northern Lights | Aurora over a frozen lake, a lit cabin | wind, wolf, cracking ice, owl |
| 🌾 Wheat Fields at Sunset | Windmill, lone oak, a train passing far away | wind, cicadas, birds |
| 🌷 Spring Meadow | Bench under a blossom tree, wildflowers | bees, birds, wind |
| 🌸 Sakura Stream | Wooden bridge, stone lantern, falling petals | stream, birds, wind chimes |
| 🌧️ Rainy Lake | Rain, ripples, lantern on the dock, distant lightning | rain, frogs, drips, thunder |
| ❄️ Snowy Cabin | Moonlight, warm windows, a fox passing by | wind, fire, owl |
| 🏞️ Mountain Lake at Dawn | Mirror lake, mist, a canoe, jumping fish | loon, splash, birds, frogs |
| 🏜️ Desert Moonrise | Huge moon, dunes, a camel caravan | wind, coyote, crickets |
| 💧 Waterfall at Twilight | Falling water, rising spray, fireflies | water, crickets, frogs |

Nature sounds are synthesized with Web Audio and play **sparsely and randomly** at low volume,
with their own 🌿 toggle and volume slider so they never drown out the music.

## 🦊 Wildlife
Every so often an animal that belongs to the scene wanders in and lives a small moment of its own, then leaves.
One story at a time with long quiet gaps in between; a shuffled bag per scene means the same story never plays twice in a row,
and each story also varies its direction, position and timing.

| Scene | Visitors |
|---|---|
| 🏖️ Beach | crab digs into the sand · gull lands and pecks · sea turtle crawls to the surf · dolphins arc offshore · sandpipers chase the waves |
| ⛰️ Cliffside | mountain goat stands by the watcher · rabbit keeps them company · eagle circles · a whale spouts and dives |
| 🌲 Forest | squirrel climbs a tree to eat · fox pounces on a mouse · hedgehog curls into a ball · two rabbits (one on watch) · robin sings on the log |
| 🌌 Milky Way | fox sleeps by the fire · owl perches on the lone tree · bats · hedgehog by the tent · deer on the ridge |
| 🌠 Northern Lights | arctic fox watches the sky then dives into snow · reindeer herd · wolf howls · snowy owl · white hare |
| 🌾 Wheat Fields | rabbit pops out of the wheat · deer bounds across · hawk hovers and dives · fox naps in the sun |
| 🌷 Spring Meadow | bluebird sings on the bench · hedgehog sniffs flowers · doe and fawn graze · rabbit and baby |
| 🌸 Sakura Stream | heron fishes · cat grooms on the bridge · sparrows scatter · koi leap |
| 🌧️ Rainy Lake | frog croaks on a lily pad · duck family · heron shakes off the rain · otter floats and dives |
| ❄️ Snowy Cabin | white hare · deer drawn to the window light · cardinal puffs up on the fence · fox dives for mice · snowy owl |
| 🏞️ Mountain Lake | loon calls and dives · deer drinks at the dock · mallard pair · beaver tows a branch · heron skims the water |
| 🏜️ Desert | fennec fox digs · roadrunner sprints · jackrabbit leaps · coyote calls to the moon · owl on the cactus |
| 💧 Waterfall | heron fishes · raccoon washes its paws · otter plays · bats leave at dusk · deer drinks |

## 🎵 Music library (🎼 button)
| Tab | Content | Source (free, no API key) |
|---|---|---|
| 🎹 Piano | 8 offline classical pieces + online piano | Web Audio · Audius |
| 🌙 Lofi | 10 offline US/UK-style lofi tracks + lofi hip hop / chillhop + 24/7 lofi radio | Audius · Radio Browser |
| 📻 Oldies | Old 78rpm records (US/UK) + US/UK oldies radio | Internet Archive · Radio Browser |
| 🇷🇺 Russian | Russian lofi, Russian retro/lofi radio, Russian records | Audius · Radio Browser · Internet Archive |
| 🔎 Search | Offline music + Audius | |

Radio stations are live streams (LIVE, no seeking). On HTTPS hosting only HTTPS streams are listed.
Offline piano and lofi keep working without a connection. Titles from online sources appear in their original language.

## Structure
```
index.html          UI + controls
assets/style.css    pixel UI
assets/pixel.js     pixel renderer (low resolution, palette / posterize, dithering)
assets/room.js      room, pet AI, toys, lighting
assets/scenes.js    13 painterly nature scenes
assets/wildlife.js  scene wildlife: pixel sprites, behaviour scripts, scheduler
assets/ambient.js   random nature sounds (Web Audio)
assets/music.js     piano + synthesized lofi + Audius + Radio Browser + Internet Archive + player
```

## Deploy
Push to a GitHub repository and enable **GitHub Pages** (branch `main`, folder `/root`). No build needed.

````

### assets\ambient.js
````js
/* =====================================================================
   PawHouse · Nature ambience (synthesized with Web Audio, no files)
   Plays RANDOMLY and sparsely, at low volume so it never drowns out the music.
   ===================================================================== */
(function(){
  const KEY='pawhouse_amb';
  const S=Object.assign({on:true,vol:.5},JSON.parse(localStorage.getItem(KEY)||'{}'));
  const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
  let a=null,bus=null,nb=null;
  const rnd=(x,y)=>x+Math.random()*(y-x);
  function ctx(){if(a)return a;a=window.PawMusic?PawMusic.ctx():new (window.AudioContext||window.webkitAudioContext)();
    bus=a.createGain();bus.gain.value=S.vol;bus.connect(a.destination);
    nb=a.createBuffer(1,a.sampleRate*3,a.sampleRate);const d=nb.getChannelData(0);let b=0;
    for(let i=0;i<d.length;i++){const w=Math.random()*2-1;b=(b+.02*w)/1.02;d[i]=w*.6+b*3}return a}
  function out(pan){const p=a.createStereoPanner?a.createStereoPanner():null,g=a.createGain();if(p){p.pan.value=pan;g.connect(p);p.connect(bus)}else g.connect(bus);return g}
  function noise(t,dur,dst){const s=a.createBufferSource();s.buffer=nb;s.loop=true;s.connect(dst);s.start(t,Math.random()*2);s.stop(t+dur+.1);return s}
  function filt(type,f,q=1){const x=a.createBiquadFilter();x.type=type;x.frequency.value=f;x.Q.value=q;return x}
  function env(g,t,pts){g.gain.setValueAtTime(0,t);pts.forEach(([dt,v])=>g.gain.linearRampToValueAtTime(v,t+dt))}
  function osc(type,f,t,dur,dst){const o=a.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.connect(dst);o.start(t);o.stop(t+dur+.05);return o}

  const SND={
    waves(t,o,k=1){const d=rnd(4,6.5),f=filt('lowpass',300),g=a.createGain();noise(t,d,f);f.connect(g);g.connect(o);
      f.frequency.setValueAtTime(250,t);f.frequency.linearRampToValueAtTime(1400*k,t+d*.45);f.frequency.linearRampToValueAtTime(300,t+d);env(g,t,[[d*.4,.55*k],[d,0]])},
    wavesFar(t,o){SND.waves(t,o,.55)},
    wind(t,o){const d=rnd(4,7),f=filt('bandpass',400,1.6),g=a.createGain();noise(t,d,f);f.connect(g);g.connect(o);
      f.frequency.setValueAtTime(rnd(250,400),t);f.frequency.linearRampToValueAtTime(rnd(700,1100),t+d*.5);f.frequency.linearRampToValueAtTime(350,t+d);env(g,t,[[d*.45,.5],[d,0]])},
    gull(t,o){const n=(rnd(2,4))|0,f=filt('bandpass',1500,1.2),g=a.createGain();f.connect(g);g.connect(o);g.gain.value=0;
      for(let i=0;i<n;i++){const s=t+i*rnd(.28,.4),x=osc('sawtooth',1300,s,.3,f);x.frequency.exponentialRampToValueAtTime(rnd(800,950),s+.25);
        g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.07,s+.03);g.gain.linearRampToValueAtTime(0,s+.27)}},
    birds(t,o){const n=(rnd(3,9))|0,g=a.createGain();g.connect(o);g.gain.value=0;let s=t;const base=rnd(2400,4200);
      for(let i=0;i<n;i++){const d=rnd(.05,.12),x=osc('sine',base*rnd(.85,1.15),s,d,g);x.frequency.exponentialRampToValueAtTime(base*rnd(1.2,1.6),s+d*.6);x.frequency.exponentialRampToValueAtTime(base*rnd(.8,1),s+d);
        g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.05,s+.01);g.gain.linearRampToValueAtTime(0,s+d);s+=d+rnd(.03,.18)}},
    woodpecker(t,o){const n=(rnd(10,18))|0,f=filt('bandpass',1100,3);f.connect(o);
      for(let i=0;i<n;i++){const s=t+i/17,g=a.createGain();g.connect(f);noise(s,.03,g);g.gain.setValueAtTime(.5,s);g.gain.exponentialRampToValueAtTime(.001,s+.025)}},
    leaves(t,o){const d=rnd(1.2,2.2),f=filt('highpass',2800),g=a.createGain();noise(t,d,f);f.connect(g);g.connect(o);g.gain.value=0;
      for(let k=0;k<d;k+=.08)g.gain.linearRampToValueAtTime(rnd(0,.12)*Math.sin(Math.PI*k/d),t+k)},
    stream(t,o){const d=rnd(4,6),f=filt('bandpass',1600,.8),g=a.createGain();noise(t,d,f);f.connect(g);g.connect(o);env(g,t,[[1.2,.22],[d-1,.2],[d,0]]);
      for(let i=0;i<8;i++){const s=t+rnd(.3,d-.3),bg=a.createGain();bg.connect(o);const x=osc('sine',rnd(500,800),s,.06,bg);x.frequency.exponentialRampToValueAtTime(rnd(1200,1900),s+.05);bg.gain.setValueAtTime(.05,s);bg.gain.exponentialRampToValueAtTime(.001,s+.06)}},
    crickets(t,o){const g=a.createGain(),am=a.createGain(),lfo=osc('square',30,t,2.6,am);am.gain.value=.025;g.gain.value=0;am.connect(g.gain);g.connect(o);
      const f=rnd(4200,5200);osc('sine',f,t,2.6,g);const n=(rnd(3,6))|0;for(let i=0;i<n;i++){const s=t+i*.42;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.035,s+.02);g.gain.linearRampToValueAtTime(0,s+.2)}},
    cicada(t,o){const d=rnd(3,5),f=filt('bandpass',rnd(4500,5500),6),g=a.createGain(),am=a.createGain();noise(t,d,f);f.connect(g);g.connect(o);
      const l=osc('sine',rnd(45,70),t,d,am);am.gain.value=.06;am.connect(g.gain);env(g,t,[[d*.4,.12],[d*.8,.1],[d,0]])},
    bees(t,o){const d=rnd(2,3.5),f=filt('bandpass',500,2),g=a.createGain(),x=osc('sawtooth',rnd(200,250),t,d,f),v=osc('sine',rnd(3,6),t,d,(()=>{const m=a.createGain();m.gain.value=12;m.connect(x.frequency);return m})());
      f.connect(g);g.connect(o);env(g,t,[[d*.3,.05],[d*.7,.05],[d,0]])},
    owl(t,o){const f=filt('lowpass',900),g=a.createGain();f.connect(g);g.connect(o);g.gain.value=0;
      [[0,.3],[.5,.55],[1.25,.3]].forEach(([dt,d])=>{const s=t+dt,x=osc('sine',390,s,d,f);x.frequency.linearRampToValueAtTime(340,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.13,s+d*.3);g.gain.linearRampToValueAtTime(0,s+d)})},
    fire(t,o){const n=(rnd(12,28))|0,f=filt('bandpass',2500,1.5);f.connect(o);
      for(let i=0;i<n;i++){const s=t+rnd(0,3),g=a.createGain();g.connect(f);noise(s,.03,g);const v=rnd(.05,.3);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+rnd(.008,.03))}},
    wolf(t,o){const f=filt('lowpass',1400),g=a.createGain(),x=osc('sine',330,t,4,f),h=osc('triangle',660,t,4,(()=>{const m=a.createGain();m.gain.value=.15;m.connect(f);return m})());
      const vib=a.createGain();vib.gain.value=6;osc('sine',5,t,4,vib).connect(vib);vib.connect(x.frequency);
      [x,h].forEach((q,i)=>{const k=i?2:1;q.frequency.setValueAtTime(330*k,t);q.frequency.linearRampToValueAtTime(620*k,t+1);q.frequency.setValueAtTime(620*k,t+2.2);q.frequency.linearRampToValueAtTime(430*k,t+3.8)});
      f.connect(g);g.connect(o);env(g,t,[[.5,.06],[3,.06],[3.9,0]])},
    coyote(t,o){const f=filt('lowpass',2200),g=a.createGain();f.connect(g);g.connect(o);g.gain.value=0;let s=t;
      for(let i=0;i<5;i++){const d=rnd(.12,.22),x=osc('sawtooth',700,s,d,f);x.frequency.linearRampToValueAtTime(rnd(1000,1250),s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.035,s+.02);g.gain.linearRampToValueAtTime(0,s+d);s+=d+rnd(.05,.12)}
      const x=osc('sine',650,s,1.6,f);x.frequency.linearRampToValueAtTime(1000,s+.5);x.frequency.linearRampToValueAtTime(700,s+1.6);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.06,s+.3);g.gain.linearRampToValueAtTime(0,s+1.6)},
    ice(t,o){const g=a.createGain(),x=osc('sine',2600,t,1.2,g);x.frequency.exponentialRampToValueAtTime(180,t+1.1);g.connect(o);env(g,t,[[.01,.04],[1.1,0]]);
      const ng=a.createGain(),f=filt('highpass',2000);noise(t,.06,f);f.connect(ng);ng.connect(o);ng.gain.setValueAtTime(.15,t);ng.gain.exponentialRampToValueAtTime(.001,t+.06)},
    chime(t,o){const sc=[0,2,4,7,9,12,14],n=(rnd(3,6))|0;for(let i=0;i<n;i++){const s=t+i*rnd(.15,.45),g=a.createGain();g.connect(o);
      osc('sine',1046*Math.pow(2,sc[(Math.random()*sc.length)|0]/12),s,3,g);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.035,s+.005);g.gain.exponentialRampToValueAtTime(.0005,s+2.8)}},
    rain(t,o){const d=rnd(5,8),f=filt('highpass',1200),l=filt('lowpass',7000),g=a.createGain();noise(t,d,f);f.connect(l);l.connect(g);g.connect(o);env(g,t,[[d*.4,.22],[d*.7,.2],[d,0]]);
      for(let i=0;i<10;i++)SND.drip(t+rnd(0,d),o,.4)},
    drip(t,o,k=1){const g=a.createGain(),x=osc('sine',rnd(700,1000),t,.08,g);x.frequency.exponentialRampToValueAtTime(rnd(1600,2200),t+.06);g.connect(o);g.gain.setValueAtTime(.07*k,t);g.gain.exponentialRampToValueAtTime(.001,t+.08)},
    frog(t,o){const n=(rnd(2,4))|0,f=filt('lowpass',900),g=a.createGain();f.connect(g);g.connect(o);g.gain.value=0;const base=rnd(140,220);
      for(let i=0;i<n;i++){const s=t+i*rnd(.25,.4),am=a.createGain();osc('square',base,s,.16,am).frequency.linearRampToValueAtTime(base*.8,s+.16);am.connect(f);
        const m=a.createGain();m.gain.value=.5;osc('square',38,s,.16,m);m.connect(am.gain);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.08,s+.02);g.gain.linearRampToValueAtTime(0,s+.16)}},
    thunder(t,o){const d=rnd(3.5,5.5),f=filt('lowpass',160),g=a.createGain();noise(t,d,f);f.connect(g);g.connect(o);g.gain.setValueAtTime(0,t);
      for(let k=0;k<d;k+=.12)g.gain.linearRampToValueAtTime(rnd(.2,.9)*Math.exp(-k*.7)*(k<.3?k/.3:1),t+k);g.gain.linearRampToValueAtTime(0,t+d)},
    loon(t,o){const g=a.createGain(),x=osc('sine',600,t,2,g),v=a.createGain();v.gain.value=8;osc('sine',6,t,2,v);v.connect(x.frequency);
      x.frequency.linearRampToValueAtTime(920,t+.6);x.frequency.setValueAtTime(920,t+1.3);x.frequency.linearRampToValueAtTime(780,t+1.9);g.connect(o);env(g,t,[[.3,.05],[1.6,.05],[2,0]])},
    splash(t,o){const f=filt('bandpass',900,.8),g=a.createGain();noise(t,.5,f);f.connect(g);g.connect(o);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.45);for(let i=0;i<4;i++)SND.drip(t+.2+i*rnd(.08,.2),o,.6)}};

  let scene=null,timer=null;
  function pick(w){const e=Object.entries(w||{});const tot=e.reduce((s,[,v])=>s+v,0);let r=Math.random()*tot;for(const[k,v]of e){if((r-=v)<=0)return k}return e[0]&&e[0][0]}
  function loop(){clearTimeout(timer);timer=setTimeout(()=>{try{if(S.on&&scene&&!document.hidden){ctx();if(a.state==='running'){const n=pick(PawScenes.soundsOf(scene));if(n)play(n)}}}catch(e){}loop()},rnd(6000,16000))}
  function play(n){ctx();if(!SND[n])return;if(a.state==='suspended')a.resume();SND[n](a.currentTime+.05,out(rnd(-.6,.6)))}
  window.PawAmbient={play(n){if(S.on)play(n)},
    scene(id){scene=id==='room'?null:id;if(scene){loop();setTimeout(()=>{try{if(S.on&&a&&a.state==='running'){const n=pick(PawScenes.soundsOf(scene));n&&play(n)}}catch(e){}},1200)}else clearTimeout(timer)},
    get on(){return S.on},set on(v){S.on=v;save()},
    get vol(){return S.vol},set vol(v){S.vol=v;save();if(bus)bus.gain.value=v},
    preview(id){ctx();if(a.state==='suspended')a.resume();const n=pick(PawScenes.soundsOf(id));n&&play(n)}};
})();

````

### assets\music.js
````js
/* =====================================================================
   PawHouse · Music
   🎹 Classical piano (offline) – public-domain works synthesized with Web Audio.
   🌙 Lofi (offline) – US/UK-style lofi, synthesized (jazz chords, lofi drums, vinyl).
   🌐 Online (free, no API key):
      • Audius (api.audius.co) – lofi hip hop / chillhop / piano / Russian lofi uploaded by artists
      • Radio Browser (radio-browser.info) – 24/7 lofi stations, US/UK oldies, Russian retro stations
      • Internet Archive (archive.org) – old 78rpm records (US/UK, Russia)
   ===================================================================== */
(function(){
  const APP='PawHouse';
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,rep=(s,n)=>Array(n).fill(s).join(' ');
  const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  const midi=s=>{const m=s.match(/^([A-G])(#|b)?(-?\d)$/);if(!m)return null;return 12*(+m[3]+1)+NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)};

  /* ================= 1. CLASSICAL PIANO ================= */
  const PIANO=[
    {id:'gymno',title:'Gymnopédie No.1',artist:'Erik Satie',year:1888,bpm:66,loops:3,mood:'Calm · reading',parts:[
      'R/12 R/1 F#5/1 A5/1 G5/1 F#5/1 C#5/1 B4/1 C#5/1 D5/1 A4/3 F#4/3 R/3 R/3 R/3 R/1 F#5/1 A5/1 G5/1 F#5/1 C#5/1 B4/1 C#5/1 D5/1 A4/3 C#5/3 F#5/3 E5/3 D5/3 R/3',
      rep('G2/1 B3+D4+F#4/2 D2/1 A3+C#4+F#4/2',10)]},
    {id:'moon',title:'Moonlight Sonata · I',artist:'L. v. Beethoven',year:1801,bpm:54,loops:4,mood:'Still · focus',parts:[
      'R/16 G#4/.75 G#4/.25 G#4/3 A4/2 G#4/2 F#4/2 B4/2 E4/4',
      rep(rep('G#3/.3333 C#4/.3333 E4/.3334',8)+' '+rep('A3/.3333 C#4/.3333 E4/.3334',2)+' '+rep('A3/.3333 D4/.3333 F#4/.3334',2)+' G#3/.3333 C4/.3333 F#4/.3334 G#3/.3333 C#4/.3333 E4/.3334 G#3/.3333 C#4/.3333 D#4/.3334 F#3/.3333 C4/.3333 D#4/.3334',2),
      rep('C#2+C#3/4 B1+B2/4 A1+A2/2 F#1+F#2/2 G#1+G#2/4',2)]},
    {id:'bach',title:'Prelude in C · BWV 846',artist:'J. S. Bach',year:1722,bpm:62,loops:2,mood:'Steady · studying',gen:'bach'},
    {id:'elise',title:'Für Elise',artist:'L. v. Beethoven',year:1810,bpm:124,loops:6,mood:'Gentle',parts:[
      'E5/.5 D#5/.5 E5/.5 D#5/.5 E5/.5 B4/.5 D5/.5 C5/.5 A4/1 R/.5 C4/.5 E4/.5 A4/.5 B4/1 R/.5 E4/.5 G#4/.5 B4/.5 C5/1 R/.5 E4/.5 '+
      'E5/.5 D#5/.5 E5/.5 D#5/.5 E5/.5 B4/.5 D5/.5 C5/.5 A4/1 R/.5 C4/.5 E4/.5 A4/.5 B4/1 R/.5 E4/.5 C5/.5 B4/.5 A4/2 '+
      'R/.5 B4/.5 C5/.5 D5/.5 E5/1.5 G4/.5 F5/.5 E5/.5 D5/1.5 F4/.5 E5/.5 D5/.5 C5/1.5 E4/.5 D5/.5 C5/.5 B4/1 R/.5 E4/.5 '+
      'E5/.5 D#5/.5 E5/.5 D#5/.5 E5/.5 B4/.5 D5/.5 C5/.5 A4/1 R/.5 C4/.5 E4/.5 A4/.5 B4/1 R/.5 E4/.5 C5/.5 B4/.5 A4/3',
      'R/4 A2/.5 E3/.5 A3/.5 R/1.5 E2/.5 E3/.5 G#3/.5 R/1.5 A2/.5 E3/.5 A3/.5 R/4.5 A2/.5 E3/.5 A3/.5 R/1.5 E2/.5 E3/.5 G#3/.5 R/1.5 A2/.5 E3/.5 A3/1 '+
      'C3/.5 G3/.5 C4/.5 R/1.5 G2/.5 G3/.5 B3/.5 R/1.5 A2/.5 E3/.5 A3/.5 R/1.5 E2/.5 E3/.5 E4/.5 R/1.5 R/4 A2/.5 E3/.5 A3/.5 R/1.5 E2/.5 E3/.5 G#3/.5 R/1.5 A2/.5 E3/.5 A3/2.5']},
    {id:'canon',title:'Canon in D',artist:'J. Pachelbel',year:1680,bpm:70,loops:3,mood:'Warm',parts:[
      'R/16 F#5/2 E5/2 D5/2 C#5/2 B4/2 A4/2 B4/2 C#5/2 D5/2 C#5/2 B4/2 A4/2 G4/2 F#4/2 G4/2 E4/2 '+
      'D5/1 F#5/1 A5/1 G5/1 F#5/1 D5/1 F#5/1 E5/1 D5/1 B4/1 D5/1 A5/1 G5/1 B5/1 A5/1 G5/1 '+
      'F#5/.5 D5/.5 E5/.5 F#5/.5 F#5/.5 A5/.5 B5/.5 C#6/.5 D6/.5 A5/.5 B5/.5 G5/.5 A5/1 F#5/1 G5/.5 B5/.5 A5/.5 G5/.5 F#5/.5 E5/.5 F#5/.5 D5/.5 E5/1 C#5/1 D5/4',
      rep('D3+A3/2 A2+E3/2 B2+F#3/2 F#2+C#3/2 G2+D3/2 D2+A2/2 G2+D3/2 A2+E3/2',5)]},
    {id:'minuet',title:'Minuet in G',artist:'C. Petzold (Notebook A. M. Bach)',year:1725,bpm:112,loops:3,mood:'Elegant',parts:[
      'D5/1 G4/.5 A4/.5 B4/.5 C5/.5 D5/1 G4/1 G4/1 E5/1 C5/.5 D5/.5 E5/.5 F#5/.5 G5/1 G4/1 G4/1 C5/1 D5/.5 C5/.5 B4/.5 A4/.5 B4/1 C5/.5 B4/.5 A4/.5 G4/.5 F#4/1 G4/.5 A4/.5 B4/.5 G4/.5 A4/3 '+
      'D5/1 G4/.5 A4/.5 B4/.5 C5/.5 D5/1 G4/1 G4/1 E5/1 C5/.5 D5/.5 E5/.5 F#5/.5 G5/1 G4/1 G4/1 C5/1 D5/.5 C5/.5 B4/.5 A4/.5 B4/1 C5/.5 B4/.5 A4/.5 G4/.5 A4/1 B4/.5 A4/.5 G4/.5 F#4/.5 G4/3 '+
      'B5/1 G5/.5 A5/.5 B5/.5 G5/.5 A5/1 D5/.5 E5/.5 F#5/.5 D5/.5 G5/1 E5/.5 F#5/.5 G5/.5 D5/.5 C#5/1 B4/.5 C#5/.5 A4/1 A4/.5 B4/.5 C#5/.5 D5/.5 E5/.5 F#5/.5 G5/1 F#5/1 E5/1 F#5/1 A4/1 C#5/1 D5/3 '+
      'D5/1 G4/.5 F#4/.5 G4/1 E5/1 G4/.5 F#4/.5 G4/1 D5/1 C5/1 B4/1 A4/.5 G4/.5 F#4/.5 G4/.5 A4/1 D4/.5 E4/.5 F#4/.5 G4/.5 A4/.5 B4/.5 C5/1 B4/1 A4/1 B4/.5 D5/.5 G4/1 F#4/1 G4/3',
      'G3+B3/2 A3/1 B3/3 C4/3 B3/3 A3/3 G3/3 D4/1 B3/1 G3/1 D4/1 D3/1 C4/1 G3+B3/2 A3/1 B3/3 C4/3 B3/3 A3/3 G3/3 C4/1 D4/1 D3/1 G3/2 G2/1 '+
      'G3/3 F#3/3 E3/3 A3/2 A2/1 A3/3 B3/1 D4/1 C#4/1 D4/1 F#3/1 A3/1 D4/1 D3/1 C4/1 B3/3 C4/3 B3/1 A3/1 G3/1 D4/2 R/1 D3/2 C4/1 E3/3 D3/1 G3/1 D3/1 G2/3']},
    {id:'ode',title:'Ode to Joy',artist:'L. v. Beethoven',year:1824,bpm:92,loops:4,mood:'Cheerful',parts:[
      'E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 E5/1.5 D5/.5 D5/2 E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 D5/1.5 C5/.5 C5/2 '+
      'D5 D5 E5 C5 D5 E5/.5 F5/.5 E5 C5 D5 E5/.5 F5/.5 E5 D5 C5 D5 G4/2 E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 D5/1.5 C5/.5 C5/2',
      'C3+G3/2 E3/2 G2/2 B2/2 C3+G3/2 E3/2 G2/2 B2/2 C3+G3/2 E3/2 G2/2 B2/2 C3+G3/2 E3/2 G2/2 C3/2 G2/2 C3/2 G2/2 C3/2 G2/2 C3/2 G2/2 B2/2 C3+G3/2 E3/2 G2/2 B2/2 C3+G3/2 E3/2 G2/2 C3/2']},
    {id:'twinkle',title:'Ah! vous dirai-je, Maman',artist:'W. A. Mozart',year:1781,bpm:96,loops:5,mood:'Lullaby',parts:[
      'C5 C5 G5 G5 A5 A5 G5/2 F5 F5 E5 E5 D5 D5 C5/2 G5 G5 F5 F5 E5 E5 D5/2 G5 G5 F5 F5 E5 E5 D5/2 C5 C5 G5 G5 A5 A5 G5/2 F5 F5 E5 E5 D5 D5 C5/2',
      'C3/2 E3/2 F3/2 C3/2 F3/2 C3/2 G2/2 C3/2 C3/2 F3/2 C3/2 G2/2 C3/2 F3/2 C3/2 G2/2 C3/2 E3/2 F3/2 C3/2 F3/2 C3/2 G2/2 C3/2']},
  ];
  const BACH=['C4 E4 G4 C5 E5','C4 D4 A4 D5 F5','B3 D4 G4 D5 F5','C4 E4 G4 C5 E5','C4 E4 A4 E5 A5','C4 D4 F#4 A4 D5','B3 D4 G4 D5 G5','B3 C4 E4 G4 C5',
    'A3 C4 E4 G4 C5','D3 A3 D4 F#4 C5','G3 B3 D4 G4 B4','G3 Bb3 E4 G4 C#5','F3 A3 D4 A4 D5','F3 Ab3 D4 F4 B4','E3 G3 C4 G4 C5','E3 F3 A3 C4 F4',
    'D3 F3 A3 C4 F4','G2 D3 G3 B3 F4','C3 E3 G3 C4 E4','C3 G3 Bb3 C4 E4','F2 F3 A3 C4 E4','F#2 C3 A3 C4 Eb4','Ab2 F3 B3 C4 D4','G2 F3 G3 B3 D4',
    'G2 E3 G3 C4 E4','G2 D3 G3 C4 F4','G2 D3 G3 B3 F4','G2 Eb3 A3 C4 F#4','G2 E3 G3 C4 G4','G2 D3 G3 C4 F4','G2 D3 G3 B3 F4','C2 C3 G3 Bb3 E4','C2 C3 F3 A3 F4','C2 B2 G3 D4 F4'];
  function bachEvents(){const ev=[];BACH.forEach((ch,b)=>{const n=ch.split(' ').map(midi),t0=b*4;
    for(const h of[0,2]){ev.push([t0+h,n[0],2,1,.2]);ev.push([t0+h+.25,n[1],1.75,1,.17]);const seq=[n[2],n[3],n[4],n[2],n[3],n[4]];seq.forEach((m,i)=>ev.push([t0+h+.5+i*.25,m,.5,0,.2+(i===0?.03:0)]))}});
    const end=BACH.length*4;['C2','C3','E3','G3','C4','E4'].forEach((x,i)=>ev.push([end+i*.12,midi(x),6,1,.22]));return{ev,len:end+7}}
  function parse(str,part){let t=0;const ev=[];for(const tok of str.trim().split(/\s+/)){const[n,d0]=tok.split('/');const d=parseFloat(d0||1);
    if(n!=='R')for(const x of n.split('+')){const m=midi(x);if(m!=null)ev.push([t,m,d,part,part===0?.3:.17])}t+=d}return{ev,len:t}}
  PIANO.forEach(tr=>{let base,len;
    if(tr.gen==='bach'){const r=bachEvents();base=r.ev;len=r.len}
    else{base=[];len=0;tr.parts.forEach((p,i)=>{const r=parse(p,i);base=base.concat(r.ev);len=Math.max(len,r.len)})}
    const ev=[];for(let k=0;k<tr.loops;k++){const dyn=[1,.78,.92,.7,.95,.85][k%6],oct=(k===1&&tr.id!=='moon'&&tr.id!=='bach')?12:0,gap=k*(len+1);
      base.forEach(e=>{const m=e[3]===0?e[1]+(oct&&e[1]<84?oct:0):e[1];ev.push([e[0]+gap,m,e[2],e[3],e[4]*dyn])})}
    ev.sort((a,b)=>a[0]-b[0]);tr.ev=ev;tr.len=tr.loops*(len+1);tr.sec=tr.len*60/tr.bpm;tr.kind='piano';tr.src='synth';tr.cat='piano'});

  /* ================= 2. OFFLINE LOFI (US/UK style, synthesized) ================= */
  // scales: dorian, minor pentatonic, major pentatonic, lydian, aeolian
  const SC={dor:[0,2,3,5,7,9,10],mpent:[0,3,5,7,10],maj:[0,2,4,7,9],lyd:[0,2,4,6,7,9,11],aeo:[0,2,3,5,7,8,10]};
  const LOFI=[
    {id:'rainy-window',title:'Rainy Window',bpm:74,key:62,scale:'dor',prog:[[0,3,7,10,14],[5,9,12,15],[10,14,17,21],[3,7,10,14]],seed:11,mood:'Rainfall · reading',rain:1},
    {id:'coffee-vinyl',title:'Coffee & Vinyl',bpm:82,key:60,scale:'maj',prog:[[5,9,12,16],[4,7,11,14],[2,5,9,12],[0,4,7,11]],seed:23,mood:'Gentle morning'},
    {id:'3am-study',title:'3AM Study Session',bpm:78,key:57,scale:'aeo',prog:[[0,3,7,10,14],[5,8,12,15],[10,14,17,21],[3,7,10,14]],seed:37,mood:'Late night · focus'},
    {id:'london-drizzle',title:'London Drizzle',bpm:70,key:63,scale:'dor',prog:[[0,3,7,10],[5,9,12,15],[3,7,10,14],[7,10,14,17]],seed:41,mood:'Drizzle',rain:1},
    {id:'brooklyn-roof',title:'Brooklyn Rooftop',bpm:86,key:65,scale:'mpent',prog:[[0,3,7,10],[5,8,12,15],[3,7,10,14],[7,10,14,17]],seed:53,mood:'City sunset'},
    {id:'late-diner',title:'Late Night Diner',bpm:76,key:64,scale:'lyd',prog:[[0,4,7,11,14],[2,6,9,12],[9,12,16,19],[7,11,14,17]],seed:67,mood:'Nostalgic'},
    {id:'sunday-tape',title:'Sunday Morning Tape',bpm:80,key:62,scale:'maj',prog:[[0,7,12,16],[5,9,12,16],[0,4,7,11],[7,11,14,17]],seed:71,mood:'Peaceful'},
    {id:'midnight-subway',title:'Midnight Subway',bpm:84,key:59,scale:'aeo',prog:[[0,3,7,10],[8,12,15,19],[5,8,12,15],[7,11,14,17]],seed:89,mood:'Wandering'},
    {id:'autumn-notebook',title:'Autumn Notebook',bpm:72,key:61,scale:'dor',prog:[[5,9,12,16],[7,10,14,17],[3,7,10,14],[0,3,7,10]],seed:97,mood:'Dreamy'},
    {id:'moscow-snow',title:'Moscow Snowfall',bpm:68,key:60,scale:'aeo',prog:[[0,3,7,10],[8,12,15,19],[3,7,10,14],[7,11,14,17]],seed:103,mood:'Snowfall · Russian'},
  ];
  function rng(seed){let s=seed*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280}}
  function lofiEvents(tr){const R=rng(tr.seed),ev=[],K=tr.key,sc=SC[tr.scale],bars=96;
    const deg=n=>{const o=Math.floor(n/sc.length),i=((n%sc.length)+sc.length)%sc.length;return K+12+o*12+sc[i]};
    // 2 motifs × 2 bars, with variation
    const motif=()=>{const m=[];let pos=0,n=Math.floor(R()*5)+2;while(pos<8){const d=[.5,.5,1,1,1.5,2][Math.floor(R()*6)];if(R()<.22){pos+=d;continue}
      n+=Math.floor(R()*5)-2;n=clamp(n,0,9);m.push([pos,n,Math.min(d,8-pos)]);pos+=d}return m};
    const A=motif(),B=motif();
    const sect=b=>b<4?'intro':b<20?'a':b<40?'b':b<48?'break':b<72?'c':b<88?'b2':'outro';
    for(let b=0;b<bars;b++){const s=sect(b),t0=b*4,ch=tr.prog[b%tr.prog.length],root=K-12+ch[0];
      // keys (rhodes) – soft arpeggio
      const fade=s==='outro'?1-(b-88)/8:1;
      ch.forEach((iv,i)=>ev.push([t0+i*.035,K+iv,3.8,'keys',.11*fade]));
      if(s!=='intro'&&s!=='break'){ev.push([t0+2.5,K+ch[1]+12,.9,'keys',.05*fade])}
      // bass
      if(s!=='intro'){ev.push([t0,root,1.6,'bass',.32*fade]);ev.push([t0+2.5,root+(R()<.5?7:12),1,'bass',.24*fade]);if(R()<.3)ev.push([t0+3.5,root+5,.5,'bass',.18*fade])}
      // drums (swing)
      if(s==='a'||s==='b'||s==='c'||s==='b2'){const sw=.08;
        ev.push([t0,0,0,'kick',.55]);ev.push([t0+2.5+(R()<.4?.5:0),0,0,'kick',.42]);if(R()<.3)ev.push([t0+1.75,0,0,'kick',.3]);
        ev.push([t0+1,0,0,'snare',.32]);ev.push([t0+3,0,0,'snare',.32]);
        for(let h=0;h<8;h++)ev.push([t0+h*.5+(h%2?sw:0),0,0,'hat',h%2?.1:.16])}
      // melody (plucked piano tone)
      if(s==='b'||s==='c'||s==='b2'){const mo=(s==='c'?B:A),off=(b%2)*4;mo.forEach(([p,n,d])=>{if(p>=off&&p<off+4){const nn=s==='c'&&R()<.25?n+1:n;ev.push([t0+(p-off)+(R()<.3?.04:0),deg(nn),d*.9,'pluck',.2*fade])}})}
      if(s==='break'&&b%2===0){ev.push([t0,deg(Math.floor(R()*5)+3),3,'pluck',.12])}}
    return{ev:ev.sort((a,b)=>a[0]-b[0]),len:bars*4+2}}
  LOFI.forEach(tr=>{const r=lofiEvents(tr);tr.ev=r.ev;tr.len=r.len;tr.sec=r.len*60/tr.bpm;tr.artist='PawHouse Lofi · synthesized';tr.year='';tr.kind='lofi';tr.src='synth';tr.cat='lofi'});

  /* ================= 3. SYNTHESIZER ================= */
  let ctx=null,out,pianoBus,lofiBus,lofiLP,noiseBuf,vinyl=null;
  function ensure(){if(ctx)return ctx;const AC=window.AudioContext||window.webkitAudioContext;ctx=new AC();
    out=ctx.createGain();out.gain.value=0;out.connect(ctx.destination);
    const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=3;comp.connect(out);
    const rev=ctx.createConvolver();const L=ctx.sampleRate*2.6,b=ctx.createBuffer(2,L,ctx.sampleRate);
    for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}rev.buffer=b;
    const wet=ctx.createGain();wet.gain.value=.3;rev.connect(wet);wet.connect(comp);
    pianoBus=ctx.createGain();pianoBus.connect(comp);pianoBus.connect(rev);
    lofiLP=ctx.createBiquadFilter();lofiLP.type='lowpass';lofiLP.frequency.value=3200;lofiLP.Q.value=.5;lofiLP.connect(comp);
    const lw=ctx.createGain();lw.gain.value=.5;lofiLP.connect(lw);lw.connect(rev);
    lofiBus=ctx.createGain();lofiBus.connect(lofiLP);
    noiseBuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const nd=noiseBuf.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
    return ctx}
  const voices=new Set();
  function track(nodes,end){const v={nodes,end};voices.add(v);setTimeout(()=>voices.delete(v),(end-ctx.currentTime+.3)*1000);return v}
  function piano(m,t,dur,vel){const f=440*Math.pow(2,(m-69)/12),g=ctx.createGain(),flt=ctx.createBiquadFilter();
    flt.type='lowpass';flt.frequency.value=Math.min(7000,f*7);const hi=clamp((m-60)/36,0,1),end=t+Math.max(.9,Math.min(4.5,dur*1.6+1.2-hi*1.2));
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.006);g.gain.exponentialRampToValueAtTime(vel*.42,t+.18);g.gain.exponentialRampToValueAtTime(.0008,end);
    const os=[[1,1,'sine'],[2,.38,'sine'],[3,.16,'triangle'],[4,.07,'sine'],[5,.03,'sine']].map(([h,a,type])=>{const o=ctx.createOscillator(),og=ctx.createGain();o.type=type;o.frequency.value=f*h*(1+(h-1)*.0008);og.gain.value=a;o.connect(og);og.connect(flt);o.start(t);o.stop(end+.05);return o});
    flt.connect(g);g.connect(pianoBus);track([g,...os],end)}
  function keys(m,t,dur,vel){const f=440*Math.pow(2,(m-69)/12),g=ctx.createGain(),end=t+dur+1.2,trem=ctx.createOscillator(),tg=ctx.createGain();
    trem.frequency.value=4.2;tg.gain.value=vel*.25;trem.connect(tg);tg.connect(g.gain);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.02);g.gain.exponentialRampToValueAtTime(vel*.5,t+.6);g.gain.exponentialRampToValueAtTime(.0008,end);
    const os=[[1,1,'sine'],[2,.22,'sine'],[3.01,.06,'sine']].map(([h,a,type])=>{const o=ctx.createOscillator(),og=ctx.createGain();o.type=type;o.frequency.value=f*h;o.detune.value=(Math.random()-.5)*8;og.gain.value=a;o.connect(og);og.connect(g);o.start(t);o.stop(end+.05);return o});
    trem.start(t);trem.stop(end);g.connect(lofiBus);track([g,...os,trem],end)}
  function bass(m,t,dur,vel){const f=440*Math.pow(2,(m-69)/12),o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter(),end=t+dur+.15;
    o.type='triangle';o.frequency.value=f;lp.type='lowpass';lp.frequency.value=380;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.015);g.gain.setValueAtTime(vel*.8,t+dur*.8);g.gain.exponentialRampToValueAtTime(.0008,end);
    o.connect(lp);lp.connect(g);g.connect(lofiBus);o.start(t);o.stop(end+.05);track([g,o],end)}
  function pluck(m,t,dur,vel){const f=440*Math.pow(2,(m-69)/12),g=ctx.createGain(),lp=ctx.createBiquadFilter(),end=t+Math.max(1.2,dur*1.4);
    lp.type='lowpass';lp.frequency.setValueAtTime(f*8,t);lp.frequency.exponentialRampToValueAtTime(f*2,t+.4);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.004);g.gain.exponentialRampToValueAtTime(vel*.3,t+.25);g.gain.exponentialRampToValueAtTime(.0008,end);
    const o=ctx.createOscillator(),o2=ctx.createOscillator(),g2=ctx.createGain();o.type='triangle';o.frequency.value=f;o2.type='sine';o2.frequency.value=f*2;g2.gain.value=.3;
    const vib=ctx.createOscillator(),vg=ctx.createGain();vib.frequency.value=5.5;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*.006,t+.35);vib.connect(vg);vg.connect(o.frequency);
    o.connect(lp);o2.connect(g2);g2.connect(lp);lp.connect(g);g.connect(lofiBus);[o,o2,vib].forEach(x=>{x.start(t);x.stop(end+.05)});track([g,o,o2,vib],end)}
  function noise(t,dur,vel,type,freq,q=1){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noiseBuf;s.loop=true;f.type=type;f.frequency.value=freq;f.Q.value=q;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.002);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f);f.connect(g);g.connect(lofiBus);s.start(t,Math.random());s.stop(t+dur+.05);track([g,s],t+dur)}
  function kick(t,vel){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+.18);
    g.gain.setValueAtTime(vel,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g);g.connect(lofiBus);o.start(t);o.stop(t+.4);track([g,o],t+.4)}
  function snare(t,vel){noise(t,.18,vel*.7,'bandpass',1800,.8);const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=190;g.gain.setValueAtTime(vel*.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.1);o.connect(g);g.connect(lofiBus);o.start(t);o.stop(t+.12)}
  function hat(t,vel){noise(t,.045,vel,'highpass',7500,.7)}
  function startVinyl(rain){stopVinyl();const s=ctx.createBufferSource(),b=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<d.length;i++){d[i]=(Math.random()*2-1)*.012;if(Math.random()<.00025)d[i]+=(Math.random()-.5)*.7}
    s.buffer=b;s.loop=true;const lp=ctx.createBiquadFilter();lp.type='bandpass';lp.frequency.value=2500;lp.Q.value=.4;const g=ctx.createGain();g.gain.value=.9;s.connect(lp);lp.connect(g);g.connect(lofiBus);s.start();
    let r=null;if(rain){r=ctx.createBufferSource();r.buffer=noiseBuf;r.loop=true;const rf=ctx.createBiquadFilter();rf.type='lowpass';rf.frequency.value=1200;const rg=ctx.createGain();rg.gain.value=.035;r.connect(rf);rf.connect(rg);rg.connect(lofiBus);r.start()}
    vinyl={s,r,g}}
  function stopVinyl(){if(vinyl){try{vinyl.s.stop();vinyl.r&&vinyl.r.stop()}catch(e){}vinyl=null}}
  function play1(e,t,spb){const[, m,d,ins,vel]=e;
    if(ins==='keys')keys(m,t,d*spb,vel);else if(ins==='bass')bass(m,t,d*spb,vel);else if(ins==='pluck')pluck(m,t,d*spb,vel);
    else if(ins==='kick')kick(t,vel);else if(ins==='snare')snare(t,vel);else if(ins==='hat')hat(t,vel);else piano(m,t,d*spb,vel)}
  function hush(){const now=ctx.currentTime;voices.forEach(v=>{v.nodes.forEach(n=>{try{if(n.gain){n.gain.cancelScheduledValues(now);n.gain.setValueAtTime(n.gain.value,now);n.gain.linearRampToValueAtTime(0,now+.1)}else n.stop(now+.12)}catch(e){}})});voices.clear()}

  /* ================= 4. ONLINE MUSIC (Audius) ================= */
  const HOSTS=['https://api.audius.co/v1','https://discoveryprovider.audius.co/v1'];let host=null;
  async function api(path){const list=host?[host,...HOSTS.filter(h=>h!==host)]:HOSTS;let last;
    for(const h of list){try{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),9000);
      const r=await fetch(`${h}${path}${path.includes('?')?'&':'?'}app_name=${APP}`,{signal:ctl.signal});clearTimeout(to);if(!r.ok)throw new Error(r.status);host=h;return(await r.json()).data||[]}catch(e){last=e}}
    throw last||new Error('offline')}
  const mapTrack=(x,cat)=>({id:'au:'+x.id,auid:x.id,title:x.title,artist:(x.user&&x.user.name)||'Audius',year:'',sec:x.duration||0,mood:x.genre||x.mood||'',
    art:x.artwork&&(x.artwork['150x150']||x.artwork['480x480']),src:'stream',cat,kind:'online',url:x.permalink?('https://audius.co'+x.permalink):''});
  async function search(q,cat='search',limit=30){const d=await api(`/tracks/search?query=${encodeURIComponent(q)}&limit=${limit}`);return d.filter(x=>x.is_streamable!==false&&x.duration>45).map(x=>mapTrack(x,cat))}
  async function trending(genre,cat){const d=await api(`/tracks/trending?genre=${encodeURIComponent(genre)}&time=month`);return d.filter(x=>x.is_streamable!==false&&x.duration>45).slice(0,30).map(x=>mapTrack(x,cat))}
  async function many(qs,cat){const seen=new Set(),out=[];for(const q of qs){try{const r=typeof q==='function'?await q():await search(q,cat,20);for(const t of r)if(!seen.has(t.id)){seen.add(t.id);out.push(t)}}catch(e){if(!out.length&&q===qs[qs.length-1])throw e}}return out}
  /* ---- Radio Browser (radio-browser.info): open radio directory, free, no key ---- */
  const RB=['https://de1.api.radio-browser.info','https://nl1.api.radio-browser.info','https://at1.api.radio-browser.info','https://all.api.radio-browser.info'];let rbHost=null;
  async function getJSON(url,ms=10000){const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),ms);try{const r=await fetch(url,{signal:ctl.signal});if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(to)}}
  async function rbApi(path){const list=rbHost?[rbHost,...RB.filter(h=>h!==rbHost)]:RB;let last;for(const h of list){try{const d=await getJSON(h+path);rbHost=h;return d}catch(e){last=e}}throw last||new Error('offline')}
  const HTTPS=location.protocol==='https:';
  async function radio(params,cat,limit=30){const d=await rbApi(`/json/stations/search?${params}&hidebroken=true&order=clickcount&reverse=true&limit=${limit*2}`);
    return d.filter(x=>{const u=x.url_resolved||x.url||'';return u&&(!HTTPS||u.startsWith('https:'))&&!/m3u8?$|\.pls$/i.test(u)}).slice(0,limit).map(x=>({
      id:'rb:'+x.stationuuid,rbid:x.stationuuid,title:(x.name||'Radio').trim(),artist:[x.countrycode||x.country,(x.tags||'').split(',').slice(0,2).join(', ')].filter(Boolean).join(' · '),
      year:'',sec:0,live:true,mood:'📻 LIVE',art:x.favicon&&x.favicon.startsWith('https')?x.favicon:'',src:'stream',kind:'radio',cat,url:x.url_resolved||x.url}))}
  /* ---- Internet Archive (archive.org): old 78rpm records, free ---- */
  async function archive(q,cat,rows=40){const page=1+((Math.random()*3)|0);
    const url=`https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=date&sort[]=downloads+desc&rows=${rows}&page=${page}&output=json`;
    const d=await getJSON(url,12000);const docs=(d.response&&d.response.docs)||[];
    return docs.map(x=>({id:'ia:'+x.identifier,iaid:x.identifier,title:String(x.title||x.identifier).slice(0,90),artist:[].concat(x.creator||'Unknown artist')[0],
      year:x.date?String(x.date).slice(0,4):'',sec:0,mood:'💿 78rpm',src:'stream',kind:'archive',cat,url:''}))}
  async function iaResolve(t){if(t.url)return t.url;const m=await getJSON(`https://archive.org/metadata/${encodeURIComponent(t.iaid)}`,12000);
    const mp3=(m.files||[]).filter(f=>/\.mp3$/i.test(f.name));if(!mp3.length)throw new Error('no mp3');
    const f=mp3.find(f=>/restored/i.test(f.name)&&!/unrestored/i.test(f.name))||mp3.find(f=>f.format==='VBR MP3')||mp3[0];
    const L=String(f.length||'');t.sec=L.includes(':')?L.split(':').reduce((a,b)=>a*60+(+b),0):(parseFloat(L)||0);
    t.url=`https://archive.org/download/${encodeURIComponent(t.iaid)}/${f.name.split('/').map(encodeURIComponent).join('/')}`;return t.url}

  const SRC={
    au_piano:()=>many(['relaxing piano','piano study','classical piano','solo piano','sleep piano'],'piano'),
    au_lofi:()=>many(['lofi hip hop','lofi beats',()=>trending('Lo-Fi','lofi'),'chillhop','lo-fi chill','jazzhop study'],'lofi'),
    rb_lofi:()=>many([()=>radio('tag=lofi','lofi'),()=>radio('tag=chillhop','lofi',10),()=>radio('tag=lo-fi','lofi',10)],'lofi'),
    ia_oldies:()=>many([()=>archive('collection:(georgeblood) AND mediatype:(audio) AND (subject:(jazz OR "dance band" OR "popular music" OR blues OR swing))','oldies'),()=>archive('collection:(78rpm) AND mediatype:(audio)','oldies')],'oldies'),
    rb_oldies:()=>many([()=>radio('tag=oldies&countrycode=US','oldies',15),()=>radio('tag=oldies&countrycode=GB','oldies',15),()=>radio('tag=50s','oldies',8),()=>radio('tag=60s','oldies',8),()=>radio('tag=70s','oldies',8)],'oldies'),
    au_ru:()=>many(['russian lofi','soviet lofi','lofi russia','russian chill','soviet synth'],'ru'),
    rb_ru:()=>many([()=>radio('countrycode=RU&tag=retro','ru',15),()=>radio('countrycode=RU&tag=lofi','ru',10),()=>radio('countrycode=RU&tag=oldies','ru',10),()=>radio('countrycode=RU&tag=chillout','ru',8)],'ru'),
    ia_ru:()=>many([()=>archive('mediatype:(audio) AND (collection:(78rpm) OR collection:(georgeblood)) AND language:(rus OR russian OR Russian)','ru'),()=>archive('mediatype:(audio) AND subject:("russian romance" OR "soviet song" OR "russian folk")','ru')],'ru')};
  const ONLINE={};
  async function loadOnline(key,force){if(ONLINE[key]&&!force)return ONLINE[key];if(!SRC[key])return[];ONLINE[key]=await SRC[key]();return ONLINE[key]}

  /* ================= 5. PLAYER ================= */
  let tok=0;
  const audio=new Audio();audio.preload='none';
  const KEY='pawhouse_music2';
  const S=Object.assign({vol:.6,mode:'all',queue:'piano',cur:'gymno'},JSON.parse(localStorage.getItem(KEY)||'{}'));
  const save=()=>localStorage.setItem(KEY,JSON.stringify({vol:S.vol,mode:S.mode,queue:S.queue,cur:S.cur&&!String(S.cur).includes(':')?S.cur:'gymno'}));
  let queue=[],tr=null,playing=false,startAt=0,ptr=0,timer=null,pausedAt=0,loading=false,err='';
  const L=[];const emit=()=>L.forEach(f=>f(state()));
  function setQueue(list){queue=list.slice()}
  const offline=cat=>cat==='lofi'?LOFI:PIANO;
  queue=offline(S.queue==='lofi'?'lofi':'piano');tr=queue.find(x=>x.id===S.cur)||queue[0];
  function tick(){if(!playing||!tr||tr.src!=='synth')return;const spb=60/tr.bpm,now=ctx.currentTime;
    while(ptr<tr.ev.length){const e=tr.ev[ptr],t=startAt+e[0]*spb;if(t>now+.3)break;if(t>=now-.05)play1(e,Math.max(t,now),spb);ptr++}
    if(now>startAt+tr.sec+1.2)ended()}
  function ended(){if(S.mode==='one')return start(tr);const i=queue.indexOf(tr);
    if(S.mode==='shuffle'&&queue.length>1){let n;do{n=(Math.random()*queue.length)|0}while(queue[n]===tr);return start(queue[n])}
    start(queue[(i+1)%queue.length]||queue[0])}
  function fade(v,ms=.5){const now=ctx.currentTime;out.gain.cancelScheduledValues(now);out.gain.setValueAtTime(out.gain.value,now);out.gain.linearRampToValueAtTime(v,now+ms)}
  function stopSynth(){if(ctx){hush();stopVinyl()}}
  function start(t,offset=0){ensure();if(ctx.state==='suspended')ctx.resume();stopSynth();audio.pause();err='';
    tr=t;S.cur=t.id;if(!t.id.includes(':'))S.queue=t.cat;save();
    if(t.src==='synth'){const spb=60/t.bpm;startAt=ctx.currentTime+.12-offset;ptr=0;while(ptr<t.ev.length&&t.ev[ptr][0]*spb<offset)ptr++;
      if(t.kind==='lofi')startVinyl(t.rain);if(!timer)timer=setInterval(tick,40);playing=true;loading=false;fade(S.vol);emit()}
    else{loading=true;playing=true;emit();const my=++tok;
      (async()=>{try{
        const url=t.kind==='archive'?await iaResolve(t):t.kind==='radio'?t.url:`${host||HOSTS[0]}/tracks/${t.auid}/stream?app_name=${APP}`;
        if(my!==tok)return;audio.src=url;audio.volume=S.vol;if(offset&&!t.live)audio.currentTime=offset;
        if(t.kind==='radio')fetch(`${rbHost||RB[0]}/json/url/${t.rbid}`).catch(()=>{});
        await audio.play();if(my!==tok)return;loading=false;emit()}
      catch(e){if(my!==tok)return;loading=false;playing=false;err=t.kind==='radio'?'This station is not playing right now — try another one.':'Cannot play this track (network issue or it was removed).';emit()}})()}}
  audio.addEventListener('ended',()=>{if(tr&&tr.src==='stream')ended()});
  audio.addEventListener('error',()=>{if(tr&&tr.src==='stream'&&playing){err='Online track failed — skipping to the next one.';emit();setTimeout(()=>{if(playing)ended()},1500)}});
  audio.addEventListener('loadedmetadata',()=>{if(tr&&tr.src==='stream'&&isFinite(audio.duration))tr.sec=audio.duration;emit()});
  audio.addEventListener('waiting',()=>{loading=true;emit()});audio.addEventListener('playing',()=>{loading=false;emit()});
  function pos(){if(!tr)return 0;if(tr.src==='stream')return audio.currentTime||0;if(!playing||!ctx)return pausedAt;return clamp(ctx.currentTime-startAt,0,tr.sec)}
  function state(){return{playing,loading,err,track:tr,pos:pos(),vol:S.vol,mode:S.mode,queue}}
  const API={
    piano:PIANO,lofi:LOFI,search,loadOnline,
    setQueue(list){setQueue(list)},
    play(t){if(t){pausedAt=0;if(!queue.includes(t))setQueue(t.src==='synth'?offline(t.cat):[t]);return start(t)}
      if(playing)return;if(!tr)tr=queue[0];start(tr,pausedAt);pausedAt=0},
    pause(){if(!playing)return;pausedAt=pos();playing=false;loading=false;if(tr.src==='stream')audio.pause();else{fade(0,.25);setTimeout(()=>{if(!playing)stopSynth()},280)}emit()},
    toggle(){playing?API.pause():API.play()},
    next(){if(!queue.length)return;const i=queue.indexOf(tr);start(S.mode==='shuffle'?queue[(Math.random()*queue.length)|0]:queue[(i+1)%queue.length])},
    prev(){if(!queue.length)return;if(pos()>4)return start(tr);const i=queue.indexOf(tr);start(queue[(i-1+queue.length)%queue.length])},
    stop(){API.pause();pausedAt=0;if(tr&&tr.src==='stream'&&!tr.live)try{audio.currentTime=0}catch(e){}emit()},
    seek(f){if(!tr||!tr.sec)return;const at=f*tr.sec;if(tr.src==='stream'){audio.currentTime=at;emit();return}if(playing)start(tr,at);else{pausedAt=at;emit()}},
    vol(v){S.vol=v;save();audio.volume=v;if(ctx&&playing&&tr.src==='synth')fade(v,.15);emit()},
    mode(m){S.mode=m;save();emit()},
    state,on(f){L.push(f)},ctx:()=>ensure(),
    SOURCES:Object.keys(SRC),
    findOffline(q){q=q.toLowerCase();return[...PIANO,...LOFI].filter(t=>(t.title+' '+t.artist+' '+t.mood).toLowerCase().includes(q))}
  };
  window.PawMusic=API;
})();

````

### assets\pixel.js
````js
/* =====================================================================
   PawHouse · PIXEL renderer
   - Every frame is drawn at low resolution (1 pixel = PX screen pixels)
   - 'palette' mode (room): fixed palette + 4x4 Bayer dithering
   - 'rich' mode (scenes): soft posterization + light dithering, a painterly pixel look
   - Upscaled with nearest-neighbour (no smoothing)
   ===================================================================== */
(function(){
  // Palette: Endesga 32 + extra nature colours (night sky, aurora, flowers, wheat…)
  const HEX=('be4a2f d77643 ead4aa e4a672 b86f50 733e39 3e2731 a22633 e43b44 f77622 feae34 fee761 63c74d 3e8948 265c42 193c3e '+
    '124e89 0099db 2ce8f5 ffffff c0cbdc 8b9bb4 5a6988 3a4466 262b44 181425 ff0044 68386c b55088 f6757a e8b796 c28569 '+
    'f4e4cc d9b48f 9a7cc0 7fd8a6 3ee0a0 0b1030 1d2b53 7e2553 ff77a8 ffccaa 29adff 83769c 5f574f a8e4f0 ffd6e8 f8b4d0 '+
    '2a1a40 4b6e3a 9bbc5a d4c070 f0d890 6a4c93 0f2a3f 1f4f6f 5fa8d3 b8e0ff').split(' ');
  const PAL=HEX.map(h=>[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]);

  // 15-bit LUT (5 bits/channel) -> nearest palette colour ("redmean" distance)
  const LUT=new Uint32Array(32768);
  (function build(){for(let r=0;r<32;r++)for(let g=0;g<32;g++)for(let b=0;b<32;b++){
    const R=r*8+4,G=g*8+4,B=b*8+4;let best=0,bd=1e12;
    for(let i=0;i<PAL.length;i++){const p=PAL[i],rm=(R+p[0])/2,dr=R-p[0],dg=G-p[1],db=B-p[2];
      const d=(2+rm/256)*dr*dr+4*dg*dg+(2+(255-rm)/256)*db*db;if(d<bd){bd=d;best=i}}
    const p=PAL[best];LUT[(r<<10)|(g<<5)|b]=(255<<24)|(p[2]<<16)|(p[1]<<8)|p[0]}})();
  const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v/16-.47)*22);

  const lo=document.createElement('canvas'),lc=lo.getContext('2d',{willReadFrequently:true});
  const P={PX:4,w:1,h:1,lo,lc,PAL:HEX.map(h=>'#'+h),dither:true,
    resize(W,H){this.PX=Math.max(2,Math.min(5,Math.round(Math.min(W,H)/240)));
      this.w=Math.ceil(W/this.PX);this.h=Math.ceil(H/this.PX);lo.width=this.w;lo.height=this.h;lc.imageSmoothingEnabled=true},
    // src: full-res canvas (room) or null (scene already drawn into lo); mode: 'palette' | 'rich'
    present(view,vc,src,W,H,mode){
      if(src){lc.imageSmoothingEnabled=true;lc.drawImage(src,0,0,src.width,src.height,0,0,this.w,this.h)}
      const img=lc.getImageData(0,0,this.w,this.h),d32=new Uint32Array(img.data.buffer),w=this.w,dth=this.dither;
      if(mode==='rich'){const ST=9;for(let y=0,i=0;y<this.h;y++){const row=(y&3)<<2;
        for(let x=0;x<w;x++,i++){const v=d32[i],o=BAYER[row|(x&3)]*.38;
          let r=Math.round(((v&255)+o)/ST)*ST,g=Math.round((((v>>8)&255)+o)/ST)*ST,b=Math.round((((v>>16)&255)+o)/ST)*ST;
          r=r<0?0:r>255?255:r;g=g<0?0:g>255?255:g;b=b<0?0:b>255?255:b;d32[i]=0xff000000|(b<<16)|(g<<8)|r}}}
      else for(let y=0,i=0;y<this.h;y++){const row=(y&3)<<2;
        for(let x=0;x<w;x++,i++){const v=d32[i],o=dth?BAYER[row|(x&3)]:0;
          let r=(v&255)+o,g=((v>>8)&255)+o,b=((v>>16)&255)+o;
          r=r<0?0:r>255?255:r;g=g<0?0:g>255?255:g;b=b<0?0:b>255?255:b;
          d32[i]=LUT[((r>>3)<<10)|((g>>3)<<5)|(b>>3)]}}
      lc.putImageData(img,0,0);
      vc.imageSmoothingEnabled=false;vc.drawImage(lo,0,0,this.w,this.h,0,0,this.w*this.PX,this.h*this.PX)}};
  window.PawPixel=P;
})();

````

### assets\room.js
````js
/* =====================================================================
   PawHouse · The room & the cats and dogs (canvas 2D, fully procedural)
   ===================================================================== */
(function(){
  const view=document.getElementById('room'),vc=view.getContext('2d');
  const cv=document.createElement('canvas'),rc=cv.getContext('2d');let c=rc; // draw at full resolution, then pixelate
  const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[(Math.random()*a.length)|0];
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t;
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0,DPR=1,FT=0,bg=null,t=0;
  const L={};const YMAX=()=>Math.max(FT+(H-FT)*.4,H-(W<620?100:92));                                  // furniture positions (recomputed on resize)

  /* ---------------- shared state ---------------- */
  const KEY='pawhouse_state';
  const saved=JSON.parse(localStorage.getItem(KEY)||'{}');
  const G={scene:saved.scene||'room',tool:'hand',light:saved.light||'auto',lamp:saved.lamp??true,sfx:saved.sfx??true,focus:false,bowl:{cat:saved.bowlCat??.6,dog:saved.bowlDog??.6}};
  const PET_DEF=[
    {id:'muop',name:'Mango',sp:'cat',kind:'tabby',fur:'#f0a35e',fur2:'#d9823d',belly:'#fff1dd',eye:'#7bbf5a',size:.09},
    {id:'mun', name:'Inky', sp:'cat',kind:'tux',  fur:'#3a3946',fur2:'#2a2935',belly:'#fbf8f2',eye:'#e9c94a',size:.088},
    {id:'bo',  name:'Butter',  sp:'dog',kind:'shiba',fur:'#e3a05a',fur2:'#c9803c',belly:'#fff4e6',eye:'#3a2a20',size:.1},
    {id:'lac', name:'Peanut', sp:'dog',kind:'corgi',fur:'#e9b47a',fur2:'#cf9257',belly:'#fffaf2',eye:'#3a2a20',size:.097},
    {id:'xam', name:'Smokey', sp:'cat',kind:'grey', fur:'#9aa3b5',fur2:'#7f889c',belly:'#eef1f7',eye:'#6fb6e8',size:.078}];
  const pets=PET_DEF.map((d,i)=>Object.assign({},d,{x:0,y:0,vx:0,face:1,state:'idle',tm:rnd(1,3),tx:0,ty:0,phase:rnd(0,9),blink:0,z:0,emote:null,emoteT:0,
    hunger:saved[d.id+'_h']??rnd(15,40),fun:saved[d.id+'_f']??rnd(55,80),energy:saved[d.id+'_e']??rnd(60,90),hold:false,_init:false}));
  const parts=[];                              // tim, sao, zzz…
  let ball=null,yarn=null,laser=null,pointer={x:-1,y:-1,in:false};
  const hooks=[];const emit=(ev,p)=>hooks.forEach(f=>f(ev,p));

  /* ---------------- small sound effects ---------------- */
  function sfx(type){if(!G.sfx||!window.PawMusic)return;const a=PawMusic.ctx();if(a.state==='suspended')a.resume();const now=a.currentTime,o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();
    f.type='lowpass';o.connect(f);f.connect(g);g.connect(a.destination);g.gain.value=0;
    if(type==='meow'){o.type='sawtooth';f.frequency.value=1800;const b=rnd(560,720);o.frequency.setValueAtTime(b,now);o.frequency.linearRampToValueAtTime(b*1.35,now+.18);o.frequency.linearRampToValueAtTime(b*.8,now+.5);
      g.gain.linearRampToValueAtTime(.06,now+.05);g.gain.linearRampToValueAtTime(.05,now+.35);g.gain.linearRampToValueAtTime(0,now+.55);o.start(now);o.stop(now+.6)}
    else if(type==='bark'){o.type='square';f.frequency.value=1200;for(let k=0;k<2;k++){const s=now+k*.2;o.frequency.setValueAtTime(rnd(380,450),s);o.frequency.exponentialRampToValueAtTime(220,s+.11);
      g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.06,s+.01);g.gain.exponentialRampToValueAtTime(.001,s+.13)}o.start(now);o.stop(now+.45)}
    else if(type==='purr'){o.type='sawtooth';o.frequency.value=26;f.frequency.value=320;const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=24;lg.gain.value=.03;lfo.connect(lg);lg.connect(g.gain);
      g.gain.setValueAtTime(.035,now);g.gain.linearRampToValueAtTime(.0,now+1.3);o.start(now);o.stop(now+1.35);lfo.start(now);lfo.stop(now+1.35)}
    else if(type==='pop'){o.type='sine';f.frequency.value=4000;o.frequency.setValueAtTime(500,now);o.frequency.exponentialRampToValueAtTime(1100,now+.08);g.gain.linearRampToValueAtTime(.06,now+.01);g.gain.exponentialRampToValueAtTime(.001,now+.15);o.start(now);o.stop(now+.16)}
    else if(type==='chime'){[0,.18,.36].forEach((d,i)=>{const oo=a.createOscillator(),gg=a.createGain();oo.type='sine';oo.frequency.value=[784,988,1175][i];oo.connect(gg);gg.connect(a.destination);
      gg.gain.setValueAtTime(0,now+d);gg.gain.linearRampToValueAtTime(.08,now+d+.01);gg.gain.exponentialRampToValueAtTime(.001,now+d+1.4);oo.start(now+d);oo.stop(now+d+1.5)})}}

  /* ---------------- time-of-day lighting ---------------- */
  function hourNow(){const d=new Date();return d.getHours()+d.getMinutes()/60}
  function daylight(){if(G.light==='day')return 1;if(G.light==='night')return 0;const h=hourNow();
    if(h>=7&&h<17)return 1;if(h>=5&&h<7)return(h-5)/2;if(h>=17&&h<19)return 1-(h-17)/2;return 0}
  const isNight=()=>daylight()<.35;

  /* ---------------- layout ---------------- */
  function layout(){
    FT=H*.6;const k=Math.min(W/1400,H/820);L.k=k;
    L.win={x:W*.5,y:H*.11,w:clamp(W*.26,200,420),h:clamp(H*.3,150,280)};
    L.shelf={x:W*.83,w:clamp(W*.11,90,160),top:FT-H*.4};
    L.sofa={x:W*.07,w:clamp(W*.25,200,380),y:FT};
    L.plant={x:W*.665,y:FT};
    L.lamp={x:W*.035,y:FT};
    L.clock={x:W*.7,y:H*.16,r:clamp(W*.026,22,38)};
    L.pic={x:W*.24,y:H*.17,w:clamp(W*.09,70,130),h:clamp(W*.07,56,100)};
    L.tree={x:W*.37,y:FT};
    L.rug={x:W*.5,y:FT+(H-FT)*.48,rx:W*.26,ry:(H-FT)*.3};
    L.bowlCat={x:W*.71,y:FT+(H-FT)*.18};L.bowlDog={x:W*.77,y:FT+(H-FT)*.22};
    L.bedDog={x:W*.085,y:FT+(H-FT)*.62};L.bedCat={x:W*.25,y:FT+(H-FT)*.35};
    pets.forEach((p,i)=>{if(!p._init){p.x=W*(.3+i*.12);p.y=FT+(H-FT)*rnd(.3,.85);p._init=true}p.x=clamp(p.x,W*.04,W*.96);p.y=clamp(p.y,FT+(H-FT)*.12,YMAX())})}
  function resize(){DPR=1;W=innerWidth;H=innerHeight;cv.width=W;cv.height=H;rc.setTransform(1,0,0,1,0,0);
    const vd=Math.min(2,devicePixelRatio||1);view.width=W*vd;view.height=H*vd;vc.setTransform(vd,0,0,vd,0,0);
    PawPixel.resize(W,H);if(window.PawScenes)PawScenes.resize(PawPixel.w,PawPixel.h);layout();paintBG()}

  /* ---------------- static background (walls, floor, furniture) ---------------- */
  function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
  function paintBG(){bg=document.createElement('canvas');bg.width=W*DPR;bg.height=H*DPR;const g=bg.getContext('2d');g.setTransform(DPR,0,0,DPR,0,0);
    // walls
    let gr=g.createLinearGradient(0,0,0,FT);gr.addColorStop(0,'#f6ead9');gr.addColorStop(1,'#ecd9c2');g.fillStyle=gr;g.fillRect(0,0,W,FT);
    g.fillStyle='rgba(200,160,120,.10)';for(let y=20;y<FT-60;y+=46)for(let x=(y/46%2)*23;x<W;x+=46){g.beginPath();g.arc(x,y,2.2,0,TAU);g.fill()}
    g.fillStyle='#e2c8a8';g.fillRect(0,FT-H*.09,W,H*.09);g.fillStyle='#d6b994';g.fillRect(0,FT-H*.09,W,4);g.fillStyle='#c9a47b';g.fillRect(0,FT-8,W,8);
    for(let x=0;x<W;x+=60){g.fillStyle='rgba(150,110,70,.12)';g.fillRect(x,FT-H*.085,2,H*.075)}
    // wooden floor
    gr=g.createLinearGradient(0,FT,0,H);gr.addColorStop(0,'#c99263');gr.addColorStop(1,'#a86f45');g.fillStyle=gr;g.fillRect(0,FT,W,H-FT);
    const rows=7;for(let i=1;i<rows;i++){const y=FT+(H-FT)*Math.pow(i/rows,1.25);g.fillStyle='rgba(90,50,25,.18)';g.fillRect(0,y,W,1.5);
      for(let x=(i%2)*90;x<W;x+=180){g.fillRect(x,y-(H-FT)/rows*.9,1.5,(H-FT)/rows*.9)}}
    g.fillStyle='rgba(255,230,200,.07)';for(let i=0;i<30;i++){g.fillRect(rnd(0,W),rnd(FT,H),rnd(40,140),1)}
    // rug
    const R=L.rug;gr=g.createRadialGradient(R.x,R.y,R.ry*.2,R.x,R.y,R.rx);gr.addColorStop(0,'#b7d0c8');gr.addColorStop(1,'#8fb3a8');
    g.fillStyle='rgba(60,40,30,.12)';g.beginPath();g.ellipse(R.x,R.y+6,R.rx,R.ry,0,0,TAU);g.fill();
    g.fillStyle=gr;g.beginPath();g.ellipse(R.x,R.y,R.rx,R.ry,0,0,TAU);g.fill();
    g.strokeStyle='#f3ead8';g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.ellipse(R.x,R.y,R.rx*.86,R.ry*.8,0,0,TAU);g.stroke();g.setLineDash([]);
    g.strokeStyle='#7fa397';g.lineWidth=2;g.beginPath();g.ellipse(R.x,R.y,R.rx*.6,R.ry*.55,0,0,TAU);g.stroke();
    // paw-print picture frame
    const P=L.pic;g.fillStyle='#8a5a3a';rr(g,P.x-P.w/2-6,P.y-P.h/2-6,P.w+12,P.h+12,6);g.fill();g.fillStyle='#fdf6ea';g.fillRect(P.x-P.w/2,P.y-P.h/2,P.w,P.h);
    g.fillStyle='#e7a3a3';const paw=(x,y,s)=>{g.beginPath();g.ellipse(x,y,s,s*.8,0,0,TAU);g.fill();[[-1,-1.1],[-.35,-1.55],[.35,-1.55],[1,-1.1]].forEach(([a,b])=>{g.beginPath();g.ellipse(x+a*s*.9,y+b*s*.9,s*.32,s*.38,0,0,TAU);g.fill()})};
    paw(P.x-P.w*.18,P.y+P.h*.18,P.h*.13);g.fillStyle='#9cc7d9';paw(P.x+P.w*.2,P.y-P.h*.02,P.h*.11);
    // bookshelf
    const S=L.shelf,sh=FT-S.top;g.fillStyle='rgba(60,40,30,.15)';g.fillRect(S.x-S.w/2+8,S.top+8,S.w,sh);
    g.fillStyle='#8c5c3c';g.fillRect(S.x-S.w/2,S.top,S.w,sh);g.fillStyle='#a8714b';g.fillRect(S.x-S.w/2+6,S.top+6,S.w-12,sh-12);
    const BC=['#d97b6c','#6f9fd1','#e7c164','#83b38a','#b08ad1','#e59a5b','#5fa8a0','#d76f97'];
    for(let r=0;r<4;r++){const y0=S.top+6+r*(sh-12)/4,hh=(sh-12)/4;g.fillStyle='#8c5c3c';g.fillRect(S.x-S.w/2,y0+hh-6,S.w,6);
      let x=S.x-S.w/2+10;while(x<S.x+S.w/2-14){const bw=rnd(7,14),bh=hh*rnd(.55,.85);if(Math.random()<.12){x+=bw;continue}
        g.fillStyle=pick(BC);g.fillRect(x,y0+hh-6-bh,bw,bh);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+2,y0+hh-6-bh+6,bw-4,2);x+=bw+1.5}}
    // house plant
    const PL=L.plant,ps=clamp(W*.03,26,44);g.fillStyle='rgba(60,40,30,.15)';g.beginPath();g.ellipse(PL.x,PL.y+4,ps*1.1,ps*.3,0,0,TAU);g.fill();
    g.fillStyle='#d2805a';g.beginPath();g.moveTo(PL.x-ps,PL.y-ps*1.4);g.lineTo(PL.x+ps,PL.y-ps*1.4);g.lineTo(PL.x+ps*.75,PL.y);g.lineTo(PL.x-ps*.75,PL.y);g.fill();
    g.fillStyle='#b8684a';g.fillRect(PL.x-ps*1.05,PL.y-ps*1.5,ps*2.1,ps*.25);
    for(let i=0;i<9;i++){const a=-Math.PI/2+(i/8-.5)*2.4,len=ps*rnd(1.6,2.6);g.fillStyle=i%2?'#5e9e6a':'#76b67e';g.save();g.translate(PL.x,PL.y-ps*1.45);g.rotate(a+Math.PI/2);
      g.beginPath();g.ellipse(0,-len/2,ps*.32,len/2,0,0,TAU);g.fill();g.strokeStyle='rgba(30,70,40,.35)';g.lineWidth=1;g.beginPath();g.moveTo(0,0);g.lineTo(0,-len*.9);g.stroke();g.restore()}
    // cat scratching post
    const T=L.tree,ts=clamp(W*.035,30,52);g.fillStyle='rgba(60,40,30,.15)';g.beginPath();g.ellipse(T.x,T.y+4,ts*1.4,ts*.32,0,0,TAU);g.fill();
    g.fillStyle='#b9a58c';rr(g,T.x-ts*1.3,T.y-ts*.35,ts*2.6,ts*.4,6);g.fill();
    g.fillStyle='#d9c4a3';g.fillRect(T.x-ts*.22,T.y-ts*3.3,ts*.44,ts*3);g.strokeStyle='#b69c78';g.lineWidth=1.5;for(let y=T.y-ts*3.2;y<T.y-ts*.4;y+=6){g.beginPath();g.moveTo(T.x-ts*.22,y);g.lineTo(T.x+ts*.22,y+3);g.stroke()}
    g.fillStyle='#b9a58c';rr(g,T.x-ts*1.1,T.y-ts*3.55,ts*2.2,ts*.35,8);g.fill();g.fillStyle='#c9b596';rr(g,T.x-ts*.9,T.y-ts*1.9,ts*1.8,ts*.3,8);g.fill();
    // sofa
    const SF=L.sofa,sw=SF.w,sx=SF.x,sy=SF.y,sh2=sw*.42;g.fillStyle='rgba(60,40,30,.18)';g.beginPath();g.ellipse(sx+sw/2,sy+sh2*.32,sw*.55,sh2*.12,0,0,TAU);g.fill();
    g.fillStyle='#7d93c7';rr(g,sx,sy-sh2*.95,sw,sh2*.6,18);g.fill();g.fillStyle='#6f86bb';rr(g,sx-sw*.05,sy-sh2*.55,sw*.14,sh2*.75,14);g.fill();rr(g,sx+sw*.91,sy-sh2*.55,sw*.14,sh2*.75,14);g.fill();
    g.fillStyle='#8aa0d3';rr(g,sx+sw*.06,sy-sh2*.42,sw*.88,sh2*.42,12);g.fill();g.strokeStyle='rgba(60,70,120,.25)';g.lineWidth=2;g.beginPath();g.moveTo(sx+sw*.5,sy-sh2*.42);g.lineTo(sx+sw*.5,sy);g.stroke();
    g.fillStyle='#f2c879';rr(g,sx+sw*.12,sy-sh2*.78,sw*.16,sh2*.32,10);g.fill();g.fillStyle='#e9a3a3';rr(g,sx+sw*.7,sy-sh2*.75,sw*.15,sh2*.3,10);g.fill();
    g.fillStyle='#5b4636';g.fillRect(sx+sw*.04,sy,sw*.04,sh2*.12);g.fillRect(sx+sw*.92,sy,sw*.04,sh2*.12);
    // floor lamp (stand)
    const LM=L.lamp,lh=FT*.55;g.fillStyle='#4b3a30';g.fillRect(LM.x-2,LM.y-lh,4,lh);g.beginPath();g.ellipse(LM.x,LM.y,18,5,0,0,TAU);g.fill();
    // beds & bowls
    const bed=(x,y,s,col,col2)=>{g.fillStyle='rgba(60,40,30,.18)';g.beginPath();g.ellipse(x,y+s*.12,s*1.05,s*.32,0,0,TAU);g.fill();
      g.fillStyle=col;g.beginPath();g.ellipse(x,y,s,s*.36,0,0,TAU);g.fill();g.fillStyle=col2;g.beginPath();g.ellipse(x,y-s*.04,s*.75,s*.24,0,0,TAU);g.fill()};
    bed(L.bedDog.x,L.bedDog.y,clamp(W*.07,60,110),'#c76b6b','#f1c6b9');bed(L.bedCat.x,L.bedCat.y,clamp(W*.05,46,80),'#9a7cc0','#e5d6f3')}

  /* ---------------- dynamic parts: window, clock, lamp, bowls ---------------- */
  const sky=[];for(let i=0;i<40;i++)sky.push([Math.random(),Math.random(),rnd(.4,1.4),rnd(0,9)]);
  function drawWindow(){const Wn=L.win,x=Wn.x-Wn.w/2,y=Wn.y,w=Wn.w,h=Wn.h,dl=daylight();
    c.fillStyle='rgba(60,40,30,.15)';c.fillRect(x+8,y+10,w+12,h+12);
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
    const top=[lerp(18,120,dl),lerp(24,190,dl),lerp(60,240,dl)],bot=[lerp(50,255,dl),lerp(40,214,dl),lerp(90,170,dl)];
    const h0=hourNow(),dusk=(G.light==='auto'&&((h0>=16.5&&h0<19)||(h0>=5&&h0<7)))?1:0;
    let gr=c.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,`rgb(${top})`);gr.addColorStop(1,dusk?'#f6a96e':`rgb(${bot})`);c.fillStyle=gr;c.fillRect(x,y,w,h);
    if(dl<.6){for(const[sx,sy,r,ph]of sky){c.globalAlpha=(1-dl/.6)*(.5+.5*Math.sin(t*1.5+ph));c.fillStyle='#fff';c.beginPath();c.arc(x+sx*w,y+sy*h*.7,r,0,TAU);c.fill()}c.globalAlpha=1;
      c.fillStyle='#fff6d6';c.shadowColor='#fff3c0';c.shadowBlur=20;c.beginPath();c.arc(x+w*.75,y+h*.25,h*.09,0,TAU);c.fill();c.shadowBlur=0;
      c.fillStyle=`rgb(${top})`;c.beginPath();c.arc(x+w*.75+h*.04,y+h*.23,h*.08,0,TAU);c.fill()}
    else{c.fillStyle='#fff3b0';c.shadowColor='#ffe58a';c.shadowBlur=30;c.beginPath();c.arc(x+w*.24,y+h*.28,h*.1,0,TAU);c.fill();c.shadowBlur=0;
      c.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<3;i++){const cx=x+((t*8+i*w*.45)%(w+120))-60,cy=y+h*(.2+i*.15);[[0,0,18],[16,-6,14],[30,0,16],[14,6,14]].forEach(([a,b,r])=>{c.beginPath();c.arc(cx+a,cy+b,r*.8,0,TAU);c.fill()})}}
    // distant rooftops
    c.fillStyle=dl>.5?'rgba(120,140,160,.5)':'rgba(20,24,50,.85)';for(let i=0;i<7;i++){const bw=w/7,bh=h*(.18+((i*37)%5)*.04);c.fillRect(x+i*bw,y+h-bh,bw-3,bh);
      if(dl<.5){c.fillStyle='rgba(255,214,120,.8)';for(let k=0;k<3;k++)if((i*7+k*3)%4)c.fillRect(x+i*bw+4+k*8,y+h-bh+8,4,5);c.fillStyle='rgba(20,24,50,.85)'}}
    c.restore();
    c.strokeStyle='#fbf6ee';c.lineWidth=10;c.strokeRect(x,y,w,h);c.lineWidth=6;c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.moveTo(x,y+h/2);c.lineTo(x+w,y+h/2);c.stroke();
    c.fillStyle='#fbf6ee';c.fillRect(x-14,y+h+4,w+28,10);
    // curtains
    const sway=Math.sin(t*.8)*3;const cur=(sx,dir)=>{const gr2=c.createLinearGradient(sx,0,sx+dir*w*.22,0);gr2.addColorStop(0,'#e98f86');gr2.addColorStop(1,'#d9736c');c.fillStyle=gr2;
      c.beginPath();c.moveTo(sx,y-16);c.lineTo(sx+dir*w*.2,y-16);c.quadraticCurveTo(sx+dir*(w*.12+sway),y+h*.55,sx+dir*w*.16,y+h+20);c.lineTo(sx,y+h+20);c.closePath();c.fill();
      c.strokeStyle='rgba(120,40,40,.2)';c.lineWidth=1.5;for(let k=1;k<4;k++){c.beginPath();c.moveTo(sx+dir*w*.05*k,y-16);c.lineTo(sx+dir*w*.045*k,y+h+20);c.stroke()}};
    cur(x-16,1);cur(x+w+16,-1);c.fillStyle='#8c5c3c';c.fillRect(x-40,y-22,w+80,8)}
  function drawClock(){const C0=L.clock,d=new Date();c.fillStyle='rgba(60,40,30,.15)';c.beginPath();c.arc(C0.x+4,C0.y+5,C0.r+5,0,TAU);c.fill();
    c.fillStyle='#8c5c3c';c.beginPath();c.arc(C0.x,C0.y,C0.r+5,0,TAU);c.fill();c.fillStyle='#fffaf0';c.beginPath();c.arc(C0.x,C0.y,C0.r,0,TAU);c.fill();
    c.fillStyle='#8c5c3c';for(let i=0;i<12;i++){const a=i/12*TAU;c.beginPath();c.arc(C0.x+Math.cos(a)*C0.r*.8,C0.y+Math.sin(a)*C0.r*.8,i%3?1.2:2.2,0,TAU);c.fill()}
    const hand=(a,l,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(C0.x,C0.y);c.lineTo(C0.x+Math.cos(a-Math.PI/2)*l,C0.y+Math.sin(a-Math.PI/2)*l);c.stroke()};
    const s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,h=(d.getHours()%12)+m/60;
    hand(h/12*TAU,C0.r*.5,3,'#4a3428');hand(m/60*TAU,C0.r*.72,2,'#4a3428');hand(s/60*TAU,C0.r*.8,1,'#e0705f');c.fillStyle='#e0705f';c.beginPath();c.arc(C0.x,C0.y,2.5,0,TAU);c.fill()}
  function lampOn(){return G.lamp&&(isNight()||G.focus)}
  function drawLampHead(){const LM=L.lamp,lh=FT*.55,y=LM.y-lh;
    if(lampOn()){const gr=c.createRadialGradient(LM.x,y+10,5,LM.x,y+10,W*.35);gr.addColorStop(0,'rgba(255,214,140,.45)');gr.addColorStop(1,'rgba(255,214,140,0)');c.fillStyle=gr;c.fillRect(0,0,W,H)}
    c.fillStyle=lampOn()?'#ffe1a6':'#e9d6b8';c.beginPath();c.moveTo(LM.x-26,y+22);c.lineTo(LM.x+26,y+22);c.lineTo(LM.x+16,y-10);c.lineTo(LM.x-16,y-10);c.closePath();c.fill();
    c.strokeStyle='rgba(120,80,40,.4)';c.lineWidth=1.5;c.stroke()}
  function drawBowls(){const bw=(B,fill,col,food)=>{const s=clamp(W*.024,18,30);c.fillStyle='rgba(60,40,30,.2)';c.beginPath();c.ellipse(B.x,B.y+s*.35,s*1.15,s*.3,0,0,TAU);c.fill();
      c.fillStyle=col;c.beginPath();c.moveTo(B.x-s,B.y-s*.2);c.lineTo(B.x+s,B.y-s*.2);c.lineTo(B.x+s*.75,B.y+s*.35);c.lineTo(B.x-s*.75,B.y+s*.35);c.closePath();c.fill();
      c.fillStyle='rgba(255,255,255,.25)';c.fillRect(B.x-s*.8,B.y-s*.05,s*1.6,s*.08);
      c.fillStyle='#4a3428';c.beginPath();c.ellipse(B.x,B.y-s*.2,s,s*.26,0,0,TAU);c.fill();
      if(fill>.02){c.fillStyle=food;for(let i=0;i<Math.ceil(fill*14);i++){const a=i*2.4,r=s*.7*Math.sqrt(i/14);c.beginPath();c.arc(B.x+Math.cos(a)*r,B.y-s*.22+Math.sin(a)*r*.25-fill*s*.12,s*.13,0,TAU);c.fill()}}};
    bw(L.bowlCat,G.bowl.cat,'#7fb1c9','#e9a76a');bw(L.bowlDog,G.bowl.dog,'#e58b7d','#a56a43')}

  /* ---------------- pet drawing ---------------- */
  function sc(p){return Math.min(W,H)*p.size*(.72+.55*(p.y-FT)/(H-FT))}
  /* ---------- pets: soft fur, shaded volumes, no black outlines ---------- */
  const R1=(seed,i)=>{const v=Math.sin(seed*91.7+i*12.9898)*43758.5453;return v-Math.floor(v)};
  const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
  const toHex=rgb=>{const m=rgb.match(/\d+/g);return'#'+m.slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join('')};
  const tone=(hex,k)=>toHex(shade(hex,k));
  // fur volume: gradient shading + fluffy edge
  function fur(x,y,rx,ry,base,seed,o={}){
    const lite=tone(base,o.lite??.28),dark=tone(base,o.dark??-.22),fz=Math.min(o.fuzz??Math.min(rx,ry)*.08,Math.max(1.5,Math.min(rx,ry)*.09),5),rot=o.rot||0;
    c.save();c.translate(x,y);c.rotate(rot);
    const g=c.createRadialGradient(-rx*.3,-ry*.45,Math.min(rx,ry)*.1,0,0,Math.max(rx,ry)*1.08);
    g.addColorStop(0,lite);g.addColorStop(.55,base);g.addColorStop(1,dark);
    c.fillStyle=g;c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.fill();
    if(o.under){c.save();c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.clip();o.under();c.restore()}
    // fluff around the edge
    const N=Math.round(Math.min(140,Math.max(26,(rx+ry)*1.7)));c.lineCap='round';
    for(let pass=0;pass<2;pass++){c.beginPath();
      for(let i=0;i<N;i++){const a=(i+R1(seed,i)*.8)/N*TAU,ca=Math.cos(a),sa=Math.sin(a);const lit=sa<-.1||ca<-.5;if((pass===0)!==lit)continue;
        const ex=ca*rx,ey=sa*ry,len=fz*(.7+R1(seed,i+99)*.9),bend=(R1(seed,i+7)-.5)*.8;
        c.moveTo(ex*.94,ey*.94);c.lineTo(ex+ca*len+(-sa)*len*bend,ey+sa*len+ca*len*bend)}
      c.strokeStyle=pass?rgba(lite,.9):rgba(base,.85);c.lineWidth=Math.max(.9,fz*.38);c.stroke()}
    // inner fur pattern
    if(o.tex!==false){c.beginPath();for(let i=0;i<Math.round(N*.45);i++){const px=(R1(seed,i+300)-.5)*rx*1.5,py=(R1(seed,i+500)-.5)*ry*1.4;
      if((px*px)/(rx*rx)+(py*py)/(ry*ry)>.65)continue;c.moveTo(px,py);c.lineTo(px+fz*.25,py+fz*.75)}
      c.strokeStyle=rgba(o.texCol||'#000000',.045);c.lineWidth=1;c.stroke()}
    c.restore()}
  function realEye(x,y,r,iris,cat,look,dil,lid){
    const ry=r*(cat?.82:.92),rx=r*(cat?1.02:.9);
    c.save();c.translate(x,y);
    // soft eye socket shading
    c.fillStyle='rgba(40,20,10,.25)';c.beginPath();c.ellipse(0,r*.05,rx*1.16,ry*1.2,0,0,TAU);c.fill();
    c.save();c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.clip();
    c.fillStyle='#1b120e';c.fillRect(-rx,-ry,rx*2,ry*2);
    const ix=look[0]*r*.18,iy=look[1]*r*.12,ir=cat?r*.95:r*.82;
    const g=c.createRadialGradient(ix,iy+ir*.25,ir*.1,ix,iy,ir);
    if(cat){g.addColorStop(0,tone(iris,.55));g.addColorStop(.45,iris);g.addColorStop(.85,tone(iris,-.35));g.addColorStop(1,'#20160f')}
    else{g.addColorStop(0,'#8a5d3f');g.addColorStop(.5,'#5a3826');g.addColorStop(1,'#1e130d')}
    c.fillStyle=g;c.beginPath();c.arc(ix,iy,ir,0,TAU);c.fill();
    c.strokeStyle=cat?rgba(tone(iris,-.4),.35):'rgba(30,15,8,.3)';c.lineWidth=.8;c.beginPath();for(let i=0;i<14;i++){const a=i/14*TAU;c.moveTo(ix+Math.cos(a)*ir*.3,iy+Math.sin(a)*ir*.3);c.lineTo(ix+Math.cos(a)*ir*.9,iy+Math.sin(a)*ir*.9)}c.stroke();
    c.fillStyle='#0d0806';c.beginPath();if(cat)c.ellipse(ix,iy,ir*(.18+dil*.5),ir*.86,0,0,TAU);else c.arc(ix,iy,ir*.48,0,TAU);c.fill();
    // upper eyelid shadow
    const lg=c.createLinearGradient(0,-ry,0,-ry*.1);lg.addColorStop(0,'rgba(0,0,0,.45)');lg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=lg;c.fillRect(-rx,-ry,rx*2,ry);
    if(lid>0){c.fillStyle=lid>.5?'#000':'rgba(0,0,0,0)'}
    c.restore();
    // eye sparkle
    c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.ellipse(-rx*.32+ix*.4,-ry*.38,r*.24,r*.19,-.5,0,TAU);c.fill();
    c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(rx*.3+ix*.3,ry*.32,r*.1,0,TAU);c.fill();
    c.strokeStyle='rgba(25,12,8,.85)';c.lineWidth=Math.max(1,r*.14);c.beginPath();c.ellipse(0,0,rx,ry,0,Math.PI*1.05,Math.PI*1.95);c.stroke();
    c.restore()}
  function closedEye(x,y,r,happy){c.strokeStyle='rgba(40,22,15,.9)';c.lineWidth=Math.max(1.4,r*.24);c.lineCap='round';c.beginPath();
    if(happy)c.arc(x,y+r*.45,r*.75,Math.PI*1.15,Math.PI*1.85);else c.arc(x,y-r*.15,r*.75,.2,Math.PI-.2);c.stroke();
    if(!happy){c.lineWidth=1;c.beginPath();c.moveTo(x-r*.55,y+r*.25);c.lineTo(x-r*.75,y+r*.5);c.moveTo(x+r*.55,y+r*.25);c.lineTo(x+r*.75,y+r*.5);c.stroke()}}
  function fluffyTail(p,s,seed,len,thick,curl,wagA){
    // tapering tail with soft fur
    const pts=[];for(let i=0;i<=16;i++){const k=i/16,a=wagA+curl*k*k;pts.push([-Math.sin(a*.6)*len*k*.35-len*k*.6,-Math.cos(a*.5)*len*k*.75+len*k*k*.15])}
    const col=k=>p.kind==='tux'&&k>.85?p.belly:(p.kind==='tabby'&&Math.floor(k*7)%2?p.fur2:p.fur);
    c.lineCap='round';
    for(let i=0;i<16;i++){const k=i/16,w=thick*2*(1-k*.45);c.strokeStyle=tone(col(k),-.08);c.lineWidth=w+2;c.beginPath();c.moveTo(pts[i][0],pts[i][1]);c.lineTo(pts[i+1][0],pts[i+1][1]);c.stroke()}
    for(let i=0;i<16;i++){const k=i/16,w=thick*2*(1-k*.45);c.strokeStyle=tone(col(k),.12);c.lineWidth=w*.55;c.beginPath();c.moveTo(pts[i][0]-w*.12,pts[i][1]-w*.12);c.lineTo(pts[i+1][0]-w*.12,pts[i+1][1]-w*.12);c.stroke()}
    c.lineWidth=1;c.beginPath();for(let i=0;i<16;i++){const k=i/16,w=thick*(1-k*.45),[x0,y0]=pts[i],[x1,y1]=pts[i+1],dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
      for(let j=0;j<4;j++){const sd=j%2?1:-1,u=R1(seed,i*4+j),bx=x0+dx*u,by=y0+dy*u,fl=w*(.35+R1(seed,i*4+j+50)*.4);c.moveTo(bx+nx*sd*w*.8,by+ny*sd*w*.8);c.lineTo(bx+nx*sd*(w+fl)-dx/l*fl*.6,by+ny*sd*(w+fl)-dy/l*fl*.6)}}
    c.strokeStyle=rgba(p.fur,.8);c.stroke();
    if(p.kind==='tux'||p.kind==='tabby'){const[tx,ty]=pts[16];fur(tx,ty,thick*.85,thick*.85,p.kind==='tux'?p.belly:'#fff1dd',seed+3,{tex:false})}}
  function drawPet(p){const s=sc(p)*1.12,st=p.state,cat=p.sp==='cat',seed=p.id.charCodeAt(0)*7+p.id.length;
    const walk=['walk','run','chase','laser','return','zoom','come','goeat','gosleep','beg'].includes(st)&&Math.abs(p.vx)+Math.abs(p.vy)>2;
    const fast=['run','zoom','laser','chase','return','come'].includes(st);
    const ph=t*(fast?14:7.5)+p.phase;
    c.save();c.translate(p.x,p.y);
    const sh=c.createRadialGradient(0,0,0,0,0,s*.55);sh.addColorStop(0,'rgba(60,35,20,.28)');sh.addColorStop(1,'rgba(60,35,20,0)');c.fillStyle=sh;c.beginPath();c.ellipse(0,1,s*.55,s*.12,0,0,TAU);c.fill();
    c.translate(0,-p.z);
    if(st==='sleep'){c.scale(p.face,1);drawSleep(p,s,cat,seed);c.restore();return}
    const bounce=walk?Math.abs(Math.sin(ph))*s*(fast?.05:.03):Math.sin(t*2+p.phase)*s*.01;
    const br=walk?1:1+Math.sin(t*2+p.phase)*.018;
    c.translate(0,-bounce);c.scale(p.face,1);
    const sit=['idle','groom','wag','beg','petted'].includes(st),eat=st==='eat',corgi=p.kind==='corgi';
    const legL=s*(corgi?.1:.16),bw=s*(corgi?.42:.36),bh=s*.2*br,by=-legL-bh*.85;
    const happy=['wag','petted','return','chase','come'].includes(st)||(!cat&&p.fun>70);
    const wag=happy?Math.sin(t*(cat?6:18))*.5:Math.sin(t*1.8+p.phase)*.18;
    // ---- tail ----
    c.save();c.translate(-bw*.9,by-bh*.25);
    if(cat)fluffyTail(p,s,seed+40,s*.6,s*.06,1.6,-.4+wag*.6);
    else if(p.kind==='shiba'){c.rotate(wag*.35);fur(-s*.02,-s*.13,s*.13,s*.12,p.fur,seed+40,{fuzz:s*.04});fur(-s*.02,-s*.15,s*.06,s*.055,p.belly,seed+41,{fuzz:s*.02,tex:false})}
    else{c.rotate(-.3+wag);fur(-s*.06,-s*.02,s*.1,s*.075,p.fur,seed+40,{fuzz:s*.035})}
    c.restore();
    // ---- hind leg (far) ----
    const leg=(lx,o,far)=>{const sw=walk?Math.sin(ph+o)*s*.07:0,lift=walk?Math.max(0,-Math.cos(ph+o))*s*.045:0;
      const fx=lx+sw,fy=-lift,top=by,w=s*(cat?.115:.13);
      const col=far?tone(p.fur,-.12):p.fur;const g=c.createLinearGradient(fx-w/2,0,fx+w/2,0);g.addColorStop(0,tone(col,.12));g.addColorStop(1,tone(col,-.12));
      c.fillStyle=g;c.beginPath();c.roundRect(fx-w/2,top,w,fy-top-s*.02,w*.45);c.fill();
      const paw=(p.kind==='grey'||p.kind==='tabby')?tone(p.fur,.1):p.belly;fur(fx+s*.015,fy-s*.03,w*.62,s*.042,far?tone(paw,-.1):paw,seed+lx|0,{fuzz:s*.006,tex:false});
      c.strokeStyle='rgba(60,35,20,.25)';c.lineWidth=1;c.beginPath();c.moveTo(fx+s*.0,fy-s*.05);c.lineTo(fx+s*.0,fy-s*.015);c.moveTo(fx+s*.03,fy-s*.05);c.lineTo(fx+s*.03,fy-s*.015);c.stroke()};
    if(sit){leg(-bw*.25,0,true);leg(bw*.45,Math.PI,true)}else{leg(-bw*.6,Math.PI,true);leg(bw*.35,0,true)}
    // ---- body ----
    c.save();if(sit){c.translate(-s*.03,-s*.04);c.rotate(-.18)}
    fur(0,by,bw,bh,p.fur,seed,{under:()=>{
      const bg=c.createRadialGradient(bw*.2,bh*.9,bh*.1,bw*.2,bh*.9,bw*.85);bg.addColorStop(0,p.belly);bg.addColorStop(.7,rgba(p.belly,.9));bg.addColorStop(1,rgba(p.belly,0));
      c.fillStyle=bg;c.beginPath();c.ellipse(bw*.2,bh*.85,bw*.8,bh*.65,0,0,TAU);c.fill();
      if(p.kind==='tabby'){c.strokeStyle=rgba(p.fur2,.85);c.lineCap='round';for(let i=-3;i<=3;i++){c.lineWidth=s*(.028+R1(seed,i+3)*.012);c.beginPath();c.moveTo(i*bw*.26,-bh*1.05);c.quadraticCurveTo(i*bw*.26+bw*.1,-bh*.4,i*bw*.24-bw*.03,bh*.15);c.stroke()}}
      if(corgi){c.fillStyle=rgba(tone(p.fur,-.05),.9);c.beginPath();c.ellipse(-bw*.1,-bh*.55,bw*.75,bh*.45,0,0,TAU);c.fill()}
      if(p.kind==='tux'){c.fillStyle=p.belly;c.beginPath();c.ellipse(bw*.7,bh*.3,bw*.35,bh*.7,0,0,TAU);c.fill()}
    }});
    c.restore();
    // ---- front leg (near) ----
    if(sit){leg(-bw*.05,Math.PI,false);leg(bw*.62,0,false)}else{leg(-bw*.4,0,false);leg(bw*.58,Math.PI,false)}
    // ---- head ----
    const hr=s*(cat?.3:.31);
    let hx=bw*.78,hy=by-bh*.55-hr*.55;if(sit){hy-=s*.08;hx-=s*.02}if(eat){hy+=s*.2;hx+=s*.1}
    const tilt=st==='petted'?Math.sin(t*3)*.12:(st==='idle'?Math.sin(t*.7+p.phase)*.07:0)+(eat?.3:0)+(st==='groom'?Math.sin(t*5)*.05:0);
    c.save();c.translate(hx,hy);c.rotate(tilt);
    // tai
    const earFn=side=>{c.save();c.scale(side,1);const big=corgi?1.3:p.kind==='shiba'?1:1.05,ex=hr*.5,flick=(cat&&Math.sin(t*1.3+p.phase*3)>.97)?.22:0;c.rotate(flick);
      const path=()=>{c.beginPath();c.moveTo(ex-hr*.45,-hr*.5);c.quadraticCurveTo(ex-hr*.12,-hr*(1.45*big),ex+hr*.12,-hr*(1.3*big));c.quadraticCurveTo(ex+hr*.42,-hr*.85,ex+hr*.42,-hr*.32);c.closePath()};
      const g=c.createLinearGradient(0,-hr*1.4*big,0,-hr*.4);g.addColorStop(0,tone(p.fur,-.15));g.addColorStop(1,p.fur);c.fillStyle=g;path();c.fill();
      const ig=c.createLinearGradient(0,-hr*1.2*big,0,-hr*.5);ig.addColorStop(0,'#e89aa2');ig.addColorStop(1,'#f9cdd0');c.fillStyle=ig;
      c.beginPath();c.moveTo(ex-hr*.26,-hr*.55);c.quadraticCurveTo(ex-hr*.05,-hr*(1.22*big),ex+hr*.1,-hr*(1.12*big));c.quadraticCurveTo(ex+hr*.27,-hr*.78,ex+hr*.25,-hr*.45);c.closePath();c.fill();
      c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1;c.beginPath();for(let i=0;i<5;i++){const yy=-hr*(.55+i*.08);c.moveTo(ex-hr*.15+i*hr*.03,yy);c.lineTo(ex+hr*.05+i*hr*.03,yy-hr*.15)}c.stroke();
      c.restore()};
    earFn(-1);earFn(1);
    fur(0,0,hr*1.05,hr*.95,p.fur,seed+11,{fuzz:hr*.07,under:()=>{
      if(p.kind==='tux'){c.fillStyle=p.belly;c.beginPath();c.moveTo(0,-hr*.3);c.quadraticCurveTo(hr*.55,hr*.1,hr*.8,hr*1.1);c.lineTo(-hr*.8,hr*1.1);c.quadraticCurveTo(-hr*.55,hr*.1,0,-hr*.3);c.fill()}
      if(p.kind==='shiba'||corgi){const mg=c.createRadialGradient(0,hr*.6,hr*.1,0,hr*.5,hr*.95);mg.addColorStop(0,p.belly);mg.addColorStop(.75,p.belly);mg.addColorStop(1,rgba(p.belly,0));c.fillStyle=mg;c.beginPath();c.ellipse(0,hr*.55,hr*.95,hr*.62,0,0,TAU);c.fill();
        c.fillStyle=p.belly;c.beginPath();c.ellipse(-hr*.38,-hr*.34,hr*.11,hr*.07,-.2,0,TAU);c.ellipse(hr*.38,-hr*.34,hr*.11,hr*.07,.2,0,TAU);c.fill();
        if(corgi){c.beginPath();c.moveTo(-hr*.1,-hr*.98);c.quadraticCurveTo(0,-hr*.6,-hr*.2,hr*.2);c.lineTo(hr*.2,hr*.2);c.quadraticCurveTo(0,-hr*.6,hr*.1,-hr*.98);c.fill()}}
      if(p.kind==='tabby'){c.strokeStyle=rgba(p.fur2,.9);c.lineCap='round';c.lineWidth=s*.028;[-1,0,1].forEach(i=>{c.beginPath();c.moveTo(i*hr*.22,-hr*.98);c.quadraticCurveTo(i*hr*.25,-hr*.8,i*hr*.15,-hr*.55);c.stroke()});
        [-1,1].forEach(k=>{c.beginPath();c.moveTo(k*hr*1.05,hr*.0);c.quadraticCurveTo(k*hr*.9,hr*.05,k*hr*.75,hr*.12);c.moveTo(k*hr*1.05,hr*.22);c.lineTo(k*hr*.8,hr*.25);c.stroke()})}
      if(cat&&p.kind!=='tux'){c.fillStyle=rgba(p.belly,.85);c.beginPath();c.ellipse(0,hr*.55,hr*.55,hr*.4,0,0,TAU);c.fill()}
    }});
    // eyes
    p.blink-=1/60;if(p.blink<-rnd(2.5,5.5))p.blink=.13;
    const er=hr*(cat?.23:.19),ex=hr*(cat?.4:.37),ey=hr*.02;
    const look=pointer.in?[clamp((pointer.x-p.x)/W*6*p.face,-1,1),clamp((pointer.y-p.y)/H*6,-1,1)]:[.25,0];
    const dil=(st==='laser'||st==='chase'?1:0)*.6+(isNight()?.45:0)+(st==='petted'?.2:0);
    if(st==='petted'||st==='wag'||st==='return'){closedEye(-ex,ey,er,true);closedEye(ex,ey,er,true)}
    else if(st==='groom'||p.blink>0){closedEye(-ex,ey,er,false);closedEye(ex,ey,er,false)}
    else{realEye(-ex,ey,er,p.eye,cat,look,clamp(dil,0,.9),0);realEye(ex,ey,er,p.eye,cat,look,clamp(dil,0,.9),0);
      if(p.energy<22&&!fast){c.fillStyle=p.fur;c.beginPath();c.ellipse(-ex,ey-er*.55,er*1.15,er*.55,0,0,TAU);c.ellipse(ex,ey-er*.55,er*1.15,er*.55,0,0,TAU);c.fill()}}
    // blush
    const blush=p.fun>65||st==='petted';const bg2=c.createRadialGradient(0,0,0,0,0,hr*.22);
    [[-hr*.66,hr*.34],[hr*.66,hr*.34]].forEach(([bx,byy])=>{const g=c.createRadialGradient(bx,byy,0,bx,byy,hr*.22);g.addColorStop(0,`rgba(255,120,140,${blush?.45:.22})`);g.addColorStop(1,'rgba(255,120,140,0)');c.fillStyle=g;c.beginPath();c.arc(bx,byy,hr*.22,0,TAU);c.fill()});
    // muzzle, nose, mouth
    const my=hr*.34;
    if(cat){[-1,1].forEach(k=>fur(k*hr*.13,my+hr*.07,hr*.16,hr*.12,p.kind==='tux'?p.belly:tone(p.belly,0),seed+60+k,{fuzz:hr*.03,tex:false}));
      c.fillStyle='rgba(80,50,40,.5)';[-1,1].forEach(k=>[0,1,2].forEach(j=>{c.beginPath();c.arc(k*hr*(.1+j*.05),my+hr*(.04+(j%2)*.04),hr*.012,0,TAU);c.fill()}));
      const ng=c.createLinearGradient(0,my-hr*.1,0,my);ng.addColorStop(0,'#f5a4b0');ng.addColorStop(1,'#d96b7d');c.fillStyle=ng;
      c.beginPath();c.moveTo(-hr*.085,my-hr*.08);c.quadraticCurveTo(0,my-hr*.11,hr*.085,my-hr*.08);c.quadraticCurveTo(hr*.03,my+hr*.01,0,my+hr*.01);c.quadraticCurveTo(-hr*.03,my+hr*.01,-hr*.085,my-hr*.08);c.fill();
      c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(-hr*.025,my-hr*.07,hr*.02,hr*.012,0,0,TAU);c.fill()}
    else{const ng=c.createRadialGradient(-hr*.03,my-hr*.1,hr*.01,0,my-hr*.05,hr*.14);ng.addColorStop(0,'#6a5148');ng.addColorStop(.5,'#2a1d18');ng.addColorStop(1,'#120c09');
      c.fillStyle=ng;c.beginPath();c.moveTo(-hr*.13,my-hr*.1);c.quadraticCurveTo(0,my-hr*.16,hr*.13,my-hr*.1);c.quadraticCurveTo(hr*.12,my,0,my+hr*.02);c.quadraticCurveTo(-hr*.12,my,-hr*.13,my-hr*.1);c.fill();
      c.fillStyle='#0a0605';c.beginPath();c.ellipse(-hr*.05,my-hr*.05,hr*.025,hr*.018,.3,0,TAU);c.ellipse(hr*.05,my-hr*.05,hr*.025,hr*.018,-.3,0,TAU);c.fill();
      c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-hr*.04,my-hr*.12,hr*.04,hr*.016,0,0,TAU);c.fill()}
    c.strokeStyle='rgba(70,40,32,.85)';c.lineWidth=Math.max(1.1,hr*.04);c.lineCap='round';
    const open=st==='beg'||eat||(st==='petted'&&!cat)||(st==='laser'&&Math.sin(t*6)>.6)||(!cat&&happy);
    c.beginPath();c.moveTo(0,my+hr*.01);c.lineTo(0,my+hr*.07);c.stroke();
    if(open){c.fillStyle='#b94a55';c.beginPath();c.moveTo(-hr*.1,my+hr*.07);c.quadraticCurveTo(0,my+hr*.25,hr*.1,my+hr*.07);c.closePath();c.fill();
      if(!cat){c.fillStyle='#f0899a';c.beginPath();c.ellipse(hr*.01,my+hr*.2,hr*.07,hr*.1,0,0,TAU);c.fill()}}
    else{c.beginPath();c.arc(-hr*.055,my+hr*.07,hr*.055,0,Math.PI*.95);c.moveTo(hr*.11,my+hr*.07);c.arc(hr*.055,my+hr*.07,hr*.055,0,Math.PI,false);c.stroke()}
    // ria
    if(cat){c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=.9;[-1,1].forEach(k=>[0,1,2].forEach(j=>{c.beginPath();c.moveTo(k*hr*.25,my+hr*.04+j*hr*.03);c.quadraticCurveTo(k*hr*.7,my-hr*.02+j*hr*.08,k*hr*1.25,my-hr*.08+j*hr*.16);c.stroke()}))}
    c.restore();
    // collar / bandana
    const ACC={muop:['#e95f6b','bell'],mun:['#f2c14e','bow'],xam:['#79b7e3','bell'],bo:['#5aa6d6','scarf'],lac:['#e95f6b','scarf']}[p.id]||['#e95f6b','bell'];
    c.save();c.translate(hx-hr*.1,hy+hr*.86);c.rotate(tilt*.5);
    const cg=c.createLinearGradient(0,-hr*.08,0,hr*.08);cg.addColorStop(0,tone(ACC[0],.2));cg.addColorStop(1,tone(ACC[0],-.2));c.fillStyle=cg;c.beginPath();c.roundRect(-hr*.58,-hr*.07,hr*1.16,hr*.14,hr*.07);c.fill();
    if(ACC[1]==='bell'){const bg=c.createRadialGradient(hr*.02,hr*.1,hr*.02,hr*.05,hr*.15,hr*.12);bg.addColorStop(0,'#fff3b8');bg.addColorStop(.5,'#f3c447');bg.addColorStop(1,'#b8861f');c.fillStyle=bg;c.beginPath();c.arc(hr*.05,hr*.15,hr*.11,0,TAU);c.fill();c.fillStyle='#6b4e14';c.fillRect(hr*.0,hr*.18,hr*.1,hr*.025)}
    if(ACC[1]==='bow'){c.fillStyle=ACC[0];c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-hr*.2,-hr*.25,-hr*.3,-hr*.05);c.quadraticCurveTo(-hr*.3,hr*.2,0,0);c.moveTo(0,0);c.quadraticCurveTo(hr*.2,-hr*.25,hr*.3,-hr*.05);c.quadraticCurveTo(hr*.3,hr*.2,0,0);c.fill();c.fillStyle=tone(ACC[0],-.15);c.beginPath();c.arc(0,0,hr*.07,0,TAU);c.fill()}
    if(ACC[1]==='scarf'){c.fillStyle=ACC[0];c.beginPath();c.moveTo(-hr*.2,0);c.quadraticCurveTo(hr*.05,hr*.05,hr*.3,0);c.lineTo(hr*.05,hr*.42);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.75)';[[.05,.1],[.14,.2],[.04,.27]].forEach(([a,b])=>{c.beginPath();c.arc(hr*a,hr*b,hr*.028,0,TAU);c.fill()})}
    c.restore();
    if(ball&&ball.held===p){drawBallAt(hx+hr*.15,hy+hr*.55,s*.1)}
    c.restore()}
  function drawSleep(p,s,cat,seed){const br=1+Math.sin(t*1.8+p.phase)*.05,hr=s*.3;
    if(cat)c.save(),c.translate(s*.05,-s*.05),fluffyTail(p,s,seed+40,s*.5,s*.055,2.4,1.2),c.restore();
    fur(0,-s*.2,s*.46*br,s*.24*br,p.fur,seed,{under:()=>{const g=c.createRadialGradient(s*.1,s*.15,0,s*.1,s*.15,s*.4);g.addColorStop(0,p.belly);g.addColorStop(1,rgba(p.belly,0));c.fillStyle=g;c.fillRect(-s,-s,s*2,s*2);
      if(p.kind==='tabby'){c.strokeStyle=rgba(p.fur2,.85);c.lineWidth=s*.035;c.lineCap='round';for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*s*.13,-s*.26);c.quadraticCurveTo(i*s*.13+s*.05,-s*.12,i*s*.13,-s*.02);c.stroke()}}}});
    const hx=s*.28,hy=-s*.17;
    [-1,1].forEach(k=>{const g=c.createLinearGradient(0,hy-hr*1.2,0,hy-hr*.4);g.addColorStop(0,tone(p.fur,-.15));g.addColorStop(1,p.fur);c.fillStyle=g;c.beginPath();c.moveTo(hx+k*hr*.75,hy-hr*.35);c.quadraticCurveTo(hx+k*hr*.65,hy-hr*1.25,hx+k*hr*.35,hy-hr*1.05);c.lineTo(hx+k*hr*.08,hy-hr*.65);c.closePath();c.fill()});
    fur(hx,hy,hr,hr*.86,p.fur,seed+11,{fuzz:hr*.06,under:()=>{if(p.kind==='tux'||p.sp==='dog'){c.fillStyle=p.belly;c.beginPath();c.ellipse(0,hr*.45,hr*.75,hr*.42,0,0,TAU);c.fill()}
      if(p.kind==='tabby'){c.strokeStyle=rgba(p.fur2,.9);c.lineWidth=s*.025;[-1,0,1].forEach(i=>{c.beginPath();c.moveTo(i*hr*.2,-hr*.85);c.lineTo(i*hr*.14,-hr*.55);c.stroke()})}}});
    [-1,1].forEach(k=>closedEye(hx+k*hr*.38,hy-hr*.02,hr*.17,false));
    [-1,1].forEach(k=>{const g=c.createRadialGradient(hx+k*hr*.6,hy+hr*.3,0,hx+k*hr*.6,hy+hr*.3,hr*.2);g.addColorStop(0,'rgba(255,120,140,.4)');g.addColorStop(1,'rgba(255,120,140,0)');c.fillStyle=g;c.beginPath();c.arc(hx+k*hr*.6,hy+hr*.3,hr*.2,0,TAU);c.fill()});
    c.fillStyle=cat?'#e07f90':'#2a1d18';c.beginPath();c.ellipse(hx,hy+hr*.25,hr*.08,hr*.05,0,0,TAU);c.fill();
    // front paws under chin
    fur(hx-hr*.2,hy+hr*.8,hr*.32,hr*.13,(p.kind==='grey'||p.kind==='tabby')?tone(p.fur,.1):p.belly,seed+77,{fuzz:hr*.04,tex:false});
    const bb=(Math.sin(t*1.8+p.phase)+1)/2;c.fillStyle='rgba(200,230,255,.5)';c.strokeStyle='rgba(150,190,230,.8)';c.lineWidth=1;c.beginPath();c.arc(hx+hr*.28,hy+hr*.32,hr*(.06+bb*.17),0,TAU);c.fill();c.stroke()}
  function shade(hex,k){const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,f=v=>Math.round(clamp(k<0?v*(1+k):v+(255-v)*k,0,255));return`rgb(${f(r)},${f(g)},${f(b)})`}
  function drawBallAt(x,y,r){const gr=c.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);gr.addColorStop(0,'#f6ff9a');gr.addColorStop(1,'#b8d43a');c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    c.strokeStyle='#fff';c.lineWidth=Math.max(1,r*.15);c.beginPath();c.arc(x-r*.9,y,r*.8,-.8,.8);c.stroke();c.beginPath();c.arc(x+r*.9,y,r*.8,Math.PI-.8,Math.PI+.8);c.stroke()}
  function drawYarn(){if(!yarn)return;const r=clamp(W*.014,10,16);c.fillStyle='rgba(50,30,20,.2)';c.beginPath();c.ellipse(yarn.x,yarn.y+2,r,r*.3,0,0,TAU);c.fill();
    c.save();c.translate(yarn.x,yarn.y-r);c.rotate(yarn.rot);c.fillStyle='#e7768f';c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.strokeStyle='#c4506c';c.lineWidth=1.5;
    for(let i=0;i<4;i++){c.beginPath();c.ellipse(0,0,r*.9,r*(.25+i*.2),i*.8,0,TAU);c.stroke()}c.restore();
    c.strokeStyle='#e7768f';c.lineWidth=1.5;c.beginPath();c.moveTo(yarn.x,yarn.y);c.quadraticCurveTo(yarn.x-r*2,yarn.y+r,yarn.x-r*3.5,yarn.y+r*.3);c.stroke()}

  /* ---------------- pet AI ---------------- */
  const speed=(p,run)=>sc(p)*(run?3.6:1.25);
  function goTo(p,x,y,st,run){p.tx=clamp(x,W*.04,W*.96);p.ty=clamp(y,FT+(H-FT)*.1,YMAX());p.state=st;p.run=!!run}
  function emote(p,e,dur=2.2){p.emote=e;p.emoteT=dur}
  function decide(p){
    p.tm=rnd(2,5);const cat=p.sp==='cat',night=isNight(),bowl=cat?L.bowlCat:L.bowlDog,food=cat?G.bowl.cat:G.bowl.dog;
    if(G.focus&&Math.random()<.85){const B=cat?L.bedCat:L.bedDog;goTo(p,B.x+rnd(-20,20),B.y+rnd(-6,6),'gosleep');return}
    if(p.energy<22||(night&&Math.random()<(cat?.15:.55))){const B=cat?L.bedCat:L.bedDog;goTo(p,B.x+rnd(-25,25),B.y+rnd(-6,6),'gosleep');return}
    if(p.hunger>55){if(food>.05){goTo(p,bowl.x-sc(p)*.6,bowl.y+4,'goeat');return}goTo(p,bowl.x-sc(p)*.9,bowl.y+10,'beg');emote(p,'🍽️');return}
    if(cat&&yarn&&Math.random()<.5){goTo(p,yarn.x,yarn.y,'chase',true);return}
    if(!cat&&ball&&!ball.held&&ball.z<1&&Math.random()<.5){goTo(p,ball.x,ball.y,'chase',true);return}
    const r=Math.random();
    if(r<.42)goTo(p,rnd(W*.06,W*.94),rnd(FT+(H-FT)*.15,YMAX()),'walk');
    else if(r<.66){p.state='idle';p.tm=rnd(2,5)}
    else if(r<.8){p.state=cat?'groom':'wag';p.tm=rnd(2,4)}
    else if(r<.88&&p.energy>50){goTo(p,rnd(W*.06,W*.94),rnd(FT+(H-FT)*.15,YMAX()),'zoom',true);emote(p,cat?'⚡':'💨',1.2)}
    else{const o=pick(pets.filter(q=>q!==p));goTo(p,o.x-sc(p)*.9*Math.sign(o.x-p.x||1),o.y,'walk');emote(p,'💬',1.2)}}
  function step(p,dt){
    const cat=p.sp==='cat';
    p.hunger=clamp(p.hunger+dt*(p.state==='eat'?-14:.12),0,100);
    p.fun=clamp(p.fun-dt*.1,0,100);
    p.energy=clamp(p.energy+dt*(p.state==='sleep'?2.2:(p.state==='run'||p.state==='zoom'||p.state==='chase'||p.state==='laser'?-.6:-.05)),0,100);
    if(p.emoteT>0)p.emoteT-=dt;
    // cats prioritise the laser
    if(cat&&laser&&p.state!=='eat'){if(p.state==='sleep'){if(Math.random()<dt*.5){p.state='idle';emote(p,'❗',1)}}else{p.state='laser';p.tx=laser.x;p.ty=clamp(laser.y,FT+(H-FT)*.1,YMAX());p.run=true}}
    else if(p.state==='laser'){p.state='idle';p.tm=rnd(1,2)}
    const moving=['walk','zoom','chase','return','goeat','gosleep','beg','laser','come'].includes(p.state);
    if(moving){
      if(p.state==='chase'){const tg=cat?yarn:ball;if(!tg||(ball&&tg===ball&&ball.held)){p.state='idle';p.tm=1}else{p.tx=tg.x;p.ty=tg.y}}
      const dx=p.tx-p.x,dy=(p.ty-p.y)*1.4,d=Math.hypot(dx,dy),v=speed(p,p.run||p.state==='laser')*(p.state==='laser'?1.25:1);
      if(Math.abs(dx)>2)p.face=dx>0?1:-1;
      if(d<Math.max(4,v*dt*1.2)){p.vx=p.vy=0;arrive(p)}else{p.vx=dx/d*v;p.vy=dy/d*v/1.4;p.x+=p.vx*dt;p.y+=p.vy*dt}
    }else{p.vx=p.vy=0;p.tm-=dt;if(p.state==='sleep'){if(p.energy>=99&&!G.focus&&!(isNight()&&!cat&&Math.random()<.995))p.tm=Math.min(p.tm,0);else p.tm=1}
      if(p.state==='eat'){const k=cat?'cat':'dog';G.bowl[k]=Math.max(0,G.bowl[k]-dt*.035);if(p.hunger<6||G.bowl[k]<=0){p.state='idle';p.tm=2;emote(p,'😋')}else p.tm=1}
      if(p.tm<=0)decide(p)}
    // jump while chasing the laser
    if(p.state==='laser'&&laser&&Math.hypot(p.x-laser.x,p.y-laser.y)<sc(p)*.6&&p.z<=0&&Math.random()<.05)p.jz=sc(p)*1.4;
    if(p.jz){p.z+=p.jz*dt*4;p.jz-=sc(p)*dt*9;if(p.z<=0){p.z=0;p.jz=0}}
    if(p.state==='sleep'&&Math.random()<dt*.7)parts.push({k:'z',x:p.x+sc(p)*.3*p.face,y:p.y-sc(p)*.55,vy:-14,vx:rnd(4,10),l:2.2,L:2.2,s:rnd(10,16)})}
  function arrive(p){const cat=p.sp==='cat';
    switch(p.state){
      case 'goeat':p.state='eat';p.face=1;p.tm=1;break;
      case 'gosleep':p.state='sleep';p.tm=1;break;
      case 'beg':p.state='idle';p.tm=rnd(2,3);emote(p,'🍽️');if(Math.random()<.5)sfx(cat?'meow':'bark');break;
      case 'chase':
        if(!cat&&ball&&!ball.held){ball.held=p;p.fun=Math.min(100,p.fun+15);goTo(p,W*rnd(.35,.65),FT+(H-FT)*rnd(.5,.85),'return');emote(p,'🎾',1.4)}
        else if(cat&&yarn){const a=rnd(-1,1);yarn.vx+=Math.cos(a)*rnd(80,160)*p.face;yarn.vy+=rnd(-40,40);p.fun=Math.min(100,p.fun+8);p.state='idle';p.tm=rnd(.4,1);if(Math.random()<.5)emote(p,'🧶',1);
          if(Math.random()<.35)yarn.tired=(yarn.tired||0)+1;if(yarn.tired>5){p.tm=3}}
        else{p.state='idle';p.tm=1}break;
      case 'return':if(ball){ball.held=null;ball.x=p.x+sc(p)*.5*p.face;ball.y=p.y;ball.z=0;ball.vx=ball.vy=ball.vz=0}p.state='wag';p.tm=2.5;emote(p,'💖',1.6);sfx('bark');break;
      case 'laser':break;
      case 'come':p.state='petted';p.tm=2;emote(p,'💕');break;
      default:p.state='idle';p.tm=rnd(1,3)}}

  /* ---------------- toys & particles ---------------- */
  function throwBall(x,y){ball={x:W/2,y:H,z:H*.5,sx:W/2,sy:H,tx:x,ty:clamp(y,FT+(H-FT)*.12,YMAX()),f:0,vx:0,vy:0,vz:0,held:null};
    sfx('pop');pets.filter(p=>p.sp==='dog'&&p.state!=='eat').forEach(p=>{if(p.state==='sleep'&&Math.random()<.5)return;goTo(p,ball.tx,ball.ty,'chase',true);emote(p,'❗',1)})}
  function stepBall(dt){if(!ball||ball.held)return;
    if(ball.f<1){ball.f=Math.min(1,ball.f+dt*1.6);ball.x=lerp(ball.sx,ball.tx,ball.f);ball.y=lerp(ball.sy,ball.ty,ball.f);ball.z=Math.sin(ball.f*Math.PI)*H*.35;if(ball.f>=1){ball.vz=H*.25;ball.vx=(ball.tx-ball.sx)*.15;ball.vy=0}return}
    ball.z+=ball.vz*dt;ball.vz-=H*1.6*dt;if(ball.z<0){ball.z=0;ball.vz=-ball.vz*.45;if(ball.vz<20)ball.vz=0}
    ball.x+=ball.vx*dt;ball.vx*=Math.pow(.25,dt);ball.x=clamp(ball.x,W*.03,W*.97)}
  function drawBall(){if(!ball||ball.held)return;const r=clamp(W*.011,8,13);c.fillStyle='rgba(50,30,20,.25)';c.beginPath();c.ellipse(ball.x,ball.y,r*(1-ball.z/H),r*.3,0,0,TAU);c.fill();drawBallAt(ball.x,ball.y-r-ball.z,r)}
  function dropYarn(x,y){yarn={x,y:clamp(y,FT+(H-FT)*.12,YMAX()),vx:0,vy:0,rot:0,tired:0};sfx('pop');pets.filter(p=>p.sp==='cat'&&p.state!=='sleep'&&p.state!=='eat').forEach(p=>{goTo(p,yarn.x,yarn.y,'chase',true);emote(p,'👀',1)})}
  function stepYarn(dt){if(!yarn)return;yarn.x+=yarn.vx*dt;yarn.y+=yarn.vy*dt;yarn.rot+=yarn.vx*dt*.05;yarn.vx*=Math.pow(.2,dt);yarn.vy*=Math.pow(.2,dt);
    if(yarn.x<W*.03||yarn.x>W*.97)yarn.vx*=-1;yarn.x=clamp(yarn.x,W*.03,W*.97);yarn.y=clamp(yarn.y,FT+(H-FT)*.12,YMAX());
    pets.forEach(p=>{if(p.sp==='cat'&&p.state==='idle'&&Math.hypot(p.x-yarn.x,p.y-yarn.y)<sc(p)*3&&Math.random()<dt*.8&&(yarn.tired||0)<6)goTo(p,yarn.x,yarn.y,'chase',true)})}
  function hearts(x,y,n=6,ch='❤'){for(let i=0;i<n;i++)parts.push({k:'t',ch,x:x+rnd(-14,14),y:y+rnd(-6,6),vx:rnd(-20,20),vy:rnd(-60,-30),l:rnd(1,1.6),L:1.6,s:rnd(14,22),col:pick(['#ff6f91','#ff8fab','#ffb3c6'])})}
  function drawParts(dt){for(const q of parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt;const a=clamp(q.l/q.L*1.5,0,1);c.globalAlpha=a;
      if(q.k==='z'){c.fillStyle='#6b7fb8';c.font=`700 ${q.s}px "Segoe UI",system-ui`;c.fillText('z',q.x,q.y)}
      else{c.fillStyle=q.col||'#ff6f91';c.font=`${q.s}px "Segoe UI Emoji","Apple Color Emoji",system-ui`;c.fillText(q.ch,q.x,q.y)}}
    c.globalAlpha=1;for(let i=parts.length-1;i>=0;i--)if(parts[i].l<=0)parts.splice(i,1)}
  function drawEmote(p){if(!p.emote||p.emoteT<=0)return;const s=sc(p),x=p.x,y=p.y-s*1.15-p.z,a=clamp(p.emoteT*3,0,1);c.globalAlpha=a;
    c.fillStyle='#fff';c.strokeStyle='#3e2731';c.lineWidth=3;c.beginPath();c.rect(Math.round(x-18),Math.round(y-18),36,30);c.fill();c.stroke();
    c.beginPath();c.moveTo(x-5,y+12);c.lineTo(x,y+19);c.lineTo(x+5,y+12);c.fill();
    c.font='18px "Segoe UI Emoji","Apple Color Emoji",system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#333';c.fillText(p.emote,x,y-3);c.textAlign='left';c.textBaseline='alphabetic';c.globalAlpha=1}
  function drawLaser(){if(!laser)return;const g=c.createRadialGradient(laser.x,laser.y,0,laser.x,laser.y,14);g.addColorStop(0,'rgba(255,40,40,1)');g.addColorStop(.3,'rgba(255,40,40,.6)');g.addColorStop(1,'rgba(255,40,40,0)');
    c.fillStyle=g;c.beginPath();c.arc(laser.x,laser.y,14,0,TAU);c.fill()}
  function drawHover(){if(G.tool!=='hand'||!pointer.in)return;const p=hit(pointer.x,pointer.y);if(!p)return;const s=sc(p);
    c.font='700 13px "Segoe UI",system-ui';const txt=p.name;const w=c.measureText(txt).width+18;c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.rect(Math.round(p.x-w/2),Math.round(p.y+8),Math.round(w),22);c.fill();
    c.fillStyle='#5b4636';c.textAlign='center';c.fillText(txt,p.x,p.y+23);c.textAlign='left'}

  /* ---------------- interaction ---------------- */
  function hit(x,y){let best=null,bd=1e9;for(const p of pets){const s=sc(p),d=Math.hypot(x-p.x,(y-(p.y-s*.45-p.z))*1.3);if(d<s*.7&&d<bd){bd=d;best=p}}return best}
  function petIt(p){const cat=p.sp==='cat';const was=p.state;p.fun=Math.min(100,p.fun+18);p.state='petted';p.tm=2.2;p.vx=p.vy=0;hearts(p.x,p.y-sc(p)*.8,7);
    sfx(cat?(was==='sleep'||Math.random()<.5?'purr':'meow'):'bark');emote(p,was==='sleep'?'😪':(cat?'😽':'🥰'),1.6);emit('pet',p)}
  view.addEventListener('pointerdown',e=>{if(G.scene!=='room')return;const x=e.clientX,y=e.clientY;if(G.tool==='hand'){const p=hit(x,y);if(p)petIt(p);else if(y>FT){parts.push({k:'t',ch:'✨',x,y,vx:0,vy:-30,l:.7,L:.7,s:16})}}
    else if(G.tool==='ball'){if(y>FT*.8)throwBall(x,Math.max(y,FT+10))}
    else if(G.tool==='yarn'){if(y>FT*.8)dropYarn(x,Math.max(y,FT+10))}});
  view.addEventListener('pointermove',e=>{if(G.scene!=='room'){view.style.cursor='default';return}pointer={x:e.clientX,y:e.clientY,in:true};if(G.tool==='laser'&&e.clientY>FT-20)laser={x:e.clientX,y:Math.max(e.clientY,FT)};else laser=null;
    view.style.cursor=G.tool==='hand'?(hit(e.clientX,e.clientY)?'grab':'default'):G.tool==='laser'?'none':'crosshair'});
  view.addEventListener('pointerleave',()=>{pointer.in=false;laser=null});

  /* ---------------- main loop ---------------- */
  let last=performance.now(),acc=0,saveT=0;
  function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    pets.forEach(p=>step(p,dt));stepBall(dt);stepYarn(dt);
    if(G.scene!=='room'){PawScenes.draw(PawPixel.lc,t,dt,G.focus);PawPixel.present(view,vc,null,W,H,'rich');
      if((saveT+=dt)>5){saveT=0;persist()}acc+=dt;if(acc>.5){acc=0;emit('tick')}requestAnimationFrame(frame);return}
    c=rc;c.drawImage(bg,0,0,W,H);drawWindow();drawClock();drawBowls();
    const objs=pets.map(p=>({y:p.y,d:()=>drawPet(p)}));if(ball&&!ball.held)objs.push({y:ball.y,d:drawBall});if(yarn)objs.push({y:yarn.y,d:drawYarn});
    objs.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
    // night lighting
    const dl=daylight();if(dl<1){c.fillStyle=`rgba(20,24,60,${(1-dl)*(lampOn()?.32:.5)})`;c.fillRect(0,0,W,H)}
    if(G.focus){c.fillStyle='rgba(30,25,45,.18)';c.fillRect(0,0,W,H)}
    drawLampHead();drawLaser();
    PawPixel.present(view,vc,cv,W,H);
    // crisp overlay (emotes, names, particles) drawn on the real screen
    c=vc;vc.imageSmoothingEnabled=false;pets.forEach(drawEmote);drawParts(dt);drawHover();c=rc;
    if((saveT+=dt)>5){saveT=0;persist()}
    acc+=dt;if(acc>.5){acc=0;emit('tick')}
    requestAnimationFrame(frame)}
  function persist(){const o={scene:G.scene,light:G.light,lamp:G.lamp,sfx:G.sfx,bowlCat:G.bowl.cat,bowlDog:G.bowl.dog};pets.forEach(p=>{o[p.id+'_h']=p.hunger;o[p.id+'_f']=p.fun;o[p.id+'_e']=p.energy});localStorage.setItem(KEY,JSON.stringify(o))}
  addEventListener('resize',resize);addEventListener('beforeunload',persist);
  resize();requestAnimationFrame(frame);

  /* ---------------- UI API ---------------- */
  window.PawRoom={pets,G,
    tool(k){G.tool=k;laser=null},
    feed(){G.bowl.cat=1;G.bowl.dog=1;sfx('pop');pets.forEach(p=>{if(p.state!=='sleep'&&p.hunger>20){const cat=p.sp==='cat',B=cat?L.bowlCat:L.bowlDog;goTo(p,B.x-sc(p)*.6+rnd(-10,10),B.y+4,'goeat');emote(p,'😋',1.2)}});emit('feed')},
    call(id){const p=pets.find(q=>q.id===id);if(!p)return;if(p.state==='sleep'){p.energy=Math.max(p.energy,40)}goTo(p,W*.5+rnd(-40,40),FT+(H-FT)*.6,'come',true);emote(p,'❗',1);sfx(p.sp==='cat'?'meow':'bark')},
    pet(id){const p=pets.find(q=>q.id===id);if(p)petIt(p)},
    light(m){G.light=m;persist()},lamp(v){G.lamp=v;persist()},sfx(v){G.sfx=v;persist()},
    focus(v){G.focus=v;pets.forEach(p=>{p.tm=Math.min(p.tm,rnd(.2,1.5))});if(!v)pets.forEach(p=>{if(p.state==='sleep'){p.energy=Math.max(p.energy,70);p.tm=0;p.state='idle'}})},
    chime:()=>sfx('chime'),
    scene(id){G.scene=id;laser=null;persist();emit('scene')},
    clearToys(){ball=null;yarn=null},
    mood(p){if(p.state==='sleep')return'💤 Sleeping';if(p.state==='gosleep')return'🥱 Heading to bed';if(p.state==='eat'||p.state==='goeat')return'🍖 Eating';if(p.state==='laser')return'🔴 Chasing the laser';
      if(p.state==='chase'||p.state==='return')return p.sp==='cat'?'🧶 Playing with yarn':'🎾 Playing ball';if(p.state==='petted')return'🥰 Being petted';if(p.state==='zoom')return'⚡ Zoomies';
      if(p.hunger>70)return'🍽️ Hungry';if(p.energy<25)return'🥱 Sleepy';if(p.fun<30)return'😿 Bored';if(p.state==='groom')return'👅 Grooming';if(p.state==='walk')return'🐾 Strolling';return p.fun>70?'😊 Happy':'🙂 Relaxed'},
    on(f){hooks.push(f)}};
})();

````

### assets\scenes.js
````js
/* =====================================================================
   PawHouse · Nature scenes (painterly pixel art, fully procedural)
   - Aerial perspective, rim light, soft mist, god rays, water reflections
   - Every scene has a small "story" element and a short caption
   - All motion is slowed down (SLOW) for a calm, unhurried feel
   - Nature sounds are played randomly by assets/ambient.js
   ===================================================================== */
(function(){
  const TAU=Math.PI*2,SLOW=.5;
  let g=null,w=1,h=1;

  /* ---------------- maths & colour ---------------- */
  const rng=seed=>{let s=(seed*2654435761)>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}};
  const clamp=(x,a,b)=>x<a?a:x>b?b:x;
  const hex=c=>{const n=parseInt(c.slice(1),16);return[n>>16,(n>>8)&255,n&255]};
  const rgba=(c,a)=>{const[r,gg,b]=hex(c);return`rgba(${r},${gg},${b},${a})`};
  const mix=(a,b,k)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
  function vnoise(seed){const r=rng(seed),T=new Float32Array(1024);for(let i=0;i<1024;i++)T[i]=r();
    return x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f),a=T[i&1023];return a+(T[(i+1)&1023]-a)*u}}
  function fbm(n,x,oct=5,ridged=false){let s=0,a=1,f=1,nm=0;for(let o=0;o<oct;o++){let v=n(x*f+o*17.3);if(ridged)v=1-Math.abs(v*2-1);s+=v*a;nm+=a;a*=.5;f*=2.1}return s/nm}
  const gauss=r=>(r()+r()+r()-1.5)/1.5;

  /* ---------------- drawing primitives ---------------- */
  const A=a=>g.globalAlpha=a;
  const R=(x,y,ww,hh,col)=>{if(col)g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(ww)),Math.max(1,Math.round(hh)))};
  const P=(x,y,col)=>R(x,y,1,1,col);
  function vgrad(y0,y1,stops){const gr=g.createLinearGradient(0,y0,0,y1);stops.forEach((s,i)=>Array.isArray(s)?gr.addColorStop(s[0],s[1]):gr.addColorStop(stops.length>1?i/(stops.length-1):0,s));return gr}
  function fillV(y0,y1,stops){g.fillStyle=vgrad(y0,y1,stops);g.fillRect(0,Math.floor(y0),w,Math.ceil(y1-y0)+1)}
  function disc(x,y,r,col){if(col)g.fillStyle=col;g.beginPath();g.arc(Math.round(x),Math.round(y),Math.max(.6,r),0,TAU);g.fill()}
  function ell(x,y,rx,ry,col){if(col)g.fillStyle=col;g.beginPath();g.ellipse(Math.round(x),Math.round(y),Math.max(.6,rx),Math.max(.6,ry),0,0,TAU);g.fill()}
  function glow(x,y,r,col,a=.5,op){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rgba(col,a));gr.addColorStop(.35,rgba(col,a*.4));gr.addColorStop(1,rgba(col,0));
    if(op)g.globalCompositeOperation=op;g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.globalCompositeOperation='source-over'}
  function softEll(x,y,rx,ry,col,a){g.save();g.translate(x,y);g.scale(rx,ry);const gr=g.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,rgba(col,a));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(-1,-1,2,2);g.restore()}
  function poly(pts,col){g.fillStyle=col;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
  function sprite(map,x,y,cols,flip){const rows=map.trim().split('\n').map(r=>r.trim());rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i];if(ch!=='.')P(x+(flip?row.length-1-i:i),y+j,cols[ch])}})}

  /* terrain profile: returns y for each column */
  function profile(seed,base,amp,scale,o={}){const n=vnoise(seed),H=new Float32Array(w+2);
    for(let x=0;x<w+2;x++){let v=fbm(n,x/w*scale+seed*.37,o.oct||5,o.ridged);if(o.ridged||o.lo)v=clamp((v-(o.lo==null?.42:o.lo))/(1-(o.lo==null?.42:o.lo)),0,1);if(o.pow)v=Math.pow(v,o.pow);if(o.env)v*=o.env(x/w);H[x]=base-amp*v}return H}
  /* draws a landform with gradient, slope shading, rim light and snow */
  function ridge(H,o){let mn=1e9;for(let x=0;x<w;x++)mn=Math.min(mn,H[x]);const bot=o.bottom||h,s=o.sun||1,n=vnoise(o.seed||3);
    g.fillStyle=vgrad(mn,bot,[o.top,o.bot||o.top]);for(let x=0;x<w;x++){const y=Math.round(H[x]);g.fillRect(x,y,1,bot-y+1)}
    const S=new Float32Array(w);for(let x=0;x<w;x++){let a=0,c=0;for(let k=-3;k<=3;k++){const i=clamp(x+k,0,w-1);a+=(H[i+1]-H[Math.max(0,i-1)])*s;c++}S[x]=a/c}
    for(let x=0;x<w;x++){const y=Math.round(H[x]),sl=S[x],lit=sl>0;
      if(o.shade){const k=clamp(-sl*.9+.1,0,1);if(k>0){const d=(o.depth||(bot-mn)*.6)*(.6+.4*n(x*.03));A(o.shade*k);g.fillStyle=vgrad(y,y+d,[o.shadeCol||'#000000',rgba(o.shadeCol||'#000000',0)]);g.fillRect(x,y,1,d);A(1)}}
      if(o.snowLine&&y<o.snowLine){const d=(o.snowLine-y)*(.55+.5*n(x*.4+9));R(x,y,1,d,lit?o.snow:(o.snowShade||o.snow))}
      if(o.rim&&lit&&sl>.15)P(x,y,o.rim)}}
  function pine(x,by,ht,o){x=Math.round(x);by=Math.round(by);const tw=Math.max(1,Math.round(ht*.06)),tiers=Math.max(2,Math.round(ht/5)),s=o.sun||1;
    R(x,by-ht*.18,tw,ht*.18,o.trunk||o.dark);
    for(let i=0;i<ht*.88;i++){const k=i/(ht*.88),pos=(k*tiers)%1,wd=Math.round((.3+.7*pos)*k*ht*.27),y=by-Math.round(ht)+i;
      R(x-wd,y,wd*2+1,1,o.dark);if(o.lit&&wd>0)R(s>0?x+1:x-Math.max(1,Math.round(wd*.6)),y,Math.max(1,Math.round(wd*.6)),1,o.lit);
      if(o.snow&&pos<.22&&i>2)R(x-wd,y,wd*2+1,1,o.snow)}}
  function pines(base,n,hmin,hmax,o,seed){const r=rng(seed),L=[];for(let i=0;i<n;i++){const x=r()*w;L.push([x,(typeof base==='number'?base:base[Math.round(clamp(x,0,w-1))])+r()*2,hmin+r()*(hmax-hmin)])}
    L.sort((a,b)=>a[1]-b[1]).forEach(([x,y,ht])=>pine(x,y,ht,o))}
  function blobTree(x,by,ht,o,seed){const r=rng(seed);R(x-ht*.035,by-ht*.55,Math.max(1,ht*.07),ht*.55,o.trunk);
    if(o.branch){R(x-ht*.15,by-ht*.48,ht*.15,1,o.trunk);R(x+ht*.02,by-ht*.42,ht*.14,1,o.trunk)}
    const B=[];for(let i=0;i<9;i++){const a=r()*TAU,d=Math.sqrt(r())*ht*.26;B.push([x+Math.cos(a)*d*1.2,by-ht*.66+Math.sin(a)*d*.75,ht*(.12+r()*.09)])}
    B.forEach(([a,b,rr])=>disc(a,b+rr*.2,rr,o.dark));B.forEach(([a,b,rr])=>disc(a,b,rr*.85,o.mid));B.forEach(([a,b,rr])=>disc(a-rr*.25*(o.sun||-1)*-1,b-rr*.3,rr*.5,o.lit))}
  function cloud(x,y,s,c,seed){const r=rng(seed),pts=[];for(let i=0;i<8;i++)pts.push([(r()-.5)*s*3.4,-r()*s*.7,s*(.45+r()*.5)]);
    pts.forEach(([a,b,rr])=>disc(x+a,y+b+rr*.22,rr,c.shade));pts.forEach(([a,b,rr])=>disc(x+a,y+b,rr*.9,c.mid));pts.forEach(([a,b,rr])=>disc(x+a+(c.lx||0)*rr*.25,y+b-rr*.28,rr*.62,c.lit))}
  function streak(x,y,len,th,col,a){softEll(x,y,len,th,col,a)}
  function mist(T,y,th,col,a,spd,seed,n=5){const r=rng(seed);for(let i=0;i<n;i++){const ww=w*(.3+r()*.4),x=((r()*w*1.5+T*spd*(.6+r()*.8))%(w+ww*2))-ww,yy=y+(r()-.5)*th*.8;
      softEll(x,yy,ww/2,th/2*(.6+r()*.6),col,a*(.6+.4*Math.sin(T*.3+i*2)))}}
  function rays(sx,sy,ang,spread,n,len,col,a,T,seed){const r=rng(seed);g.globalCompositeOperation='screen';
    for(let i=0;i<n;i++){const an=ang+(r()-.5)*spread,wd=.02+r()*.05,al=a*(.45+.55*Math.sin(T*.35+i*1.9)),L=len*(.7+r()*.5);
      const ex=sx+Math.cos(an)*L,ey=sy+Math.sin(an)*L,gr=g.createLinearGradient(sx,sy,ex,ey);gr.addColorStop(0,rgba(col,al));gr.addColorStop(1,rgba(col,0));
      g.fillStyle=gr;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+Math.cos(an-wd)*L,sy+Math.sin(an-wd)*L);g.lineTo(sx+Math.cos(an+wd)*L,sy+Math.sin(an+wd)*L);g.fill()}
    g.globalCompositeOperation='source-over'}
  /* mirror the frame above y0 into rows y0..y1 with gentle ripples */
  function reflect(y0,y1,T,amp=1,tint,ta=[.35,.65]){const c=g.canvas;y0=Math.round(y0);y1=Math.round(y1);
    for(let y=y0;y<y1;y++){const d=y-y0,sy=y0-1-d;if(sy<0)break;const k=d/(y1-y0),dx=(Math.sin(d*.55-T*1.1)*(.4+k)+Math.sin(d*.21+T*.6)*.6)*amp;
      g.drawImage(c,0,sy,w,1,Math.round(dx)-2,y,w+4,1)}
    if(tint){g.fillStyle=vgrad(y0,y1,[rgba(tint,ta[0]),rgba(tint,ta[1])]);g.fillRect(0,y0,w,y1-y0)}}
  function glints(y0,y1,cx,sp0,sp1,T,n,cols,seed,rate=.5){const r=rng(seed);for(let i=0;i<n;i++){const k=Math.pow(r(),1.4),y=y0+k*(y1-y0),sp=sp0+(sp1-sp0)*k,x=cx+gauss(r)*sp,ph=r()*TAU,len=1+Math.round(k*4*r()+r()*2);
      const v=Math.sin(T*rate*(1+r())+ph);if(v>.3){A(clamp((v-.3)*2,0,1));R(x,y,len,1,cols[i%cols.length]);A(1)}}}
  function initStars(st,n,ymax,seed){const r=rng(seed);st.stars=[];const C=['#ffffff','#dfe8ff','#fff2d8','#cfd8ff','#ffe0c0'];
    for(let i=0;i<n;i++)st.stars.push([r()*w,Math.pow(r(),1.25)*ymax,r(),r()*TAU,C[(r()*C.length)|0]])}
  function drawStars(st,T,a=1){for(const[x,y,b,ph,c]of st.stars){const tw=.6+.4*Math.sin(T*(.6+b)+ph);A(a*tw*(.35+b*.65));P(x,y,c);
      if(b>.96){A(a*tw*.35);P(x-1,y,c);P(x+1,y,c);P(x,y-1,c);P(x,y+1,c)}}A(1)}
  function particles(st,key,max,make,step,draw){const L=st[key]=st[key]||[];while(L.length<max)L.push(make(true));for(let i=0;i<L.length;i++){const p=L[i];if(step(p)===false)L[i]=make(false);else draw(p)}}
  function birds(st,T,col,n=2,y0=.1,y1=.3){st.birds=st.birds||[];if(st.birds.length<n&&Math.random()<.0025)st.birds.push({x:-6,y:h*(y0+Math.random()*(y1-y0)),v:5+Math.random()*4,ph:Math.random()*9});
    for(const b of st.birds){b.x+=b.v*st.dt;b.y+=Math.sin(T*.7+b.ph)*.03;const f=Math.sin(T*5+b.ph);g.fillStyle=col;P(b.x,b.y);P(b.x-1,b.y-(f>0?1:0));P(b.x+1,b.y-(f>0?1:0));P(b.x-2,b.y-(f>0?1:-1)*(Math.abs(f)>.5?1:0)-(f>0?1:0));P(b.x+2,b.y-(f>0?1:-1)*(Math.abs(f)>.5?1:0)-(f>0?1:0))}
    st.birds=st.birds.filter(b=>b.x<w+8)}
  function fireflies(st,T,n,y0,y1,col='#ffe98a'){particles(st,'ff',n,()=>({x:Math.random()*w,y:y0+Math.random()*(y1-y0),ph:Math.random()*9,v:.2+Math.random()*.4}),
    p=>{p.x+=Math.sin(T*p.v+p.ph)*.08;p.y+=Math.cos(T*p.v*.8+p.ph)*.05},p=>{const a=Math.max(0,Math.sin(T*.9*p.v+p.ph));if(a>.1){glow(p.x,p.y,4,col,a*.5,'screen');A(a);P(p.x,p.y,col);A(1)}})}
  function drift(st,key,n,cols,o={}){particles(st,key,n,init=>({x:Math.random()*w*1.3,y:init?Math.random()*h:-2,v:(o.v||4)*(.6+Math.random()*.8),ph:Math.random()*9,c:cols[(Math.random()*cols.length)|0]}),
    p=>{p.y+=p.v*st.dt;p.x+=(Math.sin(st.T*.9+p.ph)*.12-(o.wind||.06));if(p.y>(o.floor||h)||p.x<-3)return false},
    p=>{P(p.x,p.y,p.c);if(o.big&&Math.sin(st.T*1.6+p.ph)>0)P(p.x+1,p.y,p.c)})}
  function snowfall(st,n){particles(st,'snow',n,init=>({x:Math.random()*w,y:init?Math.random()*h:-2,v:3+Math.random()*5,ph:Math.random()*9}),
    p=>{p.y+=p.v*st.dt;p.x+=Math.sin(st.T*.6+p.ph)*.05;if(p.y>h)return false},p=>{A(p.v>6?.95:.6);P(p.x,p.y,'#f4f7ff');A(1)})}
  function butterflies(st,n,y0,y1,cols){particles(st,'bf',n,()=>({x:Math.random()*w,y:y0+Math.random()*(y1-y0),vx:(Math.random()-.5)*5,ph:Math.random()*9,c:cols[(Math.random()*cols.length)|0]}),
    p=>{p.x+=p.vx*st.dt+Math.sin(st.T*1.2+p.ph)*.05;p.y+=Math.sin(st.T*1.7+p.ph)*.08;if(p.x<-4||p.x>w+4)return false},
    p=>{const f=Math.sin(st.T*9+p.ph)>0;P(p.x,p.y,'#3e2731');P(p.x-1,p.y-(f?1:0),p.c);P(p.x+1,p.y-(f?1:0),p.c)})}
  const amb=n=>{try{window.PawAmbient&&PawAmbient.play(n)}catch(e){}};
  function bake(fn,st){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const prev=g;g=cv.getContext('2d');try{fn(st)}finally{g=prev}return cv}
  function sun(x,y,r,core,halo,a=.6){glow(x,y,r*9,halo,a*.5,'screen');glow(x,y,r*3.5,halo,a,'screen');disc(x,y,r,core);disc(x,y,r*.7,'#fffdf2')}

  /* ======================= SCENES ======================= */
  const SC=[];const add=o=>SC.push(o);

  /* ---------- 🏖️ Golden Hour Beach ---------- */
  add({id:'beach',name:'Golden Hour Beach',emoji:'🏖️',desc:'Warm light, slow waves, a boat on the horizon',
    line:'The tide comes in, the tide goes out. Nothing here is in a hurry.',sounds:{waves:6,gull:2,wind:1},grade:['#ffae5c',.22],vig:.35,
    init(st){st.hz=Math.round(h*.5);st.sh=Math.round(h*.7);st.sx=w*.7;st.sy=st.hz-h*.1;
      st.bg=bake(()=>{fillV(0,st.hz,[[0,'#40598a'],[.45,'#9a9cc0'],[.8,'#f0b98e'],[1,'#ffd9a2']]);sun(st.sx,st.sy,h*.035,'#fff1c4','#ffcf8a',.7);
        const H=profile(5,st.hz,h*.07,2.2,{env:u=>clamp((u-.76)*7,0,1)*(1-clamp((u-.97)*20,0,1)*.2)});ridge(H,{top:'#8f7f9a',bot:'#a58f9e',bottom:st.hz+1,rim:'#ffd2a0',sun:-1});
        const lx=Math.round(w*.88),ly=Math.round(H[lx]);R(lx-1,ly-9,3,9,'#efe6da');R(lx-1,ly-7,3,1,'#c25b4f');R(lx-1,ly-4,3,1,'#c25b4f');R(lx-1,ly-10,3,1,'#5a4a50');st.lh=[lx,ly-10];
        fillV(st.hz,st.sh+6,[[0,'#b9a2a6'],[.3,'#5f7f9c'],[1,'#2f5874']]);
        fillV(st.sh,h,[[0,'#d8b48a'],[.5,'#e8c79c'],[1,'#d7a979']]);
        const r=rng(4);for(let i=0;i<w*h/30;i++){const y=st.sh+5+r()*(h-st.sh);A(.25);P(r()*w,y,r()<.5?'#f6dcb4':'#b98d67')}A(1);
        for(let i=0;i<14;i++){const k=i/14,x=w*.55-k*w*.35+Math.sin(i*1.7)*2,y=st.sh+h*.08+k*h*.2;A(.35);P(x,y,'#a47b5a');P(x+2,y+1,'#a47b5a')}A(1)});
      st.fr=bake(()=>{// umbrella, chairs, palm
        const ux=w*.62,uy=h*.9,ur=h*.075;A(.25);ell(ux+ur*.4,uy+2,ur*1.3,ur*.22,'#7a5640');A(1);R(ux,uy-ur*1.45,1,ur*1.5,'#e8dcc8');
        for(let i=-ur;i<=ur;i++){const top=uy-ur*1.45-ur*.42+Math.abs(i)*Math.abs(i)/ur*.42;R(ux+i,top,1,ur*.34,(Math.floor((i+ur)/(ur/2.5))%2)?'#d1584a':'#f3e7d3')}
        [[-.2,0],[.55,.02]].forEach(([dx,dy])=>{const cx=ux+ur*dx*2,cy=uy+h*dy;for(let i=0;i<7;i++)R(cx+i,cy-i*.55,1,1,'#f0e2c4');R(cx,cy,1,3,'#7a5640');R(cx+6,cy-3,1,6,'#7a5640')});
        const px=w*.1,pb=h*1.02,ph=h*.5;for(let i=0;i<ph;i++){const k=i/ph,x=px+Math.sin(k*2)*ph*.2;R(x,pb-i,Math.max(2,h*.018),1,i%4?'#5a3f34':'#4a3229');P(x+Math.max(2,h*.018)-1,pb-i,'#e39b6a')}
        st.palm=[px+Math.sin(2)*ph*.2,pb-ph]})},
    draw(st,T){g.drawImage(st.bg,0,0);
      [[.12,.12,1,11],[.46,.2,.6,12],[.82,.07,.8,13]].forEach(([x,y,v,sd])=>cloud(((x*w+T*v)%(w+70))-35,h*y,h*.035,{shade:'#a3879e',mid:'#e8b9a2',lit:'#ffe1b8',lx:1},sd));
      const bx=((w*.15+T*.8)%(w+30))-15,by=st.hz-1;poly([[bx,by-7],[bx,by],[bx+5,by]],'#f6ead8');poly([[bx-1,by-5],[bx-1,by],[bx-4,by]],'#e9d6c0');R(bx-4,by,10,1,'#4b3a44');
      glow(st.lh[0],st.lh[1],5,'#ffe6a0',.5+.4*Math.sin(T*1.2),'screen');
      reflect(st.hz,st.sh+2,T,.8,'#2f5a78',[.2,.6]);
      glints(st.hz+1,st.sh,st.sx,2,w*.12,T,120,['#fff4cf','#ffd890','#ffffff'],5,.8);
      const wy=st.sh+h*.02+Math.sin(T*.9)*h*.022,n=vnoise(8);
      g.fillStyle=vgrad(st.sh,wy+2,[rgba('#7fb3c0',.85),rgba('#c9e0d8',.55)]);g.fillRect(0,st.sh,w,Math.max(0,wy-st.sh+2));
      for(let x=0;x<w;x++){const y=Math.round(wy+(n(x*.08+T*.15)-.5)*3);P(x,y,'#fffaf0');if(n(x*.2-T*.2)>.55)P(x,y-1,'#ffffff');A(.4);P(x,y+1,'#b99a7c');A(1)}
      const fy=st.sh+h*.012+Math.sin(T*.9-1.6)*h*.01;A(.5);for(let x=0;x<w;x++)if(n(x*.13+40+T*.1)>.45)P(x,fy+(n(x*.1)-.5)*2,'#ffffff');A(1);
      g.drawImage(st.fr,0,0);const[tx,ty]=st.palm;
      for(let l=0;l<7;l++){const a=-2.8+l*.82+Math.sin(T*.55+l)*.05,L=h*(.17+(l%3)*.02);for(let j=0;j<L;j++){const k=j/L;R(tx+Math.cos(a)*j,ty+Math.sin(a)*j+k*k*L*.45,1,2,j%3?'#3c5a3a':'#577a45');if(j%2)P(tx+Math.cos(a)*j,ty+Math.sin(a)*j+k*k*L*.45-1,'#d69a5a')}}
      birds(st,T,'#5a4a5c',2,.08,.25)}});

  /* ---------- ⛰️ Cliffside at Dusk ---------- */
  add({id:'cliff',name:'Cliffside at Dusk',emoji:'⛰️',desc:'Someone sits at the edge, watching the sun go down',
    line:'Some views are not for photographs. Only for sitting with.',sounds:{wind:5,wavesFar:3,gull:1},grade:['#ff8a6a',.2],vig:.45,
    init(st){st.hz=Math.round(h*.56);st.top=Math.round(h*.64);st.edge=Math.round(w*.4);st.sx=w*.68;
      st.bg=bake(()=>{fillV(0,st.hz,[[0,'#1d1b3c'],[.35,'#4b3768'],[.65,'#b45e7c'],[.85,'#f08a5d'],[1,'#ffc57c']]);
        sun(st.sx,st.hz-h*.01,h*.05,'#ffe3a0','#ff9f63',.75);
        ridge(profile(21,st.hz,h*.05,3,{env:u=>clamp((u-.8)*6,0,1)}),{top:'#6a4a72',bot:'#7a5476',bottom:st.hz+1,rim:'#ffb184',sun:-1});
        ridge(profile(23,st.hz,h*.025,4,{env:u=>clamp((.25-Math.abs(u-.3))*6,0,1)}),{top:'#7d5a7e',bottom:st.hz+1,rim:'#ffb88a',sun:1});
        fillV(st.hz,h,[[0,'#d27a6e'],[.2,'#5b3f63'],[1,'#1c1830']])});
      st.fr=bake(()=>{const n=vnoise(4),H=new Float32Array(w+2);for(let x=0;x<w+2;x++){const k=x/st.edge;H[x]=x>st.edge+3?h*2:st.top+(n(x*.06)-.5)*4+(k>.94?(k-.94)*50:0)}
        g.fillStyle=vgrad(st.top,h,['#3b2a40','#181322']);for(let x=0;x<=st.edge+3;x++)g.fillRect(x,Math.round(H[x]),1,h);
        for(let y=st.top;y<h;y++){const x=Math.round(st.edge+2+Math.sin(y*.35)*1.5+(y-st.top)*.12+(n(y*.2)-.5)*3);R(0,y,x,1,null);R(x-2,y,2,1,'#e0805e');A(.5);R(x-4,y,2,1,'#8a4a52');A(1)}
        g.fillStyle=vgrad(st.top,h,['#3b2a40','#181322']);
        const r=rng(6);for(let i=0;i<60;i++){A(.4);R(r()*st.edge,st.top+6+r()*(h-st.top),r()*6+2,1,'#271d31')}A(1);
        for(let x=0;x<=st.edge;x++){const y=Math.round(H[x]);R(x,y,1,2,'#3f5b3e');if(x%2)P(x,y,'#7b8a4c')}
        for(let i=0;i<18;i++){const x=r()*st.edge*.9,y=H[Math.round(x)]-1;P(x,y,['#f2c66d','#e98f8f','#f4e6d0'][i%3])}
        st.H=H});
      initStars(st,40,h*.25,7)},
    draw(st,T){g.drawImage(st.bg,0,0);drawStars(st,T,.5);
      [[.2,.14,.5,h*.012,w*.22],[.55,.26,.35,h*.01,w*.3],[.9,.2,.4,h*.008,w*.18]].forEach(([x,y,v,th,len],i)=>{const cx=((x*w+T*v)%(w+len*2))-len;streak(cx,h*y,len,th*1.4,'#8c4f78',.5);streak(cx,h*y-th*.4,len*.9,th*.7,'#ffb08a',.45)});
      reflect(st.hz,h,T,.7,'#2a2142',[.15,.7]);
      glints(st.hz+1,h,st.sx,2,w*.14,T,150,['#ffe0a0','#ffb070','#ffd0a0'],3,.7);
      g.drawImage(st.fr,0,0);
      const n=vnoise(2);for(let x=0;x<st.edge;x+=1){const y=Math.round(st.H[x]);const hh=1+((x*7)%3),sw=Math.round((n(x*.1+T*.35)-.5)*3);if(hh>1){P(x+sw,y-hh,(x%3)?'#57703f':'#a59a55');P(x+Math.round(sw/2),y-1,'#4a6340')}}
      const x=st.edge-7,y=Math.round(st.H[st.edge-7])-8,hb=Math.sin(T*.8)>0;
      sprite(`
.aa..
aaaa${hb?'a':'.'}
.aa.${hb?'.':'a'}
.bb..
bbbb.
bbbbc
.bbcc
....c
....c`,x,y,{a:'#1d1420',b:'#2a1e2e',c:'#1d1420'});P(x+1,y+3,'#d77a5e');P(x+3,y+4,'#d77a5e');
      birds(st,T,'#2a1a3a',2,.12,.32)}});

  /* ---------- 🌲 Morning Forest ---------- */
  add({id:'forest',name:'Morning Forest',emoji:'🌲',desc:'Light through the pines, a deer at the clearing',
    line:'Light finds its way through, one leaf at a time.',sounds:{birds:6,woodpecker:2,leaves:2,stream:1},grade:['#ffe7b0',.18],vig:.45,
    init(st){st.gy=Math.round(h*.72);
      st.bg=bake(()=>{fillV(0,h,[[0,'#cfe0dc'],[.5,'#eef0dc'],[1,'#f4e9cf']]);glow(w*.78,h*.05,h*.6,'#fff3c8',.6,'screen');
        const lay=[['#b3c7c2','#c4d5ce',.42,.1,.16,7],['#8fa9a2','#a1bab0',.5,.13,.2,8],['#6a8a7f','#7f9d8c',.58,.17,.25,9],['#4a6b5d','#5e8068',.66,.22,.32,10]];
        lay.forEach(([d,l,y,a,b,s],i)=>{pines(h*y,Math.round(w/(5-i*.6)),h*a,h*b,{dark:d,lit:l,sun:1},s);R(0,h*y,w,h,d);softEll(w/2,h*y+2,w*.8,h*.04,'#eef0dc',.55)});
        fillV(st.gy-6,h,[[0,'#4d6b43'],[.5,'#3c5636'],[1,'#2a3f28']]);
        softEll(w*.52,st.gy+h*.06,w*.25,h*.05,'#9bb56a',.6);
        const r=rng(3);for(let i=0;i<w*1.5;i++){const x=r()*w,y=st.gy+r()*(h-st.gy);A(.5);P(x,y,r()<.5?'#6f8f4f':'#2f4a2c')}A(1);
        for(let i=0;i<7;i++){const x=r()*w,y=st.gy+h*.05+r()*h*.2;R(x,y,1,2,'#efe2c6');R(x-1,y-1,3,1,'#c2453b');P(x,y-2,'#c2453b');P(x-1,y-1,'#fff3e0')}
        R(w*.18,st.gy+h*.13,w*.12,h*.02,'#5a3d2c');R(w*.18,st.gy+h*.13,w*.12,1,'#8a6a48');A(.7);R(w*.18,st.gy+h*.13-1,w*.12,1,'#7ea05a');A(1)});
      st.fr=bake(()=>{const r=rng(7);
        [[.03,.07],[.86,.09],[.68,.035]].forEach(([x,k],j)=>{const X=Math.round(w*x),tw=Math.round(w*k);g.fillStyle=vgrad(0,h,['#3d2f2a','#2a201c']);g.fillRect(X,0,tw,h);
          R(X+tw-2,0,2,h,'#a98b62');A(.6);R(X+tw-4,0,2,h,'#6d5442');A(1);for(let y=0;y<h;y+=2+(r()*4|0)){A(.6);R(X+r()*tw,y,1+r()*3,1,'#1d1613')}A(1);
          for(let y=h*.3;y<h;y+=3){if(r()<.3){A(.7);R(X,y,2+r()*3,2,'#59783f')}}A(1)});
        g.fillStyle='#1f3a2a';for(let x=0;x<w;x++){const y=Math.round(h*.06+fbm(vnoise(4),x/w*4,4)*h*.12);g.fillRect(x,0,1,y)}
        for(let i=0;i<14;i++){const fx=r()*w,fy=h-r()*h*.04;for(let l=-3;l<=3;l++){const a=-Math.PI/2+l*.35;for(let j=0;j<h*.09;j++)P(fx+Math.cos(a)*j,fy+Math.sin(a)*j+j*j*.02,j%2?'#3f6a35':'#5d8a45')}}})},
    draw(st,T){g.drawImage(st.bg,0,0);
      rays(w*.92,-h*.1,2.15,.55,7,h*1.4,'#fff1c0',.28,T,5);
      mist(T,h*.6,h*.08,'#f3f1e0',.35,1.2,3,4);
      const dx=w*.55,dy=st.gy+h*.07,up=Math.sin(T*.25)>.3;
      sprite(up?`
.........a.a
.........aaa
..........bb
..........bbc
.bbbbbbbbbb.
dbbbbbbbbbb.
.bbbbbbbbb..
.b.b....b.b.
.b.b....b.b.
.e.e....e.e.`:`
............
............
............
............
.bbbbbbbbb..
dbbbbbbbbbb.
.bbbbbbbbbbb
.b.b....b.bb
.b.b....b..b
.e.e....e..c`,Math.round(dx),Math.round(dy-10),{a:'#6a4a34',b:'#9a6a45',c:'#2a1e18',d:'#f4eadc',e:'#4a3426'});
      A(.3);R(dx,dy,12,1,'#2a3a24');A(1);
      particles(st,'mote',26,()=>({x:w*(.35+Math.random()*.6),y:Math.random()*h*.8,ph:Math.random()*9,v:.15+Math.random()*.3}),p=>{p.x+=Math.sin(st.T*p.v+p.ph)*.05;p.y+=Math.cos(st.T*p.v*.7+p.ph)*.04+.01},
        p=>{const a=.3+.3*Math.sin(st.T*.8+p.ph);A(a);P(p.x,p.y,'#fff4c8');A(1)});
      g.drawImage(st.fr,0,0);drift(st,'leaf',8,['#d9a24a','#b8743a','#9bb55a'],{v:3,big:1});birds(st,T,'#3a3025',1,.15,.3)}});

  /* ---------- 🌌 Under the Milky Way ---------- */
  add({id:'stars',name:'Under the Milky Way',emoji:'🌌',desc:'A campfire, a tent, and the whole galaxy',
    line:'We are made of the same light we are looking at.',sounds:{crickets:6,owl:2,fire:3},grade:['#4a5cff',.12],vig:.55,
    init(st){initStars(st,Math.round(w*h/70),h*.8,11);
      st.bg=bake(()=>{fillV(0,h,[[0,'#04050d'],[.5,'#0b1230'],[.8,'#1d2246'],[1,'#3d3150']]);const r=rng(5);
        const cur=u=>[u*w*1.1-w*.05,h*(.95-u*.95)+Math.sin(u*3.2)*h*.06];
        for(let i=0;i<220;i++){const u=r(),[x,y]=cur(u),o=gauss(r)*h*.09;glow(x+o*.5,y+o,h*(.03+r()*.07),['#5e5a9e','#7e5f9c','#c79a80','#4f6aa8','#a88aa0'][i%5],.09+(Math.abs(u-.55)<.2?.06:0),'lighter')}
        for(let i=0;i<70;i++){const u=r(),[x,y]=cur(u),o=gauss(r)*h*.025;glow(x+o,y+o*.5,h*(.012+r()*.025),'#05060f',.5)}
        for(let i=0;i<w*h/12;i++){const u=r(),[x,y]=cur(u),o=gauss(r)*h*.1;A(.15+r()*.5);P(x+o*.4,y+o,r()<.8?'#e8e6ff':'#ffe2c8')}A(1);
        glow(w*.5,h,h*.5,'#c27a5a',.25,'screen');
        ridge(profile(4,h*.82,h*.08,1.6),{top:'#151a2e',bot:'#10131f',rim:'#3a3f62',sun:1});
        const H2=profile(6,h*.9,h*.06,2.2);ridge(H2,{top:'#0b0d18',bot:'#07080f'});
        const Hr=profile(4,h*.82,h*.08,1.6);st.Hr=Hr;const tx=Math.round(w*.83),ty=Math.round(Hr[tx]);st.tree=[tx,ty-h*.13];R(tx,ty-h*.12,1,h*.12,'#0b0d18');
        for(let i=0;i<20;i++){const a=r()*TAU,d=r()*h*.05;disc(tx+Math.cos(a)*d,ty-h*.13+Math.sin(a)*d*.7,h*.02,'#0e1120')}
        st.H2=H2})},
    draw(st,T){g.drawImage(st.bg,0,0);drawStars(st,T);
      if(!st.ss&&Math.random()<.0007)st.ss={x:w*(.3+Math.random()*.6),y:h*(.05+Math.random()*.25),l:0};
      if(st.ss){const s=st.ss;s.l+=st.dt*.9;for(let i=0;i<18;i++){A(Math.max(0,1-i/18)*Math.sin(Math.min(1,s.l)*Math.PI));P(s.x-s.l*w*.25-i,s.y+s.l*h*.12+i*.5,'#ffffff')}A(1);if(s.l>1)st.ss=null}
      const tx=w*.24,ty=Math.round(st.H2[Math.round(w*.24)]),ts=h*.11,fl=.85+.15*Math.sin(T*3.1)*Math.sin(T*1.7);
      glow(tx,ty-ts*.3,ts*1.4,'#ff9a4a',.25*fl,'screen');
      for(let i=0;i<ts;i++){const k=i/ts;R(tx-k*ts*.85,ty-ts+i,k*ts*1.7+1,1,mix('#b8643a','#ffb060',.5+.5*(1-k)*fl))}R(tx-1,ty-ts*.55,3,ts*.55,'#ffe2a0');
      const fx=w*.45,fy=Math.round(st.H2[Math.round(w*.45)])-1;glow(fx,fy-3,h*.2*fl,'#ff8a3a',.35,'screen');
      R(fx-4,fy,9,1,'#4a2a20');R(fx-3,fy-1,7,1,'#7a4a30');
      for(let i=0;i<5;i++){const hh=2+Math.round((Math.sin(T*4+i*2)+1)*1.6*fl);R(fx-2+i,fy-1-hh,1,hh,i%2?'#ffb347':'#ff7a2a');P(fx-2+i,fy-1-hh,'#ffe08a')}
      particles(st,'spark',6,()=>({x:fx+(Math.random()-.5)*4,y:fy-3,v:3+Math.random()*5,l:0}),p=>{p.y-=p.v*st.dt;p.x+=Math.sin(st.T*2+p.v)*.08;p.l+=st.dt*.6;if(p.l>1)return false},p=>{A(1-p.l);P(p.x,p.y,'#ffc060');A(1)});
      sprite(`
.aa.
.aa.
bbb.
bbbb
bbbbb`,Math.round(fx+6),fy-4,{a:'#1a1220',b:'#241a2a'});P(fx+6,fy-2,'#ff9a4a');P(fx+6,fy-3,'#c06a3a');
      fireflies(st,T,6,h*.78,h*.97)}});

  /* ---------- 🌠 Northern Lights ---------- */
  add({id:'aurora',name:'Northern Lights',emoji:'🌠',desc:'Aurora over a frozen lake, a cabin light on the shore',
    line:'The sky is dancing slowly, and it does not mind if you watch.',sounds:{wind:5,wolf:1,ice:1,owl:1},grade:['#3fffb0',.08],vig:.5,
    init(st){st.lk=Math.round(h*.64);st.N=vnoise(31);initStars(st,Math.round(w*h/90),h*.62,21);
      st.bg=bake(()=>fillV(0,st.lk,[[0,'#02060f'],[.6,'#08182a'],[1,'#123344']]));
      st.mt=bake(()=>{ridge(profile(13,st.lk,h*.3,1.4,{ridged:1,pow:1.6}),{top:'#2c3b55',bot:'#1a2438',bottom:st.lk,shade:.5,shadeCol:'#0a1020',sun:-1,snowLine:st.lk-h*.14,snow:'#b9d6e0',snowShade:'#6f8aa6',rim:'#9ff5d0',seed:4});
        ridge(profile(17,st.lk,h*.14,2.4,{ridged:1}),{top:'#18233a',bot:'#121a2c',bottom:st.lk,shade:.4,sun:-1,snowLine:st.lk-h*.09,snow:'#8fb0c4',snowShade:'#4c6580',rim:'#7fdcbc',seed:6});
        pines(st.lk,Math.round(w/4),h*.03,h*.07,{dark:'#08101c',lit:'#1a3a3a',sun:-1},9)});
      st.fr=bake(()=>{const H=profile(19,h*.9,h*.06,1.5);st.H=H;ridge(H,{top:'#d4e4ee',bot:'#a8bfd4',rim:'#e8fff4',sun:-1});
        const cx=Math.round(w*.72),cy=Math.round(H[cx]),cw=Math.round(h*.09),ch=Math.round(cw*.55);st.cab=[cx,cy,cw,ch];
        R(cx,cy-ch,cw,ch,'#3a2a2a');for(let y=0;y<ch;y+=2)R(cx,cy-ch+y,cw,1,'#4a3430');
        for(let i=0;i<cw*.45;i++)R(cx-2+i,cy-ch-i,cw+4-i*2,1,i<2?'#f2f8ff':'#c8d8e8');R(cx+cw*.7,cy-ch-cw*.42,2,cw*.25,'#2a1e1e');
        R(cx+cw*.2,cy-ch*.7,cw*.25,ch*.4,'#ffc46a');
        pines(H,9,h*.05,h*.12,{dark:'#0c1422',lit:'#2a4a52',snow:'#cfe2ee',sun:-1},12)})},
    draw(st,T){g.drawImage(st.bg,0,0);drawStars(st,T,.9);const N=st.N;
      g.globalCompositeOperation='lighter';
      for(let k=0;k<2;k++)for(let x=0;x<w;x+=2){const u=x/w,base=h*(.3+k*.07)+Math.sin(u*4.5+T*.18+k*2)*h*.06+Math.sin(u*12-T*.12+k)*h*.015;
        const it=clamp(fbm(N,u*5+T*.05+k*9,3)*1.9-.7,0,1)*(k?.55:1);if(it<=.02)continue;const len=h*(.1+.2*fbm(N,u*2.5-T*.03+k*3,2));
        for(let s=0;s<6;s++){const q=s/6;A(it*(1-q)*.4);R(x,base-len*(q+.16),2,len*.17+1,q<.3?'#3dffa0':q<.6?'#2fc8a0':'#8a5cff')}A(it*.4);R(x,base,2,1,'#b8ffd8')}
      A(1);g.globalCompositeOperation='source-over';
      g.drawImage(st.mt,0,0);reflect(st.lk,h,T,.25,'#0a1a2a',[.3,.55]);R(0,st.lk,w,1,'#8fd8c0');
      for(let i=0;i<w/4;i++){const y=st.lk+3+((i*37)%(h-st.lk-3)),x=(i*53)%w;A(.25+.2*Math.sin(T*.4+i));R(x,y,3+(i%5),1,'#9fc8d8')}A(1);
      g.drawImage(st.fr,0,0);const[cx,cy,cw,ch]=st.cab;glow(cx+cw*.32,cy-ch*.5,cw*.9,'#ffb050',.35+.05*Math.sin(T*2),'screen');
      particles(st,'smoke',8,()=>({x:cx+cw*.7+1,y:cy-ch-cw*.42,l:Math.random()}),p=>{p.l+=st.dt*.12;p.y-=st.dt*2.5;p.x+=st.dt*1.2;if(p.l>1)return false},p=>{A(.35*(1-p.l));disc(p.x,p.y,1+p.l*3,'#8aa0b8');A(1)});
      snowfall(st,Math.round(w/14))}});

  /* ---------- 🌾 Wheat Fields at Sunset ---------- */
  add({id:'field',name:'Wheat Fields at Sunset',emoji:'🌾',desc:'A windmill, a lone oak, a train far away',
    line:'The wind writes long letters across the wheat.',sounds:{wind:4,cicada:2,birds:3},grade:['#ffb060',.24],vig:.38,
    init(st){st.hz=Math.round(h*.56);st.sx=w*.2;st.sy=h*.42;
      st.bg=bake(()=>{fillV(0,st.hz,[[0,'#6c88b8'],[.5,'#d9b3a0'],[.85,'#ffcf92'],[1,'#ffe2a8']]);sun(st.sx,st.sy,h*.04,'#fff0c0','#ffc070',.7);
        ridge(profile(3,st.hz-2,h*.06,1.6),{top:'#a493ad',bot:'#b9a4b0',bottom:st.hz+2,rim:'#ffd2a0',sun:-1});
        ridge(profile(5,st.hz,h*.03,3),{top:'#8a8a7a',bot:'#9a906a',bottom:st.hz+3,rim:'#ffd9a0',sun:-1});
        R(0,st.hz+2,w,1,'#6a5e52');for(let x=0;x<w;x+=6)P(x,st.hz+1,'#5a4e48');
        const fx=w*.88,fy=st.hz+1;R(fx,fy-5,7,5,'#b67a5a');poly([[fx-1,fy-5],[fx+3.5,fy-9],[fx+8,fy-5]],'#7a3e3a');P(fx+2,fy-3,'#ffd080');
        fillV(st.hz+3,h,[[0,'#c99a52'],[.35,'#d9a854'],[1,'#a66e30']]);
        const n=vnoise(9);for(let y=st.hz+3;y<h;y++){const k=(y-st.hz)/(h-st.hz);for(let x=0;x<w;x++){const v=n(x*.05/(.3+k)+y*.3);if(v>.7){A(.35);P(x,y,'#f6d58a')}else if(v<.25){A(.3);P(x,y,'#8a5a2a')}}}A(1);
        const ox=w*.6,oy=st.hz+h*.06;A(.35);ell(ox+h*.12,oy+1,h*.12,h*.012,'#6a4a2a');A(1);blobTree(ox,oy,h*.26,{trunk:'#3a2a22',dark:'#3e4a2a',mid:'#56603a',lit:'#c99a58',sun:-1},4)});
      st.mill=[w*.78,st.hz+1,h*.17]},
    draw(st,T){g.drawImage(st.bg,0,0);
      [[.35,.12,.5,21],[.7,.22,.35,22],[.08,.3,.4,23]].forEach(([x,y,v,sd])=>cloud(((x*w+T*v)%(w+70))-35,h*y,h*.03,{shade:'#b08aa0',mid:'#efc2a6',lit:'#ffe6be',lx:-1},sd));
      if(!st.train&&Math.random()<.0008)st.train={x:w+40};
      if(st.train){const t=st.train;t.x-=st.dt*9;const y=st.hz+1;R(t.x,y-3,6,3,'#3a3040');for(let c=1;c<6;c++){R(t.x+c*8,y-3,7,3,'#4a3e4e');for(let j=1;j<6;j+=2)P(t.x+c*8+j,y-2,'#ffd27a')}if(t.x<-60)st.train=null}
      const[mx,my,mh]=st.mill;for(let i=0;i<mh;i++)R(mx-(mh-i)*.1,my-i,(mh-i)*.2+2,1,i%3?'#e8d4b6':'#c9a888');R(mx+(mh*.05),my-mh*.35,2,3,'#5a3a2a');R(mx-2,my-mh-2,5,3,'#8a3e34');
      for(let b=0;b<4;b++){const a=T*.35+b*TAU/4;for(let j=2;j<mh*.7;j++){P(mx+Math.cos(a)*j,my-mh+Math.sin(a)*j,'#4a3430');if(j>mh*.22){A(.85);P(mx+Math.cos(a)*j+Math.cos(a+1.57)*2,my-mh+Math.sin(a)*j+Math.sin(a+1.57)*2,'#f3e2c8');P(mx+Math.cos(a)*j+Math.cos(a+1.57),my-mh+Math.sin(a)*j+Math.sin(a+1.57),'#e6cfae');A(1)}}}
      g.globalCompositeOperation='screen';for(let i=0;i<3;i++){const x=((T*6+i*w*.45)%(w*1.6))-w*.3;g.fillStyle=vgrad(st.hz,h,[rgba('#ffe0a0',0),rgba('#ffe0a0',.18),rgba('#ffe0a0',0)]);g.beginPath();g.ellipse(x,st.hz+(h-st.hz)*.55,w*.18,(h-st.hz)*.5,-.2,0,TAU);g.fill()}g.globalCompositeOperation='source-over';
      for(let y=Math.round(h*.8);y<h+5;y+=2){const k=(y-h*.8)/(h*.2);for(let x=(y*7)%3;x<w;x+=2+(x%2)){const hh=3+k*6,sw=Math.sin(T*.9+x*.04+y*.08)*(1+k*2);
        R(x,y-hh,1,hh,(x+y)%3?'#b47a34':'#d4a050');R(x+sw,y-hh-2,1,2,(x%4)?'#f6d68a':'#ffe8b0')}}
      butterflies(st,3,h*.6,h*.85,['#fff6e0','#f6b0a0']);birds(st,T,'#4a3a4a',2,.1,.3)}});

  /* ---------- 🌷 Spring Meadow ---------- */
  add({id:'flowers',name:'Spring Meadow',emoji:'🌷',desc:'A bench under a blossom tree, wildflowers everywhere',
    line:'Everything blooms in its own time.',sounds:{bees:4,birds:3,wind:1},grade:['#ffd6e8',.14],vig:.3,
    init(st){const r=rng(31),cols=['#e8505a','#ffe066','#ffffff','#f39ab0','#a58ad8','#ff8fb8','#ffb347','#6ab0ff'];st.fl=[];
      for(let i=0;i<w*h/26;i++){const y=h*.66+Math.pow(r(),.7)*h*.36,k=(y-h*.66)/(h*.34);st.fl.push([r()*w,y,cols[(r()*cols.length)|0],k])}st.fl.sort((a,b)=>a[1]-b[1]);
      st.bg=bake(()=>{fillV(0,h*.6,[[0,'#7fb6e0'],[.6,'#cfe6f2'],[1,'#f6eadc']]);
        ridge(profile(2,h*.52,h*.24,1.3,{ridged:1,pow:1.5}),{top:'#8f8fb4',bot:'#a8a8c4',bottom:h*.6,shade:.35,shadeCol:'#4a4a7a',sun:-1,snowLine:h*.4,snow:'#ffffff',snowShade:'#c4c8e4',rim:'#ffffff',seed:2});
        softEll(w/2,h*.55,w*.7,h*.05,'#f6eadc',.7);
        ridge(profile(3,h*.6,h*.04,2),{top:'#9fc27a',bot:'#86b06a',rim:'#dff0a8',sun:-1});
        pines(h*.6,8,h*.03,h*.05,{dark:'#5e8a5a',lit:'#8ab070',sun:-1},4);
        ridge(profile(8,h*.66,h*.03,1.6),{top:'#7fb05a',bot:'#4f8a3e'});
        const n=vnoise(5);for(let y=Math.round(h*.6);y<h;y++)for(let x=0;x<w;x++){const v=n(x*.04+y*.11);if(v>.72){A(.25);P(x,y,'#f39ab0')}else if(v<.2){A(.25);P(x,y,'#ffe066')}}A(1);
        const bx=w*.3,by=h*.72;blobTree(bx,by,h*.32,{trunk:'#5a3a3a',dark:'#d98aa8',mid:'#f2b2c8',lit:'#ffe0ec',branch:1,sun:-1},7);
        A(.3);ell(bx+h*.05,by+2,h*.12,h*.015,'#3e6a3a');A(1);R(bx+h*.06,by-4,h*.1,2,'#8a5a3a');R(bx+h*.06,by-7,h*.1,1,'#6a4030');R(bx+h*.07,by-2,1,3,'#5a3a2a');R(bx+h*.15,by-2,1,3,'#5a3a2a')})},
    draw(st,T){g.drawImage(st.bg,0,0);
      [[.2,.12,.5,31],[.65,.2,.35,32]].forEach(([x,y,v,sd])=>cloud(((x*w+T*v)%(w+70))-35,h*y,h*.035,{shade:'#c4cde6',mid:'#eef2fa',lit:'#ffffff',lx:-1},sd));
      for(const[x,y,c,k]of st.fl){const sw=Math.round(Math.sin(T*.8+x*.06)*k*1.3),sz=k>.6?2:1;if(k>.25)R(x,y-sz-1,1,2+k*2,'#3e7a3a');R(x+sw,y-sz-2-k*2,sz,sz,c);if(k>.8)P(x+sw+1,y-sz-3-k*2,'#fff6c0')}
      drift(st,'pet',10,['#ffe0ec','#f2b2c8'],{v:2.5,wind:.1});butterflies(st,5,h*.5,h*.9,['#ffffff','#ffe066','#9ad0ff','#ff9ac0']);birds(st,T,'#6a6a8a',1,.1,.3)}});

  /* ---------- 🌸 Sakura Stream ---------- */
  add({id:'sakura',name:'Sakura Stream',emoji:'🌸',desc:'A wooden bridge, a stone lantern, falling petals',
    line:'Petals fall without regret. The stream carries them anyway.',sounds:{birds:3,stream:4,chime:1,wind:1},grade:['#ffb0c8',.14],vig:.4,
    init(st){st.path=k=>w*.5+Math.sin(k*3)*w*.16;
      st.bg=bake(()=>{fillV(0,h*.62,[[0,'#f2cfd8'],[.6,'#fae8e4'],[1,'#fdf2ea']]);
        ridge(profile(5,h*.48,h*.12,1.2),{top:'#d4bccb',bot:'#e4d0d8',bottom:h*.62});
        softEll(w/2,h*.5,w*.7,h*.04,'#fdf2ea',.6);
        const r=rng(8);for(let i=0;i<14;i++){const x=r()*w;blobTree(x,h*.6,h*(.14+r()*.05),{trunk:'#7a5a6a',dark:'#e8b0c4',mid:'#f2c6d4',lit:'#fde4ec',sun:-1},i+20)}
        fillV(h*.6,h,[[0,'#a6c47a'],[1,'#5f8a4a']]);
        for(let y=Math.round(h*.6);y<h;y++){const k=(y-h*.6)/(h*.4),cx=st.path(k),wd=2+k*w*.13;g.fillStyle=mix('#a8cfe0','#5a9ec0',k);g.fillRect(Math.round(cx-wd),y,Math.round(wd*2),1);R(cx-wd-1-k*2,y,1+k*2,1,'#b8a48a');R(cx+wd,y,1+k*2,1,'#b8a48a')}
        for(let i=0;i<16;i++){const k=.1+r()*.9,y=h*.6+k*h*.4,x=st.path(k)+(r()<.5?-1:1)*(3+k*w*.13);ell(x,y,1+k*3,1+k*1.6,'#8a8aa0');P(x-k,y-k,'#c8c8d8')}
        const by=h*.78,k=(by-h*.6)/(h*.4),cx=st.path(k),bw=k*w*.13+14;for(let i=-bw;i<=bw;i++){const a=i/bw,y=by-(1-a*a)*h*.06;R(cx+i,y,1,3,'#9a4a3a');if(i%5===0)R(cx+i,y-5,1,5,'#7a3a2e')}
        for(let i=-bw;i<=bw;i++){const a=i/bw;P(cx+i,by-(1-a*a)*h*.06-5,'#b85a46')}
        const lx=w*.22,ly=h*.86;R(lx-3,ly-2,7,2,'#7a7a8a');R(lx-1,ly-8,3,6,'#8a8a9a');R(lx-3,ly-11,7,3,'#9a9aaa');R(lx-4,ly-13,9,2,'#7a7a8a');st.lan=[lx,ly-9]});
      st.fr=bake(()=>{[[-.02,.02,1],[1.02,.0,-1]].forEach(([x,y,s],i)=>{const X=w*x,r=rng(40+i);for(let j=0;j<w*.25;j++){R(X+s*j,h*y+j*.35+Math.sin(j*.1)*2,1,3-j/(w*.12),'#4a2e30')}
        for(let j=0;j<26;j++){const a=r()*w*.28,b=h*y+a*.35+(r()-.5)*h*.12;disc(X+s*a,b,h*(.025+r()*.03),'#e59ab4')}for(let j=0;j<26;j++){const a=r()*w*.28,b=h*y+a*.35+(r()-.5)*h*.1;disc(X+s*a,b-1,h*(.015+r()*.02),'#ffd2e0')}})})},
    draw(st,T){g.drawImage(st.bg,0,0);
      for(let y=Math.round(h*.6);y<h;y++){const k=(y-h*.6)/(h*.4),cx=st.path(k),wd=2+k*w*.13;for(let i=0;i<2;i++){const x=cx-wd+((y*37+i*53+T*(3+k*6))%(wd*2));if(Math.sin(y*2+i+T*1.2)>.4){A(.7);R(x,y,1+k*3,1,'#e8f6ff');A(1)}}}
      particles(st,'float',10,()=>({k:Math.random()*.2,o:(Math.random()-.5),s:.008+Math.random()*.01}),p=>{p.k+=p.s*st.dt*4;if(p.k>1)return false},p=>{const y=h*.6+p.k*h*.4;P(st.path(p.k)+p.o*(2+p.k*w*.12)+Math.sin(st.T+p.o*9),y,'#ffd2e0')});
      const[lx,ly]=st.lan;glow(lx,ly,8,'#ffd08a',.45+.08*Math.sin(T*1.5),'screen');P(lx,ly,'#ffe6a0');
      g.drawImage(st.fr,0,0);drift(st,'petal',Math.round(w/10),['#ffd6e4','#f6b0c8','#ffffff'],{v:2.6,wind:.15,big:1});birds(st,T,'#8a5a7a',1,.1,.25)}});

  /* ---------- 🌧️ Rainy Lake ---------- */
  add({id:'rain',name:'Rainy Lake',emoji:'🌧️',desc:'Soft rain, a lantern on the dock, distant thunder',
    line:'Let the rain do the thinking for a while.',sounds:{rain:5,frog:3,drip:2,thunder:1},grade:['#5a7aa8',.18],vig:.5,
    init(st){st.lk=Math.round(h*.58);st.flash=0;st.next=14+Math.random()*20;
      st.bg=bake(()=>{fillV(0,st.lk,[[0,'#3a4356'],[.6,'#6a7484'],[1,'#8c94a0']]);
        ridge(profile(3,st.lk-2,h*.12,1.4),{top:'#5d6878',bot:'#6e7886',bottom:st.lk});softEll(w/2,st.lk-h*.05,w*.8,h*.05,'#8c94a0',.6);
        ridge(profile(7,st.lk,h*.07,2.2),{top:'#46525e',bot:'#505c68',bottom:st.lk});
        pines(st.lk+1,Math.round(w/4),h*.06,h*.14,{dark:'#25333a',lit:'#34444a',sun:1},12);softEll(w/2,st.lk-2,w*.8,h*.03,'#8c94a0',.5)});
      st.fr=bake(()=>{const dx=w*.62,dy=h*.8;R(dx,dy,w*.4,2,'#3a2e2a');R(dx,dy,w*.4,1,'#5a4a40');for(let i=0;i<6;i++)R(dx+i*w*.07,dy,1,h*.12,'#2a201e');
        const hx=w*.84,hw=h*.12;R(hx,dy-hw*.6,hw,hw*.6,'#3e3230');poly([[hx-2,dy-hw*.6],[hx+hw/2,dy-hw],[hx+hw+2,dy-hw*.6]],'#2a2224');R(hx+hw*.2,dy-hw*.45,hw*.22,hw*.22,'#ffcf7a');
        R(dx+w*.07,dy-7,1,7,'#2a201e');st.lamp=[dx+w*.07,dy-8,hx+hw*.31,dy-hw*.34]})},
    draw(st,T){g.drawImage(st.bg,0,0);
      [[.1,.08,.4,41],[.5,.04,.3,42],[.85,.12,.45,43]].forEach(([x,y,v,sd])=>cloud(((x*w+T*v)%(w+90))-45,h*y,h*.05,{shade:'#2e3646',mid:'#3e4858',lit:'#58627a'},sd));
      st.next-=st.dt;if(st.next<=0){st.flash=1;st.next=24+Math.random()*30;setTimeout(()=>amb('thunder'),900+Math.random()*1800)}
      if(st.flash>0){g.globalCompositeOperation='screen';A(st.flash*.35);R(0,0,w,st.lk,'#c8d0f0');A(1);g.globalCompositeOperation='source-over';st.flash-=st.dt*1.5}
      reflect(st.lk,h,T,.5,'#2a3848',[.25,.6]);
      const[lx,ly,wx,wy]=st.lamp;
      g.globalCompositeOperation='screen';for(let y=st.lk+(h*.22|0);y<h;y+=1){A(.25*(1-(y-st.lk)/(h-st.lk)*.5)*(.6+.4*Math.sin(y*.8+T*2)));R(lx-1+Math.sin(y*.5+T)*1,y,3,1,'#ffb050')}A(1);g.globalCompositeOperation='source-over';
      particles(st,'rip',Math.round(w/6),()=>({x:Math.random()*w,y:st.lk+2+Math.random()*(h-st.lk),l:0}),p=>{p.l+=st.dt*1.6;if(p.l>1)return false},p=>{const r=1+p.l*3*((p.y-st.lk)/(h-st.lk)+.4);A(.6*(1-p.l));R(p.x-r,p.y,1,1,'#b8c4d0');R(p.x+r,p.y,1,1,'#b8c4d0');R(p.x-r*.5,p.y-1,r,1,'#8a98a8');A(1)});
      [[.15,.82],[.22,.88],[.4,.74],[.33,.95]].forEach(([x,y],i)=>{const r=Math.max(2,h*.03*(y-.5)*3);ell(w*x,h*y,r,r*.35,'#3e5a3a');P(w*x,h*y,'#2a4028');if(i===2){P(w*x+1,h*y-1,'#f0a0b8');P(w*x,h*y-2,'#ffd0dc')}});
      g.drawImage(st.fr,0,0);glow(lx,ly,10,'#ffb050',.55,'screen');glow(wx,wy,12,'#ffb050',.35,'screen');P(lx,ly,'#ffe0a0');
      particles(st,'rain',Math.round(w*.7),init=>({x:Math.random()*w*1.2,y:init?Math.random()*h:-4,v:110+Math.random()*50}),p=>{p.y+=p.v*st.dt*1.6;p.x-=p.v*st.dt*.35;if(p.y>h)return false},p=>{A(.45);P(p.x,p.y,'#b8c4d4');P(p.x+1,p.y-2,'#9aa8b8');A(1)})}});

  /* ---------- ❄️ Snowy Cabin ---------- */
  add({id:'snow',name:'Snowy Cabin',emoji:'❄️',desc:'Moonlight on snow, a warm window, footprints home',
    line:'Warm light, cold air, quiet heart.',sounds:{wind:5,fire:2,owl:2},grade:['#6a8aff',.12],vig:.5,
    init(st){initStars(st,Math.round(w*h/220),h*.45,41);
      st.bg=bake(()=>{fillV(0,h*.7,[[0,'#070c20'],[.6,'#1a2648'],[1,'#3a4a70']]);sun(w*.8,h*.16,h*.04,'#f6f2e2','#b8c8ff',.45);
        ridge(profile(8,h*.64,h*.34,1.2,{ridged:1,lo:.3,pow:1.2}),{top:'#3a4a70',bot:'#2c3a5c',bottom:h*.7,shade:.5,shadeCol:'#0a1030',sun:1,snowLine:h*.5,snow:'#c8d8f0',snowShade:'#6a7ca8',rim:'#eef4ff',seed:3});
        softEll(w/2,h*.63,w*.8,h*.04,'#5a6a90',.5);
        const H=profile(2,h*.72,h*.05,1.6);ridge(H,{top:'#9aaccc',bot:'#7a8cb0',rim:'#dfe8ff',sun:1});
        pines(H,Math.round(w/7),h*.06,h*.13,{dark:'#14203a',lit:'#2a3e5e',snow:'#c4d4ee',sun:1},14);
        fillV(h*.8,h,[[0,'#b4c4e0'],[1,'#8a9cc4']]);const r=rng(2);for(let i=0;i<w*.6;i++){A(.3);P(r()*w,h*.8+r()*h*.2,'#e8f0ff')}A(1);
        for(let i=0;i<16;i++){const k=i/16;A(.45);P(w*.42+k*w*.3+Math.sin(i)*1.5,h*.88+k*h*.1,'#6a7aa4');A(1)}
        for(let i=0;i<8;i++){const x=w*.05+i*w*.05;R(x,h*.83,1,6,'#3a3040');P(x,h*.83-1,'#e8f0ff')}R(w*.05,h*.85,w*.36,1,'#3a3040')});
      st.cab=[w*.34,h*.86,Math.max(16,h*.14)]},
    draw(st,T){g.drawImage(st.bg,0,0);drawStars(st,T,.8);
      const[cx,cy,cw]=st.cab,ch=cw*.55,fl=.88+.12*Math.sin(T*2.3)*Math.sin(T*1.3);
      A(.6);g.fillStyle=vgrad(cy-2,cy+h*.1,[rgba('#ffb060',.5),rgba('#ffb060',0)]);g.beginPath();g.ellipse(cx+cw*.45,cy+h*.03,cw*1.1,h*.06,0,0,TAU);g.fill();A(1);
      R(cx,cy-ch,cw,ch,'#4a3028');for(let y=0;y<ch;y+=2)R(cx,cy-ch+y,cw,1,'#5e3c30');R(cx+cw-2,cy-ch,2,ch,'#2e1c18');
      for(let i=0;i<cw*.45;i++)R(cx-3+i,cy-ch-i,cw+6-i*2,1,i<2?'#f4f8ff':i<4?'#dce6f8':'#b0c0dc');R(cx+cw*.72,cy-ch-cw*.42,3,cw*.28,'#2a1a18');
      [[.12,.3],[.58,.3]].forEach(([a,b])=>{R(cx+cw*a,cy-ch*.75,cw*.22,ch*.38,mix('#ffb050','#ffe08a',fl-.76));R(cx+cw*a+cw*.1,cy-ch*.75,1,ch*.38,'#4a3028')});
      glow(cx+cw*.45,cy-ch*.55,cw*1.1,'#ffaa50',.3*fl,'screen');R(cx+cw*.4,cy-ch*.62,cw*.15,ch*.62,'#2e1c18');
      particles(st,'smoke',10,()=>({x:cx+cw*.72+1,y:cy-ch-cw*.42,l:Math.random()}),p=>{p.l+=st.dt*.1;p.y-=st.dt*2.4;p.x+=st.dt*1+Math.sin(st.T*.5+p.l*6)*.04;if(p.l>1)return false},p=>{A(.4*(1-p.l));disc(p.x,p.y,1+p.l*3.5,'#7a88a8');A(1)});

      snowfall(st,Math.round(w/5))}});

  /* ---------- 🏞️ Mountain Lake Dawn ---------- */
  add({id:'lake',name:'Mountain Lake at Dawn',emoji:'🏞️',desc:'Mist on still water, a canoe, the first light',
    line:'Morning arrives without making a sound.',sounds:{loon:2,splash:2,birds:3,frog:1},grade:['#ffb890',.2],vig:.42,
    init(st){st.lk=Math.round(h*.58);
      st.bg=bake(()=>{fillV(0,st.lk,[[0,'#2c3a64'],[.4,'#9a7898'],[.75,'#f3b08a'],[1,'#ffe0a6']]);sun(w*.48,st.lk-h*.04,h*.035,'#fff2c8','#ffc080',.7);
        ridge(profile(6,st.lk,h*.4,1.3,{ridged:1,lo:.15,pow:1.2,env:u=>.55+.45*Math.min(1,Math.abs(u-.48)*3.2)}),{top:'#6a5478',bot:'#7a6080',bottom:st.lk,shade:.45,shadeCol:'#2a1e3e',sun:-1,snowLine:st.lk-h*.2,snow:'#ffd8c0',snowShade:'#9a84a8',rim:'#ffd2a8',seed:5});
        softEll(w*.48,st.lk-h*.08,w*.6,h*.07,'#f3c8a0',.45);
        ridge(profile(2,st.lk,h*.12,2.2,{env:u=>.2+.8*Math.min(1,Math.abs(u-.48)*3)}),{top:'#3e3048',bot:'#463850',bottom:st.lk,rim:'#e8a088',sun:-1});
        pines(st.lk+1,Math.round(w/4),h*.04,h*.09,{dark:'#221a30',lit:'#3a2e46',sun:-1},16)});
      st.fr=bake(()=>{const dx=w*.66,dy=h*.84;R(dx,dy,w*.36,2,'#4a3028');R(dx,dy,w*.36,1,'#7a5a44');for(let i=0;i<5;i++)R(dx+i*w*.08,dy,1,h*.1,'#2e1e1a');
        pines(h*1.03,5,h*.3,h*.45,{dark:'#140e1c',lit:'#2a2034',sun:-1},3)})},
    draw(st,T){g.drawImage(st.bg,0,0);
      reflect(st.lk,h,T,.25,'#3a3058',[.15,.5]);R(0,st.lk,w,1,'#ffd8b0');
      glints(st.lk+1,h,w*.48,2,w*.08,T,70,['#fff0c8','#ffd0a0'],4,.5);
      mist(T,st.lk+h*.02,h*.05,'#fff0e6',.4,1,5,6);mist(T,st.lk+h*.12,h*.06,'#f6e0e0',.25,.7,8,4);
      if(!st.fish&&Math.random()<.0012)st.fish={x:w*(.1+Math.random()*.8),y:st.lk+6+Math.random()*(h-st.lk-10),l:0};
      if(st.fish){const f=st.fish;f.l+=st.dt*.8;const j=Math.sin(Math.min(1,f.l*1.5)*Math.PI);if(f.l<.67){P(f.x+f.l*6,f.y-j*5,'#e0d0d8');P(f.x+f.l*6+1,f.y-j*5,'#9a8aa0')}
        const r=f.l*7;A(Math.max(0,1-f.l/2.2));R(f.x-r,f.y,r*2+1,1,'#ffe0c0');A(1);if(f.l>2.2)st.fish=null}
      const bx=w*.4+Math.sin(T*.05)*w*.03,by=h*.8+Math.sin(T*.6)*.6;
      for(let i=0;i<3;i++)R(bx-12+i*1.5,by+i,24-i*3,1,i?'#6a3a2a':'#b06a40');A(.3);R(bx-12,by+4,24,1,'#2a2040');A(1);
      sprite(`
.a.
aaa
.b.
bbb
bbb`,Math.round(bx-3),Math.round(by-5),{a:'#2a1e2a',b:'#3a2a3e'});
      g.strokeStyle=rgba('#e8d8e0',.6);g.lineWidth=1;g.beginPath();g.moveTo(bx,by-4);g.lineTo(bx+10,by-11);g.lineTo(bx+13,by+1+Math.sin(T)*.4);g.stroke();
      g.drawImage(st.fr,0,0);birds(st,T,'#3a2e46',2,.1,.3)}});

  /* ---------- 🏜️ Desert Moonrise ---------- */
  add({id:'desert',name:'Desert Moonrise',emoji:'🏜️',desc:'Silver dunes and a caravan under a huge moon',
    line:'Silence has a shape out here. It looks like the dunes.',sounds:{wind:5,coyote:2,crickets:1},grade:['#8a6aff',.12],vig:.55,
    init(st){initStars(st,Math.round(w*h/80),h*.6,51);
      st.bg=bake(()=>{fillV(0,h,[[0,'#05081a'],[.5,'#1a1c3c'],[.75,'#4a3a5c'],[1,'#6a4a5a']]);
        const mx=w*.68,my=h*.36,mr=h*.12;glow(mx,my,mr*5,'#d8c8ff',.25,'screen');disc(mx,my,mr,'#f4ecd8');const r=rng(5);
        for(let i=0;i<9;i++){const a=r()*TAU,d=r()*mr*.7;A(.35);disc(mx+Math.cos(a)*d,my+Math.sin(a)*d,mr*(.08+r()*.15),'#cfc0a8')}A(1);
        g.fillStyle=vgrad(my-mr,my+mr,[rgba('#000000',0),rgba('#4a3a5c',.25)]);disc(mx,my,mr);
        const dune=(seed,base,amp,top,bot,rim)=>{const H=profile(seed,base,amp,1.6,{oct:3,ridged:1,lo:.25,pow:1.3});ridge(H,{top,bot,shade:.45,shadeCol:'#1a1030',sun:1,depth:h*.1,rim});return H};
        dune(3,h*.7,h*.14,'#7a5a78','#5a4262','#d8c4e0');st.Hc=dune(5,h*.8,h*.12,'#a07884','#6a4e66','#f0dce8');st.Hf=dune(9,h*.92,h*.1,'#b88a88','#7a5866','#fff0f0')});
      st.fr=bake(()=>{[[.16,.13],[.86,.1]].forEach(([x,s])=>{const cx=w*x,ch=h*s*1.6,by=h*.95;R(cx,by-ch,3,ch,'#2a3a3a');R(cx-3,by-ch*.6,3,2,'#2a3a3a');R(cx-3,by-ch*.85,2,ch*.27,'#2a3a3a');R(cx+3,by-ch*.45,3,2,'#2a3a3a');R(cx+5,by-ch*.7,2,ch*.27,'#2a3a3a');R(cx+2,by-ch,1,ch,'#8aa0b0')})})},
    draw(st,T){g.drawImage(st.bg,0,0);drawStars(st,T);
      const cx=((T*2.2)%(w+80))-40;for(let i=0;i<4;i++){const x=cx-i*14,y=Math.round(st.Hc[clamp(Math.round(x+5),0,w-1)])-8,s=Math.sin(T*3+i)>0;
        sprite(`
........aa
.......aaa
..aaa..a..
.aaaaaaa..
aaaaaaaa..
.aaaaaa...
.${s?'a..a.a..':'.a.a..a.'}a
.${s?'a..a.a..':'.a.a..a.'}.`,Math.round(x),y,{a:'#1e1428'});if(i===1)sprite(`
.a.
aaa
.a.`,Math.round(x+3),y-3,{a:'#1e1428'})}
      particles(st,'sand',14,()=>({x:Math.random()*w,y:h*(.7+Math.random()*.25),l:0,v:4+Math.random()*4}),p=>{p.x+=p.v*st.dt;p.l+=st.dt*.4;if(p.l>1)return false},p=>{A(.4*Math.sin(p.l*Math.PI));P(p.x,p.y,'#e8d0d8');A(1)});
      g.drawImage(st.fr,0,0)}});

  /* ---------- 💧 Waterfall at Twilight ---------- */
  add({id:'falls',name:'Waterfall at Twilight',emoji:'💧',desc:'Falling water, rising mist, fireflies waking up',
    line:'Listen. The water has been saying the same kind thing for centuries.',sounds:{stream:5,crickets:3,frog:2},grade:['#40c0c0',.12],vig:.5,
    init(st){st.fx=w*.5;st.fw=Math.max(10,w*.09);st.top=Math.round(h*.3);st.bot=Math.round(h*.78);
      st.bg=bake(()=>{fillV(0,h*.6,[[0,'#151a38'],[.45,'#463e6a'],[.8,'#b67a82'],[1,'#e8a088']]);initStars(st,30,h*.25,3);
        ridge(profile(4,h*.42,h*.1,1.6),{top:'#3e3a5c',bot:'#4a4466',bottom:h*.6});
        const fx=st.fx,fw=st.fw,n=vnoise(2);
        for(let x=0;x<w;x++){const d=Math.abs(x-fx)-fw/2;if(d<0)continue;const y=Math.round(st.top-Math.min(d,w*.2)*.35+(n(x*.1)-.5)*6);
          g.fillStyle=vgrad(y,h,[d<w*.1?'#4a5068':'#3a4058','#1a2230']);if(d<3)R(x,y,1,h-y,'#8a7a9a');g.fillRect(x,y,1,h-y);R(x,y,1,2+(x%3===0?1:0),'#3e6a46');if(x<fx&&d<w*.02)R(x,y,1,h*.5,'#3a4a5a')}
        const r=rng(4);for(let i=0;i<80;i++){const x=r()*w;if(Math.abs(x-fx)<fw)continue;A(.5);R(x,st.top+r()*h*.5,1+r()*4,1,r()<.5?'#3e6a46':'#1a2430')}A(1);
        pines(st.top-4,Math.round(w/8),h*.06,h*.12,{dark:'#14202a',lit:'#2a3a3e',sun:-1},22);
        fillV(st.bot,h,[[0,'#2a5a70'],[1,'#122a3a']])});
      st.fr=bake(()=>{const r=rng(6);for(let i=0;i<9;i++){const x=r()*w,y=st.bot+r()*h*.06;if(Math.abs(x-st.fx)<st.fw*1.2)continue;ell(x,y,4+r()*8,2+r()*3,'#1e2830');ell(x-1,y-1,3+r()*5,1+r()*2,'#3a4a50');A(.6);ell(x,y-2,3,1,'#4a7a4a');A(1)}
        for(let i=0;i<10;i++){const fx=r()*w,fy=h-r()*h*.03;for(let l=-3;l<=3;l++){const a=-Math.PI/2+l*.35;for(let j=0;j<h*.07;j++)P(fx+Math.cos(a)*j,fy+Math.sin(a)*j+j*j*.02,j%2?'#1e3a2a':'#2e5a3a')}}})},
    draw(st,T){g.drawImage(st.bg,0,0);drawStars(st,T,.6);const{fx,fw,top,bot}=st;
      g.fillStyle=vgrad(top,bot,['#6aa8c8','#8ac8e0','#b0e0f0']);g.fillRect(Math.round(fx-fw/2),top,Math.round(fw),bot-top);
      for(let x=Math.round(fx-fw/2);x<fx+fw/2;x++)for(let k=0;k<3;k++){const y=top+((x*31+k*97+T*28*(1+(x%3)*.15))%(bot-top));A(.8);R(x,y,1,3+(x%4),k?'#d8f2ff':'#ffffff');A(1)}
      R(fx-fw/2,top,fw,1,'#e8f8ff');
      reflect(bot,h,T,.6,'#123040',[.3,.6]);
      for(let i=0;i<10;i++)softEll(fx+Math.sin(i*2.1+T*.4)*fw*.9,bot-2-((T*2+i*3)%10),fw*.6,h*.03,'#e8f4ff',.22);
      glints(bot+1,h,fx,fw*.4,w*.2,T,60,['#a8e0f0','#e0f8ff'],6,.9);
      g.drawImage(st.fr,0,0);fireflies(st,T,Math.round(w/14),h*.45,h*.96)}});

  /* ======================= DISPATCH ======================= */
  const cache={};let curId=null;
  function build(id){const sc=SC.find(s=>s.id===id);if(!sc)return null;const s={dt:0,t:0,T:0};const prev=g;g=PawPixel.lc;try{sc.init&&sc.init(s)}finally{g=prev}return{sc,s}}
  function post(sc){if(sc.grade){g.globalCompositeOperation=sc.grade[2]||'soft-light';A(sc.grade[1]);g.fillStyle=sc.grade[0];g.fillRect(0,0,w,h);A(1);g.globalCompositeOperation='source-over'}
    const v=sc.vig==null?.4:sc.vig;if(v){const gr=g.createRadialGradient(w/2,h*.45,Math.min(w,h)*.35,w/2,h*.45,Math.max(w,h)*.72);gr.addColorStop(0,'rgba(12,8,24,0)');gr.addColorStop(1,`rgba(12,8,24,${v})`);g.fillStyle=gr;g.fillRect(0,0,w,h)}}
  window.PawScenes={
    list:SC.map(s=>({id:s.id,name:s.name,emoji:s.emoji,desc:s.desc,line:s.line})),
    resize(W,H){w=W;h=H;for(const k in cache)delete cache[k];curId=null},
    get sceneState(){const c=cache[curId];return c&&c.s},
    soundsOf(id){const s=SC.find(x=>x.id===id);return s?s.sounds:null},
    draw(ctx,t,dt,focus){const id=window.PawRoom?PawRoom.G.scene:'beach';if(id!==curId){cache[id]=cache[id]||build(id);curId=id}
      const c=cache[id];if(!c)return;g=ctx;const s=c.s;s.dt=dt*SLOW;s.t=t;s.T=t*SLOW;g.globalAlpha=1;g.globalCompositeOperation='source-over';
      c.sc.draw(s,s.T);if(window.PawWild)PawWild.update(g,s,id,w,h);post(c.sc);if(focus){A(.16);R(0,0,w,h,'#181425');A(1)}}};
})();

````

### assets\style.css
````css
/* PawHouse · PIXEL UI (square borders, hard shadows, no rounding, no blur) */
:root{--ink:#3e2731;--mut:#733e39;--card:#f4e4cc;--card2:#ead4aa;--line:#3e2731;--acc:#e43b44;--acc2:#124e89;--ok:#63c74d;
  --px:3px;--shadow:4px 4px 0 #181425;--pix:"Press Start 2P",monospace}
*{box-sizing:border-box;margin:0;border-radius:0!important}
html,body{height:100%;overflow:hidden;background:#181425;font-family:"Segoe UI","Nunito",system-ui,sans-serif;font-weight:700;color:var(--ink)}
#room{position:fixed;inset:0;width:100vw;height:100vh;display:block;touch-action:none;image-rendering:pixelated;image-rendering:crisp-edges}
button{font:inherit;color:inherit}
.glass{background:var(--card);border:var(--px) solid var(--line);box-shadow:var(--shadow),inset -3px -3px 0 var(--card2),inset 3px 3px 0 #fff8ec}
body.outdoor .room-only{display:none!important}
body:not(.outdoor) .scene-only{display:none!important}

/* top bar */
.top{position:fixed;left:14px;right:14px;top:12px;display:flex;align-items:center;gap:10px;pointer-events:none;z-index:5}
.top>*{pointer-events:auto}
.brand{display:flex;align-items:center;gap:10px;padding:8px 12px}
.brand b{font-family:var(--pix);font-size:12px;letter-spacing:0}.brand b i{font-style:normal;color:var(--acc)}
.brand small{display:block;font-size:11px;color:var(--mut);margin-top:4px}
.tools{display:flex;gap:4px;padding:5px;margin:0 auto;flex-wrap:wrap;justify-content:center}
.tools button{all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;padding:6px 9px;font-size:12.5px;color:var(--ink);white-space:nowrap;border:2px solid transparent}
.tools button span{font-size:16px;line-height:1}
.tools button:hover{background:var(--card2);border-color:var(--line)}
.tools button.on{background:#feae34;border-color:var(--line);box-shadow:inset -2px -2px 0 #d77643}
.tools .sep{width:3px;background:var(--line);margin:4px 2px}
.tools button:focus-visible,.np button:focus-visible,.pet button:focus-visible{outline:3px dashed var(--acc2);outline-offset:2px}
.chip{padding:8px 12px;font-family:var(--pix);font-size:12px;display:flex;align-items:center;gap:8px}

/* pet cards */
.pets{position:fixed;right:14px;top:84px;width:250px;max-height:calc(100vh - 210px);overflow:auto;padding:10px;z-index:4;scrollbar-width:thin}
.pets h3{font-family:var(--pix);font-size:10px;color:var(--mut);margin:2px 4px 10px;display:flex;justify-content:space-between;align-items:center}
.pets h3 button{all:unset;cursor:pointer;font-size:14px}
.pets.min .pet{display:none}
.pet{padding:8px;background:#fff8ec;border:2px solid var(--line);margin-bottom:7px}
.pet .hd{display:flex;align-items:center;gap:8px}
.pet .av{width:30px;height:30px;display:grid;place-items:center;font-size:17px;border:2px solid var(--line)}
.pet b{font-size:14px}.pet .sp{color:var(--mut);font-size:11px}.pet .md{font-size:11.5px;color:var(--mut)}
.pet .bt{margin-left:auto;display:flex;gap:4px}
.pet .bt button{all:unset;cursor:pointer;font-size:14px;width:26px;height:26px;display:grid;place-items:center;background:var(--card2);border:2px solid var(--line)}
.pet .bt button:hover{background:#feae34}
.bars{display:grid;gap:4px;margin-top:7px}
.bar{display:flex;align-items:center;gap:6px;font-size:11px}
.bar span{width:16px;text-align:center}
.bar i{flex:1;height:8px;background:#c28569;border:2px solid var(--line);overflow:hidden;position:relative;
  background-image:repeating-linear-gradient(90deg,transparent 0 calc(10% - 2px),var(--line) calc(10% - 2px) 10%)}
.bar i b{position:absolute;inset:0 auto 0 0;transition:width .3s steps(4)}

/* scene picker */
.scenes{position:fixed;left:50%;top:76px;transform:translateX(-50%) translateY(-8px);width:min(760px,calc(100vw - 24px));max-height:calc(100vh - 190px);padding:12px;z-index:7;
  opacity:0;pointer-events:none;transition:opacity .15s steps(3),transform .15s steps(3);display:flex;flex-direction:column;gap:10px}
.scenes.open{opacity:1;pointer-events:auto;transform:translateX(-50%)}
.ttl{font-family:var(--pix);font-size:11px;flex:1}
.sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;overflow:auto;padding:2px 6px 6px 2px}
.sgrid button{all:unset;cursor:pointer;display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:8px;padding:8px;background:#fff8ec;border:2px solid var(--line);box-shadow:3px 3px 0 #181425}
.sgrid button span{grid-row:1/3;font-size:24px;align-self:center}
.sgrid button b{font-size:13px}.sgrid button small{font-size:11px;color:var(--mut);font-weight:600}
.sgrid button:hover{background:var(--card2);transform:translate(-1px,-1px);box-shadow:4px 4px 0 #181425}
.sgrid button.on{background:#feae34;box-shadow:inset -3px -3px 0 #d77643,3px 3px 0 #181425}
.ambrow{display:flex;align-items:center;gap:10px;font-size:12.5px;flex-wrap:wrap}.ambrow input{flex:1;min-width:120px}

/* music player */
.player{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;width:min(780px,calc(100vw - 28px));padding:10px 14px;display:flex;align-items:center;gap:14px;z-index:6}
.disc{width:46px;height:46px;flex:none;border:3px solid var(--line);background:#3e2731;position:relative;
  background-image:linear-gradient(#5a6988 0 0),linear-gradient(#f4e4cc 0 0);background-size:60% 60%,20% 20%;background-position:center,center;background-repeat:no-repeat;image-rendering:pixelated}
.player.on .disc{animation:spin 2s steps(8) infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.np{flex:1;min-width:0}
.np .tt{display:flex;align-items:baseline;gap:8px;white-space:nowrap;overflow:hidden}
.np .tt b{font-size:14px;overflow:hidden;text-overflow:ellipsis}.np .tt small{color:var(--mut);font-size:12px}
.prog{display:flex;align-items:center;gap:8px;margin-top:6px;font-family:var(--pix);font-size:9px;color:var(--mut)}
.prog input{flex:1}
input[type=range]{-webkit-appearance:none;appearance:none;height:8px;background:#c28569;border:2px solid var(--line);outline:none;cursor:pointer}
input[type=range]:disabled{opacity:.5;cursor:default}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:16px;background:var(--acc);border:2px solid var(--line);border-radius:0}
input[type=range]::-moz-range-thumb{width:10px;height:14px;background:var(--acc);border:2px solid var(--line);border-radius:0}
.ctl{display:flex;align-items:center;gap:4px}
.ctl button{all:unset;cursor:pointer;width:36px;height:36px;display:grid;place-items:center;font-size:16px;border:2px solid transparent}
.ctl button:hover{background:var(--card2);border-color:var(--line)}
.ctl .pp{width:42px;height:42px;background:var(--acc);color:#fff;font-size:18px;border:3px solid var(--line)!important;box-shadow:inset -3px -3px 0 #a22633,inset 3px 3px 0 #f6757a}
.ctl .pp:active{box-shadow:inset 3px 3px 0 #a22633}
.ctl button.on{background:#feae34;border-color:var(--line)}
.vol{display:flex;align-items:center;gap:6px;width:120px}
.vol input{width:80px}

/* music library */
.lib{position:fixed;left:50%;transform:translateX(-50%) translateY(10px);bottom:96px;width:min(640px,calc(100vw - 24px));height:min(68vh,620px);padding:12px;z-index:7;
  opacity:0;pointer-events:none;transition:opacity .15s steps(3),transform .15s steps(3);display:flex;flex-direction:column;gap:8px}
.lib.open{opacity:1;pointer-events:auto;transform:translateX(-50%)}
.lib-top{display:flex;align-items:center;gap:8px}
.tabs{display:flex;gap:4px;background:var(--card2);padding:4px;flex:1;border:2px solid var(--line)}
.tabs button{all:unset;cursor:pointer;flex:1;text-align:center;padding:7px 4px;font-size:12.5px;color:var(--mut);border:2px solid transparent}
.tabs button.on{background:#fff8ec;color:var(--ink);border-color:var(--line);box-shadow:2px 2px 0 #181425}
.x{all:unset;cursor:pointer;width:32px;height:32px;display:grid;place-items:center;border:2px solid var(--line);background:#fff8ec}.x:hover{background:var(--acc);color:#fff}
.sbox{display:flex;align-items:center;gap:8px;background:#fff8ec;border:2px solid var(--line);padding:4px 4px 4px 10px}
.sbox:focus-within{box-shadow:3px 3px 0 var(--acc2)}
.sbox input{flex:1;border:0;outline:0;font:inherit;font-size:14px;background:transparent;color:var(--ink);min-width:0}
.sbox button,.mini{all:unset;cursor:pointer;padding:6px 12px;background:var(--acc);color:#fff;font-size:12px;border:2px solid var(--line);box-shadow:inset -2px -2px 0 #a22633}
.chips{display:flex;gap:6px;flex-wrap:wrap}.chips:empty{display:none}
.chips button{all:unset;cursor:pointer;padding:3px 9px;font-size:12px;background:var(--card2);border:2px solid var(--line)}
.chips button:hover{background:#feae34}
.tracks{flex:1;overflow:auto;scrollbar-width:thin;margin:0 -4px;padding:0 4px}
.sec h4{position:sticky;top:0;z-index:1;background:var(--card);font-family:var(--pix);font-size:9px;line-height:1.6;color:var(--mut);padding:8px 6px 6px;margin:0;display:flex;justify-content:space-between;gap:8px;border-bottom:2px dashed var(--line)}
.sec h4 span{white-space:nowrap}
.tr{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:6px 8px;border:2px solid transparent}
.tr:hover{background:#fff8ec;border-color:var(--card2)}.tr.cur{background:#fee761;border-color:var(--line)}
.tr .art{width:38px;height:38px;flex:none;overflow:hidden;display:grid;place-items:center;background:var(--card2);border:2px solid var(--line);font-size:18px;font-style:normal}
.tr .art img{width:100%;height:100%;object-fit:cover;image-rendering:pixelated}
.tr .meta{min-width:0;flex:1}
.tr .meta b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tr .meta small{display:block;color:var(--mut);font-weight:600;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tr em{font-style:normal;font-size:11px;color:var(--mut);background:var(--card2);padding:2px 7px;border:2px solid var(--line);white-space:nowrap;max-width:140px;overflow:hidden;text-overflow:ellipsis}
.tr em.onl{background:#b8e0ff;color:#124e89}
.tr .d{font-family:var(--pix);font-size:9px;color:var(--mut);width:46px;text-align:right}
.eq{display:flex;gap:2px;align-items:flex-end;height:16px}.eq s{display:block;width:4px;background:var(--acc);animation:eq .8s steps(4) infinite}
.eq s:nth-child(2){animation-delay:-.3s}.eq s:nth-child(3){animation-delay:-.6s}@keyframes eq{0%,100%{height:4px}50%{height:16px}}
.note{color:var(--mut);font-size:13px;font-weight:600;padding:10px 8px}.note.big{text-align:center;padding:40px 10px;line-height:1.8}
.lnk{all:unset;cursor:pointer;color:var(--acc);text-decoration:underline}
.lib .modes{display:flex;gap:6px;flex-wrap:wrap}
.lib .modes button{all:unset;cursor:pointer;padding:4px 9px;font-size:12px;border:2px solid var(--line);background:#fff8ec}
.lib .modes button.on{background:#feae34}
.lib .off{margin-left:auto;background:var(--acc)!important;color:#fff}
.disc.img{background-size:cover!important;background-position:center}
.disc[data-k=lofi]:not(.img){background-color:#262b44;background-image:linear-gradient(#9a7cc0 0 0),linear-gradient(#f4e4cc 0 0)}
.disc[data-k=oldies]:not(.img){background-color:#181425;background-image:linear-gradient(#be4a2f 0 0),linear-gradient(#feae34 0 0)}
.disc[data-k=ru]:not(.img){background-color:#124e89;background-image:linear-gradient(#ffffff 0 0),linear-gradient(#e43b44 0 0)}
.toast{position:fixed;left:50%;top:80px;transform:translateX(-50%);padding:8px 14px;font-size:13px;z-index:8;opacity:0;transition:opacity .2s steps(3);pointer-events:none;max-width:calc(100vw - 30px)}
.toast.show{opacity:1}
.focusbar{display:none}
body.focus .focusbar{display:flex}
.hint{position:fixed;left:14px;bottom:96px;font-size:12px;padding:7px 10px;z-index:3;max-width:290px;line-height:1.5}
@media(max-width:900px){.pets{top:auto;bottom:96px;right:10px;width:220px;max-height:40vh}.brand small{display:none}.tools button em{display:none}.hint{display:none}}
@media(max-width:620px){.lib{bottom:84px;height:72vh}.tr em{display:none}.top{flex-wrap:wrap}.tools{margin:0;width:100%}.vol{display:none}
  .pets{width:calc(100vw - 20px);right:10px;bottom:92px}.pets:not(.min){max-height:34vh}.player{gap:8px;padding:8px 10px}.np .tt small{display:none}
  .scenes{top:120px}.tabs button{font-size:11px}}
@media(prefers-reduced-motion:reduce){.player.on .disc{animation:none}}

/* scene caption: title + short poetic line, fades in and out slowly */
.caption{position:fixed;left:50%;top:22%;transform:translateX(-50%);text-align:center;z-index:2;pointer-events:none;opacity:0;transition:opacity 2.4s ease;max-width:min(640px,90vw);
  color:#fff8ec;text-shadow:2px 2px 0 rgba(24,20,37,.75),0 0 18px rgba(24,20,37,.55)}
.caption.show{opacity:1}
.caption b{display:block;font-family:var(--pix);font-size:13px;letter-spacing:1px;margin-bottom:12px}
.caption i{display:block;font-family:Georgia,"Times New Roman",serif;font-size:19px;font-weight:400;line-height:1.5}
body.focus .caption{display:none}

````

### assets\vpop.js
````js
/* =====================================================================
   PawHouse · 🇻🇳 Nhạc trẻ (lofi / V-pop hiện đại)
   Các bài này có bản quyền → KHÔNG tải file nhạc. Cách nghe hợp pháp:
     1) Mở nhanh trên YouTube / Spotify / Zing MP3 (tab mới)
     2) Dán link YouTube (video hoặc playlist) → phát ngay trong PawHouse
        bằng trình phát nhúng chính thức của YouTube (IFrame Player API)
   ===================================================================== */
(function(){
  const SONGS=[
    ['Dự Báo Thời Tiết Hôm Nay Mưa','GREY D'],['Chàng Trai Bất Tử',''],['Có Hẹn Với Thanh Xuân','MONSTAR'],
    ['Đi Về Nhà','Đen, JustaTee'],['Hai Triệu Năm','Đen, Biên'],['Mang Tiền Về Cho Mẹ','Đen'],
    ['Bước Qua Nhau','Vũ.'],['Lạ Lùng','Vũ.'],['Đông Kiếm Em','Vũ.'],
    ['Chuyện Đôi Ta','Emcee L (Da LAB), Muộii'],['Thức Giấc','Da LAB'],['Nàng Thơ','Hoàng Dũng'],
    ['3107','W/n, Duongg, Nâu'],['Ngày Đầu Tiên','Đức Phúc'],['Waiting For You','MONO'],
    ['Em Của Ngày Hôm Qua','Sơn Tùng M-TP'],['Chúng Ta Của Hiện Tại','Sơn Tùng M-TP'],['Muộn Rồi Mà Sao Còn','Sơn Tùng M-TP'],
    ['Có Chàng Trai Viết Lên Cây','Phan Mạnh Quỳnh'],['Tháng Tư Là Lời Nói Dối Của Em','Hà Anh Tuấn'],['Một Bước Yêu Vạn Dặm Đau','Mr. Siro'],
    ['Bên Trên Tầng Lầu','Tăng Duy Tân'],['See Tình','Hoàng Thùy Linh'],['Thằng Điên','JustaTee, Phương Ly'],
    ['Ngủ Một Mình','HIEUTHUHAI'],['Tình Yêu Màu Nắng','Đoàn Thúy Trang, BigDaddy']];
  const KEY='pawhouse_yt';
  let my=JSON.parse(localStorage.getItem(KEY)||'[]');const save=()=>localStorage.setItem(KEY,JSON.stringify(my));
  const enc=encodeURIComponent,esc=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const links=(q)=>({yt:'https://www.youtube.com/results?search_query='+enc(q),sp:'https://open.spotify.com/search/'+enc(q),zing:'https://zingmp3.vn/tim-kiem/tat-ca?q='+enc(q)});
  function parseYT(u){u=u.trim();let m;
    const list=(m=u.match(/[?&]list=([\w-]+)/))?m[1]:null;
    const id=(m=u.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/))?m[1]:(/^[\w-]{11}$/.test(u)?u:null);
    return id||list?{id,list}:null}

  /* ---------- trình phát YouTube nhúng ---------- */
  let yt=null,ytReady=false,pending=null,cur=-1;
  function loadAPI(){if(window.YT&&YT.Player)return Promise.resolve();return new Promise(res=>{const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();res()};
    if(!document.getElementById('ytapi')){const s=document.createElement('script');s.id='ytapi';s.src='https://www.youtube.com/iframe_api';s.onerror=()=>toast('⚠️ Không tải được YouTube (kiểm tra mạng)');document.head.appendChild(s)}})}
  function toast(t){const e=document.getElementById('toast');if(!e)return;e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2600)}
  async function playItem(i){const it=my[i];if(!it)return;cur=i;
    try{window.PawMusic&&PawMusic.state().playing&&PawMusic.pause()}catch(e){}
    document.getElementById('ytbox').classList.add('show');paint();
    await loadAPI();
    const vars={autoplay:1,playsinline:1,rel:0,modestbranding:1};
    if(it.list&&!it.id){vars.listType='playlist';vars.list=it.list}else if(it.list)vars.list=it.list;
    if(!yt){yt=new YT.Player('ytframe',{host:'https://www.youtube-nocookie.com',width:'100%',height:'100%',videoId:it.id||undefined,playerVars:vars,
        events:{onReady:e=>{ytReady=true;e.target.playVideo()},onStateChange:e=>{if(e.data===YT.PlayerState.ENDED&&!my[cur].list)next();if(e.data===YT.PlayerState.PLAYING){try{PawMusic.state().playing&&PawMusic.pause()}catch(x){}}paint()},
                onError:()=>{toast('⚠️ Video không cho phép nhúng — mở trên YouTube nhé');}}});return}
    if(it.id)yt.loadVideoById({videoId:it.id});else yt.loadPlaylist({listType:'playlist',list:it.list})}
  function next(){if(!my.length)return;playItem((cur+1)%my.length)}
  function stop(){try{yt&&yt.stopVideo()}catch(e){}document.getElementById('ytbox').classList.remove('show');cur=-1;paint()}
  // khi nhạc PawHouse phát thì tạm dừng YouTube
  setTimeout(()=>{try{PawMusic.on(s=>{if(s.playing&&yt&&ytReady&&yt.getPlayerState&&yt.getPlayerState()===1)yt.pauseVideo()})}catch(e){}},500);

  /* ---------- giao diện tab ---------- */
  function html(){
    return`<div class="sec"><h4>📺 Playlist YouTube của bạn<span>${my.length} mục</span></h4>
      <div class="ytadd"><input id="ytin" placeholder="Dán link YouTube (video hoặc playlist)…" autocomplete="off"><input id="ytname" placeholder="Tên (tuỳ chọn)" autocomplete="off"><button id="ytbtn">＋ Thêm</button></div>
      ${my.length?my.map((it,i)=>`<div class="tr yt ${i===cur?'cur':''}" data-y="${i}"><i class="art">${it.id?`<img src="https://i.ytimg.com/vi/${esc(it.id)}/mqdefault.jpg" alt="" loading="lazy">`:'<span>📃</span>'}</i>
        <div class="meta"><b>${esc(it.name||'Video YouTube')}</b><small>${it.list&&!it.id?'Playlist':'YouTube'}</small></div><button class="mini" data-del="${i}" title="Xoá">🗑</button></div>`).join('')
        :'<p class="note">Mẹo: tìm “lofi nhạc trẻ” trên YouTube, copy link playlist rồi dán vào đây là nghe liên tục ngay trong PawHouse 🎧</p>'}</div>
    <div class="sec"><h4>🇻🇳 Nhạc trẻ / lofi gợi ý<span>${SONGS.length} bài</span></h4>
      <p class="note">Các bài này có bản quyền nên PawHouse không lưu nhạc. Bấm để nghe bản lofi trên nền tảng chính thức, hoặc copy link YouTube dán vào playlist ở trên.</p>
      ${SONGS.map(([t,a],i)=>{const q=(t+' '+a+' lofi').trim(),L=links(q);return`<div class="tr vp"><i class="art"><span>🎤</span></i><div class="meta"><b>${esc(t)}</b><small>${esc(a||'—')}</small></div>
        <a class="mini yt" href="${L.yt}" target="_blank" rel="noopener" title="Tìm bản lofi trên YouTube">▶ YouTube</a><a class="mini sp" href="${L.sp}" target="_blank" rel="noopener" title="Spotify">Spotify</a><a class="mini zg" href="${L.zing}" target="_blank" rel="noopener" title="Zing MP3">Zing</a></div>`}).join('')}</div>`}
  function paint(){const host=document.getElementById('tracks');if(!host||host.dataset.tab!=='vpop')return;host.innerHTML=html();bind()}
  function bind(){const $=id=>document.getElementById(id);
    const add=()=>{const r=parseYT($('ytin').value);if(!r){toast('⚠️ Link YouTube chưa đúng');return}my.push({...r,name:$('ytname').value.trim()||(r.list&&!r.id?'Playlist YouTube':'Video YouTube')});save();paint();toast('✅ Đã thêm vào playlist');playItem(my.length-1)};
    $('ytbtn').onclick=add;$('ytin').onkeydown=e=>{if(e.key==='Enter')add()};
    document.querySelectorAll('[data-y]').forEach(el=>el.onclick=e=>{const d=e.target.closest('[data-del]');if(d){my.splice(+d.dataset.del,1);if(cur>=my.length)cur=-1;save();paint();return}playItem(+el.dataset.y)})}
  window.PawVpop={render(host){host.dataset.tab='vpop';host.innerHTML=html();bind()},search(q){q=q.toLowerCase();return SONGS.filter(([t,a])=>(t+' '+a).toLowerCase().includes(q))},links,stop,next};
  // khung video nổi
  const box=document.createElement('div');box.id='ytbox';box.className='glass';
  box.innerHTML='<div class="ytbar"><b>📺 YouTube</b><button id="ytnext" title="Bài tiếp">⏭</button><button id="ytmin" title="Thu nhỏ">▁</button><button id="ytclose" title="Tắt">✕</button></div><div class="ytwrap"><div id="ytframe"></div></div>';
  document.body.appendChild(box);
  document.getElementById('ytclose').onclick=stop;document.getElementById('ytnext').onclick=next;document.getElementById('ytmin').onclick=()=>box.classList.toggle('mini');
})();

````

### assets\wildlife.js
````js
/* =====================================================================
   PawHouse · Wildlife
   Every now and then, an animal that belongs to the current scene wanders in
   and does something of its own: a crab digs into the sand, an owl lands and
   blinks, a fox curls up by the campfire, a heron waits patiently and strikes…
   - One small "story" at a time, with long quiet gaps in between
   - A shuffled bag per scene, so the same story never plays twice in a row
   - Every story also randomizes direction, position and timing
   ===================================================================== */
(function(){
  const TAU=Math.PI*2,clamp=(x,a,b)=>x<a?a:x>b?b:x,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[(Math.random()*a.length)|0],chance=p=>Math.random()<p;
  let g=null,w=1,h=1;

  /* ---------------- sprites (facing right, anchored bottom-centre) ---------------- */
  const F=s=>{const rows=s.trim().split('\n').map(r=>r.trim());const W=Math.max(...rows.map(r=>r.length));return rows.map(r=>r.padEnd(W,'.'))};
  const SP={
    fox:{walk:[F(`
.........a.a
.........aaa
t.......aaaan
tt.aaaaaaab..
.ttaaaaaaab..
...a.a...a.a.`),F(`
.........a.a
.........aaa
t.......aaaan
tt.aaaaaaab..
.ttaaaaaaab..
....a.a.a.a..`)],
      sit:[F(`
.......a.a
.......aaa
.......aaan
......aab.
t....aaab.
tt..aaaab.
.ttaaaaaa.
..aaa.aa..`)],
      look:[F(`
.......a.a
.......aaa
.......naa
......aab.
t....aaab.
tt..aaaab.
.ttaaaaaa.
..aaa.aa..`)],
      lie:[F(`
..........
.....a.a..
tt.aaaaaan
ttaaaaaaa.
.taaaaaab.`)],
      sleep:[F(`
..........
..........
tt.aaaa.a.
ttaaaaaaaa
.taaaaaaab`),F(`
..........
..........
tt.aaaa.a.
ttaaaaaaaa
.taaaaaaab`)],
      pounce:[F(`
..........a.a
t.........aaan
tt.aaaaaaaa..
.ttaaaaaa.a..
..a.a........`)],
      dig:[F(`
t.............
tt.aaaaaaa....
.ttaaaaaaaaa..
...a.a...aaaa.
.........a.aan`),F(`
t.............
tt.aaaaaaa....
.ttaaaaaaaaa..
...a.a...aaa..
.........aaaan`)],
      howl:[F(`
...........n
..........aa
.........aaa
.......a.aa.
t.....aaab..
tt...aaaab..
.ttaaaaaaa..
...aa..aa...`)],
      groom:[F(`
..........
.......a.a
......aaaa
......naa.
t....aaab.
tt..aaaab.
.ttaaaaaa.
..aaa.aa..`)]},
    rabbit:{sit:[F(`
...aa.
...aa.
...aaa
..aaana
.aaaaa.
baaaaa.
.aa.aa.`)],hop:[F(`
.......aa
......aa.
.....aaan
baaaaaaa.
.aaaa....
a.....aa.`)],nibble:[F(`
.......
....aa.
baaaaaa
.aaaaan
.aa.aa.`),F(`
.......
.....aa
baaaaaa
.aaaaan
.aa.aa.`)],alert:[F(`
...a.a
...a.a
...aaa
...aan
...aa.
..aaa.
.baaa.
..aa..`)]},
    deer:{walk:[F(`
............a.
...........aaa
...........aan
..........aa..
.aaaaaaaaaaa..
baaaaaaaaaa...
.aaaaaaaaa....
.a.a....a.a...
.a.a....a.a...`),F(`
............a.
...........aaa
...........aan
..........aa..
.aaaaaaaaaaa..
baaaaaaaaaa...
.aaaaaaaaa....
..a.a..a.a....
..a.a..a..a...`)],
      graze:[F(`
..............
..............
..............
..............
.aaaaaaaaaa...
baaaaaaaaaaa..
.aaaaaaaaa.aa.
.a.a....a.a.aa
.a.a....a.a..n`),F(`
..............
..............
..............
..............
.aaaaaaaaaa...
baaaaaaaaaaa..
.aaaaaaaaa.aa.
.a.a....a.a.aa
.a.a....a.a.n.`)],
      leap:[F(`
.............a.
............aaa
............aan
.aaaaaaaaaaaa..
baaaaaaaaaa....
aa..........aa.
a.............a`)]},
    reindeer:{walk:[F(`
..........c.c.c
...........ccc.
............a..
...........aaa.
...........aan.
..........aa...
.aaaaaaaaaaa...
baaaaaaaaaa....
.aaaaaaaaa.....
.a.a....a.a....
.a.a....a.a....`),F(`
..........c.c.c
...........ccc.
............a..
...........aaa.
...........aan.
..........aa...
.aaaaaaaaaaa...
baaaaaaaaaa....
.aaaaaaaaa.....
..a.a..a.a.....
..a.a..a..a....`)]},
    bird:{stand:[F(`
...aa.
..aaan
aaabb.
.aaab.
..l...`)],peck:[F(`
......
.aaa..
aaabba
.aaabn
..l...`)],sing:[F(`
...aan
..aaa.
aaabb.
.aaab.
..l...`)],puff:[F(`
..aaa.
.aaaan
aaabbb
.aabbb
..l...`)],fly:[F(`
a...a.
.aaaan
..a...`),F(`
......
aaaaan
......`)]},
    gull:{stand:[F(`
....aa.
...aaan
bbaaaa.
.bbaa..
...l...`)],peck:[F(`
.......
..aaa..
bbaaaaa
.bbaaan
...l...`)],fly:[F(`
bb.......bb
.baa...aab.
...aaaaan..
.....aa....`),F(`
....aaa....
...aaaaan..
..ba...ab..
.bb.....bb.`)]},
    raptor:{fly:[F(`
aa.........aa
.aaa.....aaa.
...aaaaaaan..
......aa.....`),F(`
.....aaa.....
....aaaaaan..
...aa....aa..
.aa........aa`)]},
    owl:{perch:[F(`
a....a
aaaaaa
aebbea
aabbaa
aabbaa
.aaaa.
..l.l.`)],blink:[F(`
a....a
aaaaaa
aabbaa
aabbaa
aabbaa
.aaaa.
..l.l.`)],turn:[F(`
a....a
aaaaaa
aaaaaa
aaaaaa
aabbaa
.aaaa.
..l.l.`)],fly:[F(`
aa.......aa
.aaa...aaa.
...aaeaa...
....aaa....`),F(`
....aaa....
...aaeaa...
..aa...aa..
.aa.....aa.`)]},
    bat:{fly:[F(`
a.....a
aa.a.aa
..aaa..`),F(`
.......
.aaaaa.
a.aaa.a`)]},
    duck:{swim:[F(`
.....hh.
....hhhn
.aaaaa..
aaaaaaa.`)],dive:[F(`
.a......
.aaa....
aaaaa...`)],preen:[F(`
........
....hh..
.aaahhn.
aaaaaaa.`)]},
    duckling:{swim:[F(`
..hh
.hhn
aaa.`)]},
    heron:{stand:[F(`
....bb..
....aann
....aa..
....a...
...aa...
.aaaaa..
aaaaaa..
..aaa...
...l....
...l....
...l....
..ll....`)],strike:[F(`
.........
.........
.........
.........
......aa.
.aaaaa.ann
aaaaaa...
..aaa....
...l.....
...l.....
...l.....
..ll.....`)],shake:[F(`
....bb..
....aann
....aa..
....a...
..aaa...
aaaaaaa.
aaaaaaaa
..aaa...
...l....
...l....
...l....
..ll....`)],fly:[F(`
aa..........
.aaa........
...aaaaaaann
.....aa.....
......ll....`),F(`
............
....aaa.....
...aaaaaaann
..aa..aa....
.a.....l....`)]},
    frog:{sit:[F(`
.n..n.
.aaaa.
aaaaaa
abbbba
aa..aa`)],croak:[F(`
.n..n.
.aaaa.
aaaaaa
abwwba
aawwaa`)],jump:[F(`
.n..n..
.aaaaa.
aaaaaaa
a.....a`)]},
    crab:{walk:[F(`
a.....a
.anbna.
bbbbbbb
b.b.b.b`),F(`
a.....a
.anbna.
bbbbbbb
.b.b.b.`)],wave:[F(`
a.....a
a.....a
.anbna.
bbbbbbb
b.b.b.b`),F(`
.......
aa...aa
.anbna.
bbbbbbb
b.b.b.b`)],dig:[F(`
.......
.......
.anbna.
bbbbbbb`)]},
    turtle:{walk:[F(`
...aaa...
.aabbbaah
aabbbbbaa
.a.....a.`),F(`
...aaa...
.aabbbaah
aabbbbbaa
a.......a`)]},
    hedgehog:{walk:[F(`
.aaaa...
aaaaaab.
aaaaabbn
.l..l...`),F(`
.aaaa...
aaaaaab.
aaaaabbn
..l..l..`)],sniff:[F(`
.aaaa...
aaaaaab.
aaaaabb.
.l..l.bn`)],ball:[F(`
.aaaa.
aaaaaa
aaaaaa
.aaaa.`)]},
    squirrel:{sit:[F(`
tt.....
ttt..aa
.tt.aan
.tt.aa.
..taaa.
..aaa..
.aa.a..`)],nibble:[F(`
tt.....
ttt..aa
.tt.aan
.tt.ac.
..taaa.
..aaa..
.aa.a..`),F(`
tt.....
ttt....
.tt..aa
.tt.aan
..taca.
..aaa..
.aa.a..`)],run:[F(`
t.......
tt...aa.
.ttaaaan
..aaaa..
.a...a..`),F(`
t.......
tt...aa.
.ttaaaan
..aaaa..
..a.a...`)],climb:[F(`
..aa
..aan
.aaa.
taaa.
tta..
tt...
t....`),F(`
..aa
..aan
.aaa.
taaa.
tta..
.tt..
..t..`)]},
    otter:{swim:[F(`
.aa.
aaan`)],back:[F(`
n.....
aaaaaa
.bbbb.`)],dive:[F(`
..a.
.aa.`)]},
    beaver:{swim:[F(`
cccccc..
.....aa.
....aaan`)]},
    dolphin:{arc:[F(`
....a...
.aaaaaa.
aaaaaaan
a.......`)]},
    fluke:{up:[F(`
a...a
aa.aa
.aaa.
..a..`)]},
    spout:{up:[F(`
.a.a.
a.a.a
.a.a.
..a..`)]},
    koi:{jump:[F(`
..aa..
baaaab
..aa..`)]},
    roadrunner:{run:[F(`
aaa......
.aaa...aa
..aaaaaan
...aabb..
...l..l..`),F(`
aaa......
.aaa...aa
..aaaaaan
...aabb..
....ll...`)],stand:[F(`
.......aa
aa....aaan
.aaa.aaa.
..aaabb..
....l....`)]},
    sandpiper:{run:[F(`
..aa
aaan
.l..`),F(`
..aa
aaan
..l.`)],peck:[F(`
....
aaa.
.lan`)]}};
  // the cat and other quadrupeds reuse the fox shapes
  SP.cat=SP.fox;

  const PAL={
    fox:{a:'#c8642e',b:'#f0dcc0',t:'#f4ead8',n:'#2a1a18'},foxNight:{a:'#6a3e2e',b:'#8a6a5a',t:'#b0a090',n:'#140c0c'},
    arctic:{a:'#e4ecf6',b:'#ffffff',t:'#ffffff',n:'#2a2a3a'},coyote:{a:'#5a4a52',b:'#7a6a70',t:'#2a2228',n:'#140e14'},
    fennec:{a:'#c8a078',b:'#e8d0b0',t:'#4a3428',n:'#1a1010'},wolf:{a:'#56607a',b:'#8a96b0',t:'#3a4258',n:'#121622'},
    cat:{a:'#6a6a7a',b:'#c8c8d4',t:'#5a5a6a',n:'#1e1e2a'},raccoon:{a:'#5e6068',b:'#b8b8bc',t:'#22242a',n:'#141418'},
    rabbit:{a:'#9a7a5a',b:'#f4f0e8',n:'#1a1410'},hare:{a:'#eef2fa',b:'#ffffff',n:'#2a2a3a'},jackrabbit:{a:'#6e5a62',b:'#b8a8b0',n:'#140e14'},
    rabbitNight:{a:'#4a3e44',b:'#8a8088',n:'#100c10'},
    deer:{a:'#9a6a45',b:'#f4eadc',n:'#2a1e18'},deerNight:{a:'#3a3048',b:'#5a5068',n:'#100c18'},deerDusk:{a:'#6a4a40',b:'#c8a890',n:'#1e1410'},
    goat:{a:'#ece4d8',b:'#ffffff',n:'#4a3a3a'},reindeer:{a:'#5e5048',b:'#e0d8cc',n:'#1a1410',c:'#c8b8a0'},
    sparrow:{a:'#8a6a4a',b:'#e8d8c0',n:'#3a2a20',l:'#6a4a3a'},bluebird:{a:'#4a78d0',b:'#f0a060',n:'#2a2a3a',l:'#4a3a3a'},
    cardinal:{a:'#c8302a',b:'#a82820',n:'#ffb030',l:'#4a3030'},robin:{a:'#6a5a50',b:'#e07040',n:'#f0c040',l:'#4a3a30'},
    gull:{a:'#f6f6f2',b:'#9aa4b0',n:'#f0b030',l:'#e09030'},eagle:{a:'#4a3428',n:'#f0d040'},hawk:{a:'#7a5a40',n:'#e0b040'},
    owl:{a:'#6e5646',b:'#c8b090',e:'#ffd040',l:'#3a2a20'},snowyOwl:{a:'#eef2f8',b:'#ffffff',e:'#ffd040',l:'#8a8a9a'},
    owlNight:{a:'#3e3440',b:'#6a5e66',e:'#ffd040',l:'#1e1820'},bat:{a:'#1a141e'},
    mallard:{a:'#8a7058',h:'#2a6a4a',n:'#e0a030',w:'#ffffff'},hen:{a:'#9a7a5a',h:'#8a6a50',n:'#e09040'},duckling:{a:'#e8c060',h:'#f0d070',n:'#e08030'},
    duckDusk:{a:'#5a4a5a',h:'#3a3a4a',n:'#c08040'},loon:{a:'#1a1e24',h:'#0e1a1a',n:'#2a2a2a',w:'#e8e8e8'},
    heron:{a:'#8a94a4',b:'#3a3e4a',n:'#e0b030',l:'#6a5a40'},heronDusk:{a:'#5a5a72',b:'#2a2a3a',n:'#c09030',l:'#3a3040'},
    frog:{a:'#5a9a3a',b:'#c8d890',n:'#1a2a10',w:'#e8f0c0'},frogDark:{a:'#3a6a3a',b:'#8aa870',n:'#0e1a0e',w:'#d0e0b0'},
    crab:{a:'#e0604a',b:'#c8483a',n:'#1a1010'},turtle:{a:'#5a7a4a',b:'#8a6a3a',h:'#7a9a5a'},
    hedgehog:{a:'#6a5040',b:'#c8a888',n:'#1a1010',l:'#4a3a30'},hedgehogNight:{a:'#3a2e30',b:'#6a5a58',n:'#0e0a0a',l:'#2a2020'},
    squirrel:{a:'#b8643a',t:'#c8784a',n:'#1a1010',c:'#8a5a30'},otter:{a:'#5a3e2e',b:'#a88a6a',n:'#1a1010'},beaver:{a:'#6a4a30',c:'#8a6a40',n:'#1a1010'},
    dolphin:{a:'#6a7a98',n:'#2a3040'},whale:{a:'#3a3048'},spout:{a:'#f4f0f4'},koi:{a:'#f07030',b:'#ffffff'},
    roadrunner:{a:'#5e5058',b:'#a898a0',n:'#1a141a',l:'#3a2e36'},sandpiper:{a:'#a08a70',n:'#2a2018',l:'#6a5040'}};

  /* ---------------- drawing ---------------- */
  function drawMap(map,x,y,pal,flip,alpha){const H=map.length,W=map[0].length,x0=Math.round(x-W/2),y0=Math.round(y-H);
    g.globalAlpha=alpha;for(let j=0;j<H;j++){const row=map[j];for(let i=0;i<W;i++){const ch=row[flip?W-1-i:i];if(ch!=='.'){const c=pal[ch];if(c){g.fillStyle=c;g.fillRect(x0+i,y0+j,1,1)}}}}g.globalAlpha=1}
  function shadow(x,y,W,a){g.globalAlpha=.22*a;g.fillStyle='#000000';g.beginPath();g.ellipse(Math.round(x),Math.round(y),W*.45,1.2,0,0,TAU);g.fill();g.globalAlpha=1}
  function ripple(x,y,W,T,a){g.globalAlpha=.45*a;g.fillStyle='#e8f0ff';const k=1+.5*Math.sin(T*1.5);g.fillRect(Math.round(x-W/2-2*k),Math.round(y),1,1);g.fillRect(Math.round(x+W/2+2*k),Math.round(y),1,1);
    g.globalAlpha=.25*a;g.fillRect(Math.round(x-W/2-1),Math.round(y+1),W+2,1);g.globalAlpha=1}

  /* ---------------- actors & steps ----------------
     step types: {to:[fx,fy],v,a,wob} {do:secs,a,fps} {arc:[fx,fy],hgt,t,a} {face:±1}
                 {snd:name} {fade:secs,a} {show:secs,a} {fx:'notes'|'splash'|'snow'|'zz'}
     coordinates are fractions of the scene size; fy:'G' follows the actor's ground line */
  let A=[],FX=[];
  function ground(ac,x){return ac.G?ac.G[clamp(Math.round(x),0,ac.G.length-1)]:null}
  function spawn(o){const ac=Object.assign({d:1,al:1,t:0,i:0,fr:0,anim:null,z:0},o);ac.x=o.x*w;ac.y=o.y==='G'?ground(ac,o.x*w):o.y*h;if(o.hidden)ac.al=0;ac.wait=o.delay||0;A.push(ac)}
  function stepActor(ac,dt,T){if(ac.wait>0){ac.wait-=dt;return true}const s=ac.steps[ac.i];if(!s)return false;ac.t+=dt;
    const map=SP[ac.s];
    if(s.to){if(ac.t===dt){ac.sx=ac.x;ac.sy=ac.y;ac.tx=s.to[0]*w;ac.ty=s.to[1]==='G'?null:s.to[1]==null?ac.y:s.to[1]*h}
      const dx=ac.tx-ac.x,ty=ac.ty==null?ground(ac,ac.tx):ac.ty,dy=ty-ac.y,dist=Math.hypot(dx,dy),mv=s.v*dt;
      if(Math.abs(dx)>.3)ac.d=dx>0?1:-1;ac.anim=s.a||'walk';ac.fps=s.fps||Math.max(3,s.v*.5);
      if(dist<=mv){ac.x=ac.tx;ac.y=ty;next(ac)}else{ac.x+=dx/dist*mv;ac.y+=dy/dist*mv;if(ac.ty==null&&ac.G)ac.y=ground(ac,ac.x)}
      ac.z=s.wob?Math.sin(T*s.wob+ac.x*.2)*2:0}
    else if(s.do!=null){ac.anim=s.a;ac.fps=s.fps||2;ac.z=0;if(ac.t>=s.do)next(ac)}
    else if(s.arc){if(ac.t===dt){ac.sx=ac.x;ac.sy=ac.y;ac.tx=s.arc[0]*w;ac.ty=s.arc[1]==='G'?ground(ac,s.arc[0]*w):s.arc[1]*h;if(Math.abs(ac.tx-ac.sx)>.3)ac.d=ac.tx>ac.sx?1:-1}
      const k=clamp(ac.t/s.t,0,1);ac.x=ac.sx+(ac.tx-ac.sx)*k;ac.y=ac.sy+(ac.ty-ac.sy)*k;ac.z=Math.sin(k*Math.PI)*s.hgt;ac.anim=s.a;ac.fps=1;if(k>=1){ac.z=0;next(ac)}}
    else if(s.face){ac.d=s.face;next(ac)}
    else if(s.snd){try{window.PawAmbient&&PawAmbient.play(s.snd)}catch(e){}next(ac)}
    else if(s.fade!=null){ac.anim=s.a||ac.anim;ac.al=clamp(1-ac.t/s.fade,0,1);if(ac.t>=s.fade){ac.al=0;next(ac)}}
    else if(s.show!=null){ac.anim=s.a||ac.anim;ac.al=clamp(ac.t/s.show,0,1);if(ac.t>=s.show){ac.al=1;next(ac)}}
    else if(s.fx){emit(s.fx,ac);next(ac)}
    else next(ac);
    if(!map[ac.anim])ac.anim=Object.keys(map)[0];return true}
  function next(ac){ac.i++;ac.t=0}
  function emit(k,ac){const W=SP[ac.s][ac.anim||Object.keys(SP[ac.s])[0]][0][0].length,hx=ac.x+ac.d*W*.35,hy=ac.y-SP[ac.s][ac.anim||Object.keys(SP[ac.s])[0]][0].length;
    if(k==='notes')for(let i=0;i<3;i++)FX.push({k,x:hx,y:hy,vx:ac.d*rnd(1,3),vy:-rnd(3,5),l:0,L:rnd(2,3),delay:i*.5});
    if(k==='zz')for(let i=0;i<3;i++)FX.push({k,x:hx,y:hy,vx:rnd(.5,1.5),vy:-rnd(1.5,2.5),l:0,L:4,delay:i*1.6});
    if(k==='splash'||k==='snow'||k==='sand')for(let i=0;i<9;i++)FX.push({k,x:ac.x+rnd(-2,2),y:ac.y-1,vx:rnd(-6,6),vy:-rnd(6,14),l:0,L:rnd(.6,1),delay:0});
    if(k==='ring')FX.push({k,x:ac.x,y:ac.y,l:0,L:3,delay:0})}
  function drawFX(dt){FX=FX.filter(p=>{if(p.delay>0){p.delay-=dt;return true}p.l+=dt;if(p.l>p.L)return false;const a=1-p.l/p.L;
    if(p.k==='notes'){p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=a;g.fillStyle='#fff6d0';const x=Math.round(p.x),y=Math.round(p.y);g.fillRect(x,y,2,1);g.fillRect(x+1,y-3,1,3);g.fillRect(x+2,y-3,1,1)}
    else if(p.k==='zz'){p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=a*.8;g.fillStyle='#e0e4ff';const x=Math.round(p.x),y=Math.round(p.y);g.fillRect(x,y,3,1);g.fillRect(x+1,y+1,1,1);g.fillRect(x,y+2,3,1)}
    else if(p.k==='ring'){g.globalAlpha=a*.6;g.fillStyle='#e8f0ff';const r=2+p.l*4;g.fillRect(Math.round(p.x-r),Math.round(p.y),1,1);g.fillRect(Math.round(p.x+r),Math.round(p.y),1,1);g.fillRect(Math.round(p.x-r*.6),Math.round(p.y-1),Math.round(r*1.2),1)}
    else{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=30*dt;g.globalAlpha=a;g.fillStyle=p.k==='splash'?'#e0f0ff':p.k==='snow'?'#ffffff':'#e8d0b0';g.fillRect(Math.round(p.x),Math.round(p.y),1,1)}
    g.globalAlpha=1;return true})}

  /* ---------------- helpers for writing stories ---------------- */
  const side=()=>chance(.5)?1:-1;                 // 1 = enters from the left
  const edge=d=>d>0?-.05:1.05, far=d=>d>0?1.06:-.06;
  const P=k=>PAL[k];

  /* ======================= STORIES PER SCENE ======================= */
  const S={
  beach:[
    // a crab scuttles out, waves its claws at the sea, then digs itself into the sand
    st=>{const d=side(),x1=rnd(.3,.55);spawn({s:'crab',p:P('crab'),x:edge(d),y:rnd(.86,.93),shadow:1,steps:[
      {to:[x1,null],v:7},{do:rnd(2,3),a:'wave',fps:3},{to:[x1+d*.06,null],v:5},{do:1.5,a:'walk',fps:0},{fx:'sand'},{fade:2.5,a:'dig'}]})},
    // a gull glides down, lands, pecks around, then lifts off again
    st=>{const d=side(),x1=rnd(.3,.6),y1=rnd(.82,.9);spawn({s:'gull',p:P('gull'),x:edge(d),y:.25,shadow:0,steps:[
      {to:[x1,y1-.04],v:14,a:'fly',fps:3},{to:[x1+d*.02,y1],v:6,a:'fly',fps:5},{do:2,a:'stand'},{do:1.2,a:'peck',fps:3},{to:[x1+d*.06,y1],v:4,a:'stand',fps:0},{do:1.6,a:'peck',fps:3},
      {do:2,a:'stand'},{to:[x1+d*.1,y1-.08],v:8,a:'fly',fps:5},{to:[far(d),.15],v:16,a:'fly',fps:3}]})},
    // a sea turtle crawls slowly from the dunes into the surf
    st=>{const x=rnd(.25,.5);spawn({s:'turtle',p:P('turtle'),x,y:.96,shadow:1,hidden:1,steps:[{show:2},{to:[x+.03,.86],v:1.6,fps:1.5},{do:2,a:'walk',fps:0},{to:[x+.05,.74],v:1.4,fps:1.5},{fx:'splash'},{fade:3}]})},
    // two dolphins arc through the water far out
    st=>{const d=side(),y=st.hz/h+.035;for(let k=0;k<2;k++){let x=(d>0?rnd(.1,.25):rnd(.75,.9))-d*k*.03;const x0=x,steps=[];
      for(let j=0;j<3;j++){steps.push({show:.15,a:'arc'},{arc:[x+d*.06,y],hgt:5,t:2.2,a:'arc'},{fx:'splash'},{fade:.2},{do:rnd(2,4),a:'arc'});x+=d*.12;steps.push({arc:[x,y],hgt:0,t:.05,a:'arc'})}
      spawn({s:'dolphin',p:P('dolphin'),x:x0,y,hidden:1,delay:k*1.2,steps})}},
    // sandpipers chase the waves back and forth
    st=>{const x=rnd(.25,.6),y=st.sh/h+.03;for(let k=0;k<3;k++){const o=k*.025;spawn({s:'sandpiper',p:P('sandpiper'),x:-.05-o,y,delay:k*.4,steps:[
      {to:[x+o,y],v:14,a:'run',fps:8},{do:1,a:'peck',fps:3},{to:[x+o+.03,y+.03],v:12,a:'run',fps:8},{do:1.5,a:'peck',fps:2},{to:[x+o-.02,y-.005],v:12,a:'run',fps:8},{do:1,a:'peck',fps:3},{to:[1.08,y+.01],v:16,a:'run',fps:8}]})}}],

  cliff:[
    // a mountain goat walks along the edge and stands beside the person, looking at the sun
    st=>{const ex=(st.edge-18)/w;spawn({s:'deer',p:P('goat'),x:-.05,y:'G',G:st.H,shadow:1,steps:[{to:[ex*.5,'G'],v:6},{do:2.5,a:'graze',fps:1},{to:[ex,'G'],v:5},{face:1},{do:7,a:'walk',fps:0},{do:2,a:'graze',fps:1},{to:[-.06,'G'],v:6}]})},
    // a rabbit hops over and keeps the person company for a while
    st=>{const ex=(st.edge-14)/w;spawn({s:'rabbit',p:P('rabbitNight'),x:-.04,y:'G',G:st.H,shadow:1,steps:[
      {arc:[ex*.35,'G'],hgt:3,t:.9,a:'hop'},{do:1.5,a:'sit'},{arc:[ex*.6,'G'],hgt:3,t:.9,a:'hop'},{do:1,a:'alert'},{arc:[ex*.85,'G'],hgt:3,t:.9,a:'hop'},{arc:[ex,'G'],hgt:2,t:.7,a:'hop'},
      {face:1},{do:9,a:'sit'},{do:2,a:'nibble',fps:2},{do:3,a:'sit'},{arc:[ex*.7,'G'],hgt:3,t:.9,a:'hop'},{arc:[ex*.35,'G'],hgt:3,t:.9,a:'hop'},{arc:[-.05,'G'],hgt:3,t:.9,a:'hop'}]})},
    // an eagle drifts on the evening wind in slow loops
    st=>{const d=side(),cx=rnd(.4,.7),cy=rnd(.18,.3),steps=[];for(let k=0;k<14;k++){const a=k/14*TAU*1.5;steps.push({to:[cx+Math.cos(a)*.12*d,cy+Math.sin(a)*.05],v:8,a:'fly',fps:k%4===0?3:0})}
      steps.push({to:[far(d),cy-.1],v:10,a:'fly',fps:2});spawn({s:'raptor',p:P('eagle'),x:edge(d),y:cy,steps})},
    // a whale surfaces far out: a spout, then the slow tail fluke
    st=>{const x=rnd(.55,.9),y=st.hz/h+.05;spawn({s:'spout',p:P('spout'),x,y,hidden:1,steps:[{show:.6},{do:1.6,a:'up'},{fade:2}]});
      spawn({s:'fluke',p:P('whale'),x:x+.02,y,hidden:1,delay:4,steps:[{show:1.4},{do:2.5,a:'up'},{fx:'splash'},{fade:1.8}]})}],

  forest:[
    // a squirrel darts to a tree, climbs it and nibbles a nut up high
    st=>{const tx=.695;spawn({s:'squirrel',p:P('squirrel'),x:-.05,y:.88,shadow:1,steps:[{to:[.3,.87],v:16,a:'run',fps:8},{do:1.5,a:'sit'},{to:[tx-.01,.86],v:16,a:'run',fps:8},
      {to:[tx-.004,.55],v:10,a:'climb',fps:6},{do:1,a:'climb',fps:0},{to:[tx-.004,.42],v:10,a:'climb',fps:6},{do:4,a:'nibble',fps:3},{do:2,a:'sit'},{to:[tx-.004,.1],v:12,a:'climb',fps:6},{fade:.5}]})},
    // a fox listens, then pounces into the grass after a mouse
    st=>{const d=side(),x1=rnd(.35,.6);spawn({s:'fox',p:P('fox'),x:edge(d),y:.9,shadow:1,steps:[{to:[x1,.89],v:8},{do:2,a:'sit'},{do:2.5,a:'look'},{do:1.2,a:'sit'},
      {arc:[x1+d*.07,.9],hgt:9,t:1.1,a:'pounce'},{fx:'sand'},{do:3,a:'dig',fps:3},{do:2,a:'sit'},{to:[far(d),.9],v:9}]})},
    // a hedgehog wanders, sniffs, gets startled into a ball, then carries on
    st=>{const d=side();spawn({s:'hedgehog',p:P('hedgehog'),x:edge(d),y:.95,shadow:1,steps:[{to:[d>0?.25:.75,.95],v:3,fps:4},{do:2,a:'sniff',fps:2},{to:[.5,.94],v:3,fps:4},
      {do:5,a:'ball'},{do:1.5,a:'walk',fps:0},{to:[d>0?.7:.3,.95],v:3,fps:4},{do:1.5,a:'sniff',fps:2},{to:[far(d),.95],v:3,fps:4}]})},
    // two rabbits: one keeps watch while the other nibbles clover
    st=>{const d=side(),x1=rnd(.3,.6);[[0,0],[.05,1.2]].forEach(([o,dl],k)=>spawn({s:'rabbit',p:P('rabbit'),x:edge(d),y:.92+k*.02,delay:dl,shadow:1,steps:[
      {arc:[x1-d*o,.92+k*.02],hgt:3,t:1,a:'hop'},{do:k?6:2,a:k?'nibble':'sit',fps:2},{do:k?1:4,a:k?'sit':'alert'},{do:3,a:k?'nibble':'sit',fps:2},
      {arc:[x1-d*o+d*.08,.92+k*.02],hgt:3,t:1,a:'hop'},{arc:[x1-d*o+d*.18,.92+k*.02],hgt:3,t:1,a:'hop'},{arc:[far(d),.92+k*.02],hgt:3,t:1,a:'hop'}]}))},
    // a robin lands on the fallen log and sings
    st=>{const d=side(),lx=(.18+rnd(.02,.1)),ly=st.gy/h+.13-.002;spawn({s:'bird',p:P('robin'),x:edge(d),y:.3,steps:[{to:[lx,ly-.05],v:14,a:'fly',fps:5},{to:[lx,ly],v:5,a:'fly',fps:6},
      {do:1.5,a:'stand'},{fx:'notes'},{do:2.2,a:'sing',fps:3},{do:1,a:'stand'},{do:1.2,a:'peck',fps:3},{fx:'notes'},{do:2,a:'sing',fps:3},{to:[far(d),.2],v:16,a:'fly',fps:5}]})}],

  stars:[
    // a fox comes to the warmth of the campfire, curls up and sleeps
    st=>{const fx=.45,d=side(),x1=fx+(d>0?-.07:.1);spawn({s:'fox',p:P('foxNight'),x:edge(d),y:'G',G:st.H2,shadow:1,steps:[{to:[x1,'G'],v:5},{do:2,a:'sit'},{do:2,a:'look'},
      {face:d>0?1:-1},{do:2,a:'lie'},{fx:'zz'},{do:9,a:'sleep',fps:.3},{fx:'zz'},{do:6,a:'sleep',fps:.3},{do:2,a:'sit'},{to:[far(d),'G'],v:5}]})},
    // an owl glides in, perches on the lone tree, blinks and looks around
    st=>{const[tx,ty]=st.tree,d=side();spawn({s:'owl',p:P('owlNight'),x:edge(d),y:.2,steps:[{to:[tx/w,(ty-4)/h],v:12,a:'fly',fps:3},{to:[tx/w,ty/h],v:4,a:'fly',fps:5},
      {do:2,a:'perch'},{snd:'owl'},{do:.25,a:'blink'},{do:3,a:'perch'},{do:2.5,a:'turn'},{do:.25,a:'blink'},{do:3,a:'perch'},{to:[far(-d),.12],v:12,a:'fly',fps:3}]})},
    // bats flutter across the night sky
    st=>{const d=side();for(let k=0;k<3;k++){const y=rnd(.15,.45);spawn({s:'bat',p:P('bat'),x:edge(d),y,delay:k*rnd(.6,1.4),steps:[{to:[rnd(.3,.6),y+rnd(-.1,.1)],v:18,a:'fly',fps:10,wob:9},{to:[far(d),y+rnd(-.1,.1)],v:18,a:'fly',fps:10,wob:9}]})}},
    // a hedgehog snuffles past the tent
    st=>{const d=side();spawn({s:'hedgehog',p:P('hedgehogNight'),x:edge(d),y:'G',G:st.H2,shadow:1,steps:[{to:[.22,'G'],v:3,fps:4},{do:2.5,a:'sniff',fps:2},{to:[.3,'G'],v:3,fps:4},{do:2,a:'sniff',fps:2},{to:[far(d),'G'],v:3,fps:4}]})},
    // a deer walks along the far ridge, a small silhouette against the galaxy
    st=>{const d=side();spawn({s:'deer',p:P('deerNight'),x:edge(d),y:'G',G:st.Hr,steps:[{to:[.4,'G'],v:4},{do:5,a:'graze',fps:.6},{do:3,a:'walk',fps:0},{to:[far(d),'G'],v:4}]})}],

  aurora:[
    // an arctic fox sits and watches the lights, then dives into the snow after a lemming
    st=>{const d=side(),x1=rnd(.3,.6);spawn({s:'fox',p:P('arctic'),x:edge(d),y:'G',G:st.H,shadow:1,steps:[{to:[x1,'G'],v:6},{do:2,a:'sit'},{do:5,a:'look'},{do:1.5,a:'sit'},
      {arc:[x1+d*.06,'G'],hgt:10,t:1.1,a:'pounce'},{fx:'snow'},{do:3,a:'dig',fps:3},{do:1.5,a:'sit'},{to:[far(d),'G'],v:7}]})},
    // a small herd of reindeer crosses the snow, one pauses to graze
    st=>{const d=side();for(let k=0;k<4;k++){const steps=[{to:[.45+d*(-.08*k),'G'],v:4.5}];if(k===2)steps.push({do:5,a:'walk',fps:0});steps.push({to:[far(d)+d*.04*k,'G'],v:4.5});
      spawn({s:'reindeer',p:P('reindeer'),x:edge(d)-d*.05*k,y:'G',G:st.H,shadow:1,steps})}},
    // a wolf climbs onto the snow drift and howls at the sky
    st=>{const d=side(),x1=rnd(.3,.5);spawn({s:'fox',p:P('wolf'),x:edge(d),y:'G',G:st.H,shadow:1,steps:[{to:[x1,'G'],v:6},{do:2,a:'sit'},{snd:'wolf'},{do:4.5,a:'howl'},{do:3,a:'sit'},{do:2,a:'look'},{to:[far(-d),'G'],v:6}]})},
    // a snowy owl glides low over the frozen lake
    st=>{const d=side(),y=st.lk/h-.05;spawn({s:'owl',p:P('snowyOwl'),x:edge(d),y,steps:[{to:[.5,y+.02],v:10,a:'fly',fps:2},{to:[far(d),y-.08],v:10,a:'fly',fps:2}]})},
    // a white hare hops, freezes upright, and bolts
    st=>{const d=side(),x1=rnd(.35,.6);spawn({s:'rabbit',p:P('hare'),x:edge(d),y:'G',G:st.H,shadow:1,steps:[{arc:[x1-d*.1,'G'],hgt:3,t:1,a:'hop'},{do:2,a:'nibble',fps:2},
      {arc:[x1,'G'],hgt:3,t:1,a:'hop'},{do:4,a:'alert'},{arc:[x1+d*.12,'G'],hgt:5,t:.8,a:'hop'},{arc:[x1+d*.26,'G'],hgt:5,t:.8,a:'hop'},{arc:[far(d),'G'],hgt:5,t:.8,a:'hop'}]})}],

  field:[
    // a rabbit pops up out of the wheat, stands, then disappears again
    st=>{const x=rnd(.25,.7),y=rnd(.7,.76);spawn({s:'rabbit',p:P('rabbit'),x,y,hidden:1,steps:[{show:1.5,a:'sit'},{do:2,a:'sit'},{do:4,a:'alert'},{do:2,a:'nibble',fps:2},{fade:1.5,a:'sit'}]})},
    // a deer bounds across the field in long, slow leaps
    st=>{const d=side(),y=rnd(.64,.68);let x=edge(d);const steps=[];for(let k=0;k<7;k++){x+=d*.17;steps.push({arc:[x,y],hgt:6,t:1.6,a:'leap'})}
      spawn({s:'deer',p:P('deerDusk'),x:edge(d),y,steps})},
    // a hawk hangs in the wind, dives into the wheat, and rises again
    st=>{const d=side(),x=rnd(.3,.7);spawn({s:'raptor',p:P('hawk'),x:edge(d),y:.2,steps:[{to:[x,.28],v:10,a:'fly',fps:2},{do:6,a:'fly',fps:6},{to:[x+d*.03,.7],v:22,a:'fly',fps:0},{fx:'sand'},{do:2,a:'fly',fps:0},
      {to:[x+d*.12,.35],v:10,a:'fly',fps:5},{to:[far(d),.15],v:12,a:'fly',fps:3}]})},
    // a fox follows the edge of the wheat, then lies down in the evening sun
    st=>{const d=side(),x1=rnd(.35,.65),y=st.hz/h+.07;spawn({s:'fox',p:P('fox'),x:edge(d),y,shadow:1,steps:[{to:[x1,y],v:6},{do:2,a:'look'},{do:1.5,a:'sit'},{do:8,a:'lie'},{do:3,a:'groom'},{to:[far(d),y],v:6}]})}],

  flowers:[
    // a bluebird lands on the bench and sings
    st=>{const bx=(w*.3+h*.11)/w,by=(h*.72-7)/h,d=side();spawn({s:'bird',p:P('bluebird'),x:edge(d),y:.3,steps:[{to:[bx,by-.06],v:14,a:'fly',fps:5},{to:[bx,by],v:5,a:'fly',fps:6},
      {do:1.5,a:'stand'},{fx:'notes'},{do:2.5,a:'sing',fps:3},{do:1.5,a:'puff'},{fx:'notes'},{do:2.5,a:'sing',fps:3},{do:1,a:'stand'},{to:[far(-d),.25],v:16,a:'fly',fps:5}]})},
    // a hedgehog potters through the flowers, sniffing each one
    st=>{const d=side();const steps=[];let x=edge(d);for(let k=0;k<4;k++){x+=d*rnd(.15,.25);steps.push({to:[clamp(x,.05,.95),rnd(.9,.96)],v:3,fps:4},{do:rnd(1.5,2.5),a:'sniff',fps:2})}
      steps.push({to:[far(d),.95],v:3,fps:4});spawn({s:'hedgehog',p:P('hedgehog'),x:edge(d),y:.95,shadow:1,steps})},
    // a mother deer and her fawn graze at the edge of the meadow
    st=>{const d=side(),y=.67;[[0,0,1],[.04,1.5,0]].forEach(([o,dl,mom])=>spawn({s:'deer',p:P('deer'),x:edge(d)-d*o,y:y+o*.1,delay:dl,shadow:1,steps:[
      {to:[.55-d*o*2,y+o*.1],v:4},{do:mom?6:3,a:'graze',fps:.6},{do:mom?2:1,a:'walk',fps:0},{do:mom?3:5,a:'graze',fps:.6},{to:[far(d),y+o*.1],v:4}]}))},
    // a rabbit and its baby nibble the clover
    st=>{const d=side(),x1=rnd(.35,.65);[[0,0],[.035,.8]].forEach(([o,dl],k)=>spawn({s:'rabbit',p:P('rabbit'),x:edge(d),y:.9+k*.015,delay:dl,shadow:1,steps:[
      {arc:[x1-d*o,.9+k*.015],hgt:3,t:1,a:'hop'},{do:5,a:'nibble',fps:2},{do:2,a:k?'sit':'alert'},{arc:[x1-d*o+d*.05,.9+k*.015],hgt:2,t:.7,a:'hop'},{do:4,a:'nibble',fps:2},{arc:[far(d),.9+k*.015],hgt:3,t:2,a:'hop'}]}))}],

  sakura:[
    // a heron wades into the stream, waits, strikes, and flies off with its catch
    st=>{const k=.55,x=st.path(k)/w,y=.6+k*.4,d=side();spawn({s:'heron',p:P('heron'),x:edge(d),y:.2,steps:[{to:[x,y-.05],v:12,a:'fly',fps:2},{to:[x,y],v:4,a:'fly',fps:3},
      {do:8,a:'stand'},{do:.5,a:'strike'},{fx:'splash'},{do:1.5,a:'strike'},{do:3,a:'stand'},{do:1,a:'shake'},{to:[far(d),.15],v:12,a:'fly',fps:2}]})},
    // a cat strolls over the bridge, stops at the top and washes its face
    st=>{const k=(.78-.6)/.4,cx=st.path(k)/w,bw=(k*w*.13+14)/w,by=.78,d=side();const pt=a=>[cx+a*bw,by-(1-a*a)*.06-.012];
      const steps=[];for(let i=-10;i<=10;i++){const a=d*i/10;steps.push({to:pt(a),v:5});if(i===0)steps.push({do:2,a:'sit'},{do:4,a:'groom',fps:2},{do:2,a:'look'})}
      steps.push({to:[far(d),.86],v:6});spawn({s:'cat',p:P('cat'),x:edge(d),y:pt(-d)[1]+.08,shadow:1,steps:[{to:[pt(-d)[0],pt(-d)[1]+.04],v:6}].concat(steps)})},
    // a few sparrows hop about the bank, then scatter at once
    st=>{const x=rnd(.15,.3);for(let k=0;k<3;k++){const xx=x+k*.04,y=rnd(.84,.9);spawn({s:'bird',p:P('sparrow'),x:-.05,y:.4,delay:k*.5,steps:[{to:[xx,y],v:14,a:'fly',fps:6},
      {do:rnd(1,2),a:'peck',fps:3},{arc:[xx+.02,y],hgt:2,t:.4,a:'stand'},{do:rnd(1,2),a:'stand'},{do:1.5,a:'peck',fps:3},{arc:[xx-.01,y],hgt:2,t:.4,a:'stand'},{do:3-k*.5,a:'peck',fps:2},{to:[rnd(.3,.6),.1],v:22,a:'fly',fps:7}]})}},
    // koi leap out of the stream
    st=>{for(let j=0;j<3;j++){const k=rnd(.35,.9),x=st.path(k)/w,y=.6+k*.4;spawn({s:'koi',p:P('koi'),x,y,hidden:1,delay:j*rnd(3,5),steps:[{show:.1},{arc:[x+.015,y],hgt:6,t:1,a:'jump'},{fx:'splash'},{fade:.1}]})}}],

  rain:[
    // a frog hops onto a lily pad and sings with the rain
    st=>{const x=.4,y=.735;spawn({s:'frog',p:P('frogDark'),x:x-.04,y:.76,hidden:1,steps:[{show:.3,a:'jump'},{arc:[x,y],hgt:4,t:.8,a:'jump'},{do:2,a:'sit'},{snd:'frog'},{do:1.5,a:'croak',fps:3},
      {do:3,a:'sit'},{snd:'frog'},{do:1.5,a:'croak',fps:3},{do:3,a:'sit'},{arc:[x+.04,.77],hgt:4,t:.8,a:'jump'},{fx:'splash'},{fade:.3}]})},
    // a duck family paddles across the lake in a line
    st=>{const d=side(),y=rnd(.66,.72);spawn({s:'duck',p:P('hen'),x:edge(d),y,water:1,steps:[{to:[.5,y],v:3.5,fps:0},{do:2,a:'preen'},{to:[far(d),y],v:3.5,fps:0}]});
      for(let k=1;k<=3;k++)spawn({s:'duckling',p:P('duckling'),x:edge(d)-d*.025*k,y:y+.004,water:1,steps:[{to:[.5-d*.025*k,y+.004],v:3.5,fps:0},{do:2,a:'swim'},{to:[far(d)-d*.025*k,y+.004],v:3.5,fps:0}]})},
    // a heron flies in to the end of the dock, stands in the rain and shakes off
    st=>{const x=.64,y=.8;spawn({s:'heron',p:P('heronDusk'),x:-.05,y:.2,steps:[{to:[x,y-.06],v:12,a:'fly',fps:2},{to:[x,y],v:4,a:'fly',fps:3},{do:7,a:'stand'},{do:.6,a:'shake'},{do:.4,a:'stand'},{do:.6,a:'shake'},{do:6,a:'stand'},{to:[1.06,.1],v:12,a:'fly',fps:2}]})},
    // an otter swims, rolls onto its back, then dives
    st=>{const d=side(),y=rnd(.68,.78);spawn({s:'otter',p:P('otter'),x:edge(d),y,water:1,steps:[{to:[.45,y],v:5,fps:0},{do:6,a:'back'},{to:[.55,y],v:4,a:'swim',fps:0},{fx:'ring'},{fade:.8,a:'dive'}]})}],

  snow:[
    // a white hare hops through the snow and stops upright to listen
    st=>{const d=side(),y=rnd(.9,.95);let x=edge(d);const steps=[];for(let k=0;k<3;k++){x+=d*.12;steps.push({arc:[x,y],hgt:4,t:1,a:'hop'})}
      steps.push({do:4,a:'alert'},{do:2,a:'nibble',fps:2});for(let k=0;k<5;k++){x+=d*.14;steps.push({arc:[x,y],hgt:4,t:1,a:'hop'})}spawn({s:'rabbit',p:P('hare'),x:edge(d),y,shadow:1,steps})},
    // a deer comes towards the warm window light, sniffs the snow, and leaves
    st=>{const d=side(),y=.86;spawn({s:'deer',p:P('deerNight'),x:edge(d),y,shadow:1,steps:[{to:[.5+d*-.05,y],v:4},{do:5,a:'graze',fps:.6},{do:4,a:'walk',fps:0},{to:[far(-d),y+.04],v:4}]})},
    // a cardinal lands on the fence and puffs up against the cold
    st=>{const i=(Math.random()*8)|0,x=(w*.05+i*w*.05)/w,y=.83-1/h;spawn({s:'bird',p:P('cardinal'),x:-.05,y:.4,steps:[{to:[x,y-.05],v:14,a:'fly',fps:5},{to:[x,y],v:5,a:'fly',fps:6},
      {do:2,a:'stand'},{do:5,a:'puff'},{do:1.5,a:'stand'},{do:4,a:'puff'},{to:[-.06,.3],v:16,a:'fly',fps:5}]})},
    // a fox trots in, listens, and dives head first into the snow
    st=>{const d=side(),x1=rnd(.5,.75),y=.93;spawn({s:'fox',p:P('fox'),x:edge(d),y,shadow:1,steps:[{to:[x1,y],v:7},{do:3,a:'look'},{arc:[x1+d*.05,y],hgt:9,t:1,a:'pounce'},{fx:'snow'},{do:3,a:'dig',fps:3},{do:1.5,a:'sit'},{to:[far(d),y],v:8}]})},
    // a snowy owl drifts past the moon
    st=>{const d=side();spawn({s:'owl',p:P('snowyOwl'),x:edge(d),y:.2,steps:[{to:[.8,.18],v:9,a:'fly',fps:2},{to:[far(d),.28],v:9,a:'fly',fps:2}]})}],

  lake:[
    // a loon calls, dives, and surfaces somewhere else
    st=>{const d=side(),y=rnd(.68,.74),x1=rnd(.3,.45);spawn({s:'duck',p:P('loon'),x:edge(d),y,water:1,steps:[{to:[x1,y],v:3,fps:0},{snd:'loon'},{do:3,a:'swim'},{fx:'ring'},{fade:.8,a:'dive'},{do:4,a:'dive'},
      {to:[x1+d*.18,y+.03],v:20,a:'dive',fps:0},{show:.8,a:'swim'},{do:3,a:'preen'},{to:[far(d),y+.03],v:3,fps:0}]})},
    // a deer steps down to the dock end to drink
    st=>{const y=.845;spawn({s:'deer',p:P('deerDusk'),x:1.05,y,shadow:1,steps:[{to:[.78,y],v:4},{do:2,a:'walk',fps:0},{do:7,a:'graze',fps:.5},{do:3,a:'walk',fps:0},{to:[1.06,y],v:4}]})},
    // a mallard pair glides past, one tips up to feed
    st=>{const d=side(),y=rnd(.7,.76);spawn({s:'duck',p:P('mallard'),x:edge(d),y,water:1,steps:[{to:[.4,y],v:3,fps:0},{do:2,a:'dive'},{do:1,a:'swim'},{to:[far(d),y],v:3,fps:0}]});
      spawn({s:'duck',p:P('hen'),x:edge(d)-d*.04,y:y+.01,water:1,steps:[{to:[.4-d*.04,y+.01],v:3,fps:0},{do:3,a:'preen'},{to:[far(d)-d*.04,y+.01],v:3,fps:0}]})},
    // a beaver tows a branch across the still water
    st=>{const d=side(),y=rnd(.64,.7);spawn({s:'beaver',p:P('beaver'),x:edge(d),y,water:1,steps:[{to:[far(d),y],v:2.6,fps:0}]})},
    // a heron flies low over the mirror-calm lake
    st=>{const d=side(),y=rnd(.62,.68);spawn({s:'heron',p:P('heronDusk'),x:edge(d),y,steps:[{to:[far(d),y-.04],v:11,a:'fly',fps:2}]})}],

  desert:[
    // a fennec fox digs for beetles, ears twitching
    st=>{const d=side(),x1=rnd(.3,.6);spawn({s:'fox',p:P('fennec'),x:edge(d),y:'G',G:st.Hf,shadow:1,steps:[{to:[x1,'G'],v:7},{do:3,a:'look'},{fx:'sand'},{do:4,a:'dig',fps:3},{do:2,a:'sit'},{fx:'sand'},{do:3,a:'dig',fps:3},{to:[far(d),'G'],v:7}]})},
    // a roadrunner sprints, stops dead, looks around, sprints again
    st=>{const d=side(),x1=rnd(.35,.55);spawn({s:'roadrunner',p:P('roadrunner'),x:edge(d),y:'G',G:st.Hf,shadow:1,steps:[{to:[x1,'G'],v:30,a:'run',fps:10},{do:2.5,a:'stand'},{face:-d},{do:1.5,a:'stand'},{face:d},{do:1,a:'stand'},{to:[far(d),'G'],v:34,a:'run',fps:10}]})},
    // a jackrabbit bounds in huge leaps across the dunes
    st=>{const d=side();let x=edge(d);const steps=[];for(let k=0;k<4;k++){x+=d*.13;steps.push({arc:[x,'G'],hgt:7,t:1,a:'hop'})}steps.push({do:3,a:'alert'});
      for(let k=0;k<5;k++){x+=d*.16;steps.push({arc:[x,'G'],hgt:8,t:1,a:'hop'})}spawn({s:'rabbit',p:P('jackrabbit'),x:edge(d),y:'G',G:st.Hf,shadow:1,steps})},
    // a coyote climbs a dune crest and calls to the moon
    st=>{const d=side(),x1=rnd(.3,.5);spawn({s:'fox',p:P('coyote'),x:edge(d),y:'G',G:st.Hc,steps:[{to:[x1,'G'],v:5},{do:1.5,a:'sit'},{snd:'coyote'},{do:4,a:'howl'},{do:3,a:'sit'},{to:[far(d),'G'],v:5}]})},
    // an owl flies down onto the cactus and keeps watch
    st=>{const cx=(w*.16+1)/w,cy=(h*.95-h*.13*1.6)/h,d=side();spawn({s:'owl',p:P('owlNight'),x:edge(d),y:.2,steps:[{to:[cx,cy-.05],v:12,a:'fly',fps:3},{to:[cx,cy],v:4,a:'fly',fps:5},
      {do:3,a:'perch'},{do:.25,a:'blink'},{do:3,a:'turn'},{snd:'owl'},{do:3,a:'perch'},{to:[far(d),.1],v:12,a:'fly',fps:3}]})}],

  falls:[
    // a heron fishes at the edge of the pool
    st=>{const x=rnd(.25,.35),y=st.bot/h+.02,d=side();spawn({s:'heron',p:P('heronDusk'),x:edge(d),y:.15,steps:[{to:[x,y-.06],v:11,a:'fly',fps:2},{to:[x,y],v:4,a:'fly',fps:3},
      {do:9,a:'stand'},{do:.5,a:'strike'},{fx:'splash'},{do:1.2,a:'strike'},{do:4,a:'stand'},{to:[far(d),.12],v:11,a:'fly',fps:2}]})},
    // a raccoon comes down to the water to wash its paws
    st=>{const x=rnd(.62,.72),y=st.bot/h+.025,d=1;spawn({s:'fox',p:P('raccoon'),x:1.05,y,shadow:1,steps:[{to:[x,y],v:5},{face:-1},{do:2,a:'sit'},{fx:'splash'},{do:5,a:'dig',fps:4},{do:2,a:'groom',fps:1},{fx:'splash'},{do:3,a:'dig',fps:4},{to:[1.06,y],v:5}]})},
    // an otter plays in the pool
    st=>{const d=side(),y=rnd(.85,.92);spawn({s:'otter',p:P('otter'),x:edge(d),y,water:1,steps:[{to:[.4,y],v:5,fps:0},{do:5,a:'back'},{fx:'ring'},{fade:.6,a:'dive'},{do:2,a:'dive'},{to:[.62,y+.02],v:20,a:'dive',fps:0},{show:.6,a:'swim'},{do:4,a:'back'},{to:[far(d),y],v:5,a:'swim',fps:0}]})},
    // bats leave the waterfall cave at dusk
    st=>{for(let k=0;k<4;k++){const y=rnd(.2,.45),d=side();spawn({s:'bat',p:P('bat'),x:.5,y:.35,delay:k*rnd(.5,1.2),hidden:1,steps:[{show:.3,a:'fly'},{to:[rnd(.2,.8),y],v:16,a:'fly',fps:10,wob:9},{to:[far(d),y-.1],v:18,a:'fly',fps:10,wob:9}]})}},
    // a deer drinks from the pool
    st=>{const y=st.bot/h+.03;spawn({s:'deer',p:P('deerNight'),x:-.05,y,shadow:1,steps:[{to:[.3,y],v:4},{do:2,a:'walk',fps:0},{do:7,a:'graze',fps:.5},{do:2,a:'walk',fps:0},{to:[-.06,y],v:4}]})}]};


  /* ---------------- scheduler ---------------- */
  const state={};
  function shuffle(n){const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a}
  window.PawWild={
    update(ctx,st,id,W,H){g=ctx;w=W;h=H;const list=S[id];if(!list)return;
      let s=state[id];if(!s||s.w!==W){s=state[id]={w:W,next:rnd(5,9),bag:[],last:-1};A=[];FX=[]}
      if(state._cur!==id){state._cur=id;A=[];FX=[];s.next=Math.min(s.next,rnd(5,9))}
      const dt=st.dt*(window.PawWild.speed||1),T=st.T;
      if(!A.length){s.next-=dt;if(s.next<=0){if(!s.bag.length){s.bag=shuffle(list.length);if(s.bag[s.bag.length-1]===s.last&&s.bag.length>1)[s.bag[0],s.bag[s.bag.length-1]]=[s.bag[s.bag.length-1],s.bag[0]]}
        const k=s.bag.pop();s.last=k;try{list[k](st)}catch(e){console.warn(e);A=[]}s.next=rnd(12,24)}}
      A=A.filter(ac=>stepActor(ac,dt,T));
      A.slice().sort((a,b)=>a.y-b.y).forEach(ac=>{if(ac.wait>0||ac.al<=0)return;const fr=SP[ac.s][ac.anim]||SP[ac.s][Object.keys(SP[ac.s])[0]];
        const f=fr[Math.floor(ac.t*(ac.fps||0))%fr.length]||fr[0],Wd=f[0].length;
        if(ac.shadow&&ac.z<20)shadow(ac.x,ac.y,Wd,ac.al);if(ac.water)ripple(ac.x,ac.y,Wd,T,ac.al);
        drawMap(f,ac.x,ac.y-ac.z,ac.p,ac.d<0,ac.al)});
      drawFX(dt)},
    // for testing: force a specific story in the current scene
    play(id,k){const s=state[id];A=[];FX=[];const list=S[id];if(list&&list[k]){const st=PawScenes.sceneState;if(st)list[k](st)}},
    count:id=>(S[id]||[]).length,active:()=>A.length,actors:()=>A.map(a=>[a.s,Math.round(a.x),Math.round(a.y),a.anim,a.i,a.steps.length])};
})();

````
