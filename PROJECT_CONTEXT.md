# PROJECT CONTEXT
- Path: C:\Users\cookie_cao\Downloads\pawhouse
- Time: 2026-12-07 08:11
- Total files: 8

## 1. FILE LIST
```
.gitignore  (0 KB)
.nojekyll  (0 KB)
index.html  (15.9 KB)
README.md  (4.4 KB)
assets\music.js  (24.7 KB)
assets\room.js  (49 KB)
assets\style.css  (11.7 KB)
assets\vpop.js  (7.7 KB)
```

## 2. SOURCE + CONFIG

### index.html
````html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PawHouse · Nhà Chó Mèo 🐾</title>
<meta name="description" content="Căn phòng ấm áp với chó mèo dễ thương: vuốt ve, ném bóng, đèn laser, cho ăn, và nhạc piano cổ điển để đọc sách, học bài.">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🐾</text></svg>">
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<canvas id="room" aria-label="Căn phòng có các bé chó mèo"></canvas>

<div class="top">
  <div class="brand glass"><span style="font-size:24px">🐾</span><div><b>Paw<i>House</i></b><small>Nhà chó mèo · nhạc piano để học</small></div></div>
  <div class="tools glass" role="toolbar" aria-label="Công cụ">
    <button data-t="hand" class="on" title="Bấm vào bé để vuốt ve"><span>🖐️</span><em>Vuốt ve</em></button>
    <button data-t="ball" title="Bấm xuống sàn để ném bóng cho cún"><span>🎾</span><em>Ném bóng</em></button>
    <button data-t="laser" title="Rê chuột trên sàn, mèo sẽ đuổi theo"><span>🔴</span><em>Laser</em></button>
    <button data-t="yarn" title="Thả cuộn len cho mèo"><span>🧶</span><em>Cuộn len</em></button>
    <i class="sep"></i>
    <button id="feed" title="Đổ đầy bát thức ăn"><span>🐟</span><em>Cho ăn</em></button>
    <button id="light" title="Ánh sáng: tự động theo giờ / ngày / đêm"><span>🕰️</span><em>Tự động</em></button>
    <button id="lamp" title="Bật/tắt đèn cây"><span>💡</span><em>Đèn</em></button>
    <button id="sfx" title="Âm thanh chó mèo"><span>🔈</span><em>Tiếng kêu</em></button>
    <i class="sep"></i>
    <button id="focus" title="Chế độ học: các bé đi ngủ, phòng dịu lại, bật nhạc + hẹn giờ 25 phút"><span>📖</span><em>Chế độ học</em></button>
  </div>
  <div class="chip glass focusbar" id="fbar">⏳ <span id="ftime">25:00</span></div>
</div>

<aside class="pets glass" id="pets" aria-label="Các bé"><h3>Các bé <button id="pmin" title="Thu gọn">➖</button></h3><div id="plist"></div></aside>

<div class="hint" id="hint">🖐️ Bấm vào bé để vuốt ve · 🎾 ném bóng cho cún · 🔴 rê laser cho mèo · 📖 bật chế độ học để nghe piano</div>

<div class="lib glass" id="list" role="dialog" aria-label="Thư viện nhạc">
  <div class="lib-top"><div class="tabs" role="tablist"><button data-tab="piano" class="on">🎹 Piano</button><button data-tab="lofi">🌙 Lofi chill</button><button data-tab="vpop">🇻🇳 Nhạc trẻ</button><button data-tab="search">🔎 Tìm kiếm</button></div><button id="libx" class="x" title="Đóng">✕</button></div>
  <div class="sbox"><span>🔎</span><input id="q" type="search" placeholder="Tìm bài hát, nghệ sĩ… (lofi việt, piano, chill…)" autocomplete="off"><button id="qgo">Tìm</button></div>
  <div class="chips" id="chips"></div>
  <div id="tracks" class="tracks"></div>
  <div class="modes"><button data-m="all">🔁 Lần lượt</button><button data-m="one">🔂 Lặp 1 bài</button><button data-m="shuffle">🔀 Ngẫu nhiên</button><button class="off" id="off">⏹ Tắt nhạc</button></div>
</div>

<div class="player glass" id="player">
  <div class="disc" id="disc" aria-hidden="true"></div>
  <div class="np"><div class="tt"><b id="title">—</b><small id="comp"></small></div>
    <div class="prog"><span id="cur">0:00</span><input type="range" id="seek" min="0" max="1000" value="0" aria-label="Tua"><span id="dur">0:00</span></div></div>
  <div class="ctl"><button id="prev" title="Bài trước">⏮</button><button id="pp" class="pp" title="Phát / tạm dừng (phím cách)">▶</button><button id="next" title="Bài tiếp">⏭</button><button id="lbtn" title="Thư viện nhạc: piano · lofi · tìm kiếm">🎼</button></div>
  <div class="vol"><button id="mute" style="all:unset;cursor:pointer" title="Tắt tiếng">🔊</button><input type="range" id="vol" min="0" max="100" value="60" aria-label="Âm lượng"></div>
</div>

<div class="toast glass" id="toast"></div>

<script src="assets/music.js"></script>
<script src="assets/room.js"></script>
<script src="assets/vpop.js"></script>
<script>
(function(){
  const $=id=>document.getElementById(id),M=PawMusic,R=PawRoom;
  const toast=(t)=>{const e=$('toast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2200)};
  const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

  /* ---- công cụ ---- */
  const TOOL_TIP={hand:'🖐️ Bấm vào bé để vuốt ve',ball:'🎾 Bấm xuống sàn để ném bóng — cún sẽ nhặt về',laser:'🔴 Rê chuột trên sàn — mèo sẽ vồ theo',yarn:'🧶 Bấm xuống sàn để thả cuộn len cho mèo'};
  document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));R.tool(b.dataset.t);toast(TOOL_TIP[b.dataset.t])});
  $('feed').onclick=()=>{R.feed();toast('🐟 Đã đổ đầy bát — các bé đang chạy tới!')};
  const LIGHT=[['auto','🕰️','Tự động'],['day','☀️','Ban ngày'],['night','🌙','Ban đêm']];
  const setLight=m=>{const L=LIGHT.find(x=>x[0]===m);$('light').innerHTML=`<span>${L[1]}</span><em>${L[2]}</em>`;R.light(m)};
  setLight(R.G.light);$('light').onclick=()=>{const i=LIGHT.findIndex(x=>x[0]===R.G.light);setLight(LIGHT[(i+1)%3][0]);toast('Ánh sáng: '+LIGHT[(i+1)%3][2])};
  const setLamp=v=>{R.lamp(v);$('lamp').classList.toggle('on',v)};setLamp(R.G.lamp);$('lamp').onclick=()=>{setLamp(!R.G.lamp);toast(R.G.lamp?'💡 Đèn bật (sáng khi trời tối)':'Đèn tắt')};
  const setSfx=v=>{R.sfx(v);$('sfx').innerHTML=`<span>${v?'🔈':'🔇'}</span><em>Tiếng kêu</em>`};setSfx(R.G.sfx);$('sfx').onclick=()=>setSfx(!R.G.sfx);

  /* ---- chế độ học + hẹn giờ ---- */
  let fEnd=0,fT=null;
  function setFocus(v){document.body.classList.toggle('focus',v);$('focus').classList.toggle('on',v);R.focus(v);clearInterval(fT);
    if(v){fEnd=Date.now()+25*60e3;if(!M.state().playing)M.play();toast('📖 Chế độ học 25 phút — các bé đi ngủ, bạn tập trung nhé');
      fT=setInterval(()=>{const left=(fEnd-Date.now())/1000;$('ftime').textContent=fmt(left);if(left<=0){R.chime();setFocus(false);toast('🎉 Xong 25 phút! Nghỉ 5 phút chơi với các bé nào')}},500)}
    else $('ftime').textContent='25:00'}
  $('focus').onclick=()=>setFocus(!document.body.classList.contains('focus'));

  /* ---- thẻ thú cưng ---- */
  const AV={muop:['🐱','#f6c79b'],mun:['🐈‍⬛','#c9c7d6'],bo:['🐕','#f0c08e'],lac:['🐶','#f3d1a8'],xam:['🐱','#cfd5e2']};
  $('plist').innerHTML=R.pets.map(p=>`<div class="pet" data-id="${p.id}"><div class="hd"><div class="av" style="background:${AV[p.id][1]}">${AV[p.id][0]}</div>
    <div><b>${p.name}</b> <small style="color:#a2876f;font-weight:700">${p.sp==='cat'?'mèo':'cún'}</small><div class="md"></div></div>
    <div class="bt"><button data-a="call" title="Gọi lại gần">📣</button><button data-a="pet" title="Vuốt ve">💗</button></div></div>
    <div class="bars"><div class="bar"><span>🍖</span><i><b class="h"></b></i></div><div class="bar"><span>😊</span><i><b class="f"></b></i></div><div class="bar"><span>⚡</span><i><b class="e"></b></i></div></div></div>`).join('');
  $('plist').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id=b.closest('.pet').dataset.id;b.dataset.a==='call'?R.call(id):R.pet(id)});
  const col=(v,good)=>{const k=good?v:100-v;return k>60?'#76b67e':k>30?'#f2c14e':'#e9786f'};
  function refreshPets(){R.pets.forEach(p=>{const el=document.querySelector(`.pet[data-id="${p.id}"]`);el.querySelector('.md').textContent=R.mood(p);
    const fill=(cls,v,good)=>{const b=el.querySelector('.'+cls);b.style.width=(good?v:100-v)+'%';b.style.background=col(v,good)};
    fill('h',p.hunger,false);fill('f',p.fun,true);fill('e',p.energy,true)})}
  R.on(ev=>{if(ev==='tick')refreshPets()});refreshPets();
  $('pmin').onclick=()=>{const m=$('pets').classList.toggle('min');$('pmin').textContent=m?'➕':'➖'};
  if(innerWidth<620){$('pets').classList.add('min');$('pmin').textContent='➕'}

  /* ---- nhạc ---- */
  const esc=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let tab='piano',lists={},online={piano:{st:'idle',list:[]},lofi:{st:'idle',list:[]}},sres={st:'idle',list:[],q:''};
  const CHIPS={piano:['relaxing piano','classical piano','piano study','sleep piano'],vpop:[],lofi:['lofi việt','lofi viet','lo-fi chill','lofi rain','chill beats'],search:['lofi việt','piano','chill','jazz','acoustic','study']};
  function row(t,i,key){const on=M.state().track===t,art=t.art?`<img src="${esc(t.art)}" alt="" loading="lazy">`:`<span>${t.cat==='lofi'?'🌙':'🎹'}</span>`;
    return`<button class="tr ${on?'cur':''}" data-k="${key}" data-i="${i}"><i class="art">${on&&M.state().playing?'<b class="eq"><s></s><s></s><s></s></b>':art}</i><div class="meta"><b>${esc(t.title)}</b><small>${esc(t.artist)}${t.year?' · '+t.year:''}</small></div>
      <em class="${t.src==='stream'?'onl':''}">${t.src==='stream'?'Online':esc(t.mood||'')}</em><span class="d">${fmt(t.sec)}</span></button>`}
  function section(title,key,list,extra=''){lists[key]=list;return`<div class="sec"><h4>${title}<span>${list.length} bài</span></h4>${extra}${list.map((t,i)=>row(t,i,key)).join('')}</div>`}
  function onlineSec(cat){const o=online[cat],T=cat==='lofi'?'🌐 Lofi chill online · Audius':'🌐 Piano online · Audius';
    if(o.st==='loading')return`<div class="sec"><h4>${T}</h4><p class="note">⏳ Đang tải danh sách…</p></div>`;
    if(o.st==='err')return`<div class="sec"><h4>${T}</h4><p class="note">⚠️ Không kết nối được Audius. Nhạc offline ở trên vẫn nghe bình thường. <button class="lnk" data-reload="${cat}">Thử lại</button></p></div>`;
    if(o.st==='ok')return section(T,'on_'+cat,o.list,o.list.length?'':'<p class="note">Chưa có bài phù hợp.</p>');
    return''}
  function render(){lists={};let h='';$('tracks').dataset.tab=tab;
    if(tab==='vpop'){PawVpop.render($('tracks'));$('chips').innerHTML='';document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));$('q').placeholder='Tìm bài nhạc trẻ… (Enter để tìm)';return}
    $('q').placeholder='Tìm bài hát, nghệ sĩ… (lofi việt, piano, chill…)';
    if(tab==='piano')h=section('🎹 Piano cổ điển · offline','piano',M.piano)+onlineSec('piano');
    else if(tab==='lofi')h=section('🇻🇳 Lofi Việt tự sáng tác · offline','lofi',M.lofi)+onlineSec('lofi');
    else{const off=sres.q?M.findOffline(sres.q):[];
      if(!sres.q)h='<p class="note big">Gõ tên bài, nghệ sĩ hoặc thể loại rồi nhấn <b>Enter</b>.<br>Tìm trong nhạc offline + kho nhạc mở Audius.</p>';
      else{const vp=PawVpop.search(sres.q);if(vp.length)h+=`<div class="sec"><h4>🇻🇳 Nhạc trẻ<span>${vp.length} bài</span></h4>${vp.map(([t,a])=>{const L=PawVpop.links((t+' '+a+' lofi').trim());return`<div class="tr vp"><i class="art"><span>🎤</span></i><div class="meta"><b>${esc(t)}</b><small>${esc(a||'—')}</small></div><a class="mini yt" href="${L.yt}" target="_blank" rel="noopener">▶ YouTube</a><a class="mini sp" href="${L.sp}" target="_blank" rel="noopener">Spotify</a><a class="mini zg" href="${L.zing}" target="_blank" rel="noopener">Zing</a></div>`}).join('')}</div>`;
        if(off.length)h+=section('📀 Trong máy','s_off',off);
        h+=sres.st==='loading'?'<p class="note">⏳ Đang tìm trên Audius…</p>':sres.st==='err'?'<p class="note">⚠️ Không kết nối được Audius.</p>':section(`🌐 Kết quả “${esc(sres.q)}”`,'s_on',sres.list,sres.list.length?'':'<p class="note">Không tìm thấy bài nào.</p>')}}
    $('tracks').innerHTML=h;
    $('chips').innerHTML=(CHIPS[tab]||[]).map(c=>`<button data-q="${esc(c)}">${esc(c)}</button>`).join('');
    document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
    document.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===M.state().mode))}
  async function loadCat(cat,force){if(online[cat].st==='loading'||(online[cat].st==='ok'&&!force))return;online[cat].st='loading';render();
    try{online[cat].list=await M.loadOnline(cat,force);online[cat].st='ok'}catch(e){online[cat].st='err'}render()}
  let sTok=0;async function doSearch(q){q=q.trim();if(!q)return;tab='search';sres={st:'loading',list:[],q};render();const tok=++sTok;
    try{const r=await M.search(q);if(tok!==sTok)return;sres={st:'ok',list:r,q}}catch(e){if(tok!==sTok)return;sres={st:'err',list:[],q}}render()}
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();if(tab==='piano'||tab==='lofi')loadCat(tab);else if(tab==='search')$('q').focus()});
  $('tracks').onclick=e=>{const rl=e.target.closest('[data-reload]');if(rl){loadCat(rl.dataset.reload,true);return}
    const b=e.target.closest('.tr');if(!b)return;const list=lists[b.dataset.k],t=list[+b.dataset.i];M.setQueue(list);M.play(t);render()};
  $('chips').onclick=e=>{const b=e.target.closest('[data-q]');if(b){$('q').value=b.dataset.q;doSearch(b.dataset.q)}};
  $('q').onkeydown=e=>{if(e.key==='Enter')doSearch($('q').value)};$('qgo').onclick=()=>doSearch($('q').value);
  let qT;$('q').oninput=()=>{clearTimeout(qT);const v=$('q').value;if(v.trim().length>=3)qT=setTimeout(()=>doSearch(v),650)};
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{M.mode(b.dataset.m);render()});
  $('off').onclick=()=>{M.stop();$('list').classList.remove('open');$('lbtn').classList.remove('on');toast('⏹ Đã tắt nhạc')};
  $('pp').onclick=()=>M.toggle();$('next').onclick=()=>M.next();$('prev').onclick=()=>M.prev();
  const openLib=v=>{$('list').classList.toggle('open',v);$('lbtn').classList.toggle('on',v);if(v){tab=M.state().track&&M.state().track.cat==='lofi'?'lofi':tab;render();if(tab!=='search')loadCat(tab)}};
  $('lbtn').onclick=e=>{e.stopPropagation();openLib(!$('list').classList.contains('open'))};$('libx').onclick=()=>openLib(false);
  document.addEventListener('pointerdown',e=>{if(!$('list').contains(e.target)&&!$('lbtn').contains(e.target))openLib(false)});
  let lastVol=.6;$('vol').value=M.state().vol*100;
  $('vol').oninput=e=>{M.vol(e.target.value/100);$('mute').textContent=e.target.value==0?'🔇':'🔊'};
  $('mute').onclick=()=>{const v=M.state().vol;if(v>0){lastVol=v;M.vol(0);$('vol').value=0;$('mute').textContent='🔇'}else{M.vol(lastVol||.6);$('vol').value=(lastVol||.6)*100;$('mute').textContent='🔊'}};
  let seeking=false;$('seek').oninput=()=>seeking=true;$('seek').onchange=e=>{seeking=false;M.seek(e.target.value/1000)};
  let lastErr='';
  function ui(s){const t=s.track;if(!t)return;$('title').textContent=t.title;$('comp').textContent=t.artist+(t.mood?' · '+t.mood:'');
    $('pp').textContent=s.loading?'⏳':s.playing?'⏸':'▶';$('player').classList.toggle('on',s.playing&&!s.loading);
    const d=$('disc');d.style.backgroundImage=t.art?`url("${t.art}")`:'';d.classList.toggle('img',!!t.art);d.dataset.k=t.cat;
    $('dur').textContent=fmt(t.sec);if(s.err&&s.err!==lastErr)toast('⚠️ '+s.err);lastErr=s.err;
    if($('list').classList.contains('open'))document.querySelectorAll('.tr').forEach(b=>{const l=lists[b.dataset.k];if(!l)return;const on=l[+b.dataset.i]===t;b.classList.toggle('cur',on)})}
  M.on(ui);ui(M.state());render();
  setInterval(()=>{const s=M.state();$('cur').textContent=fmt(s.pos);if(!seeking)$('seek').value=s.track&&s.track.sec?s.pos/s.track.sec*1000:0},250);
  document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.code==='Space'){e.preventDefault();M.toggle()}else if(e.key==='Escape')openLib(false)});
  setTimeout(()=>$('hint').style.display='none',14000);
})();
</script>
</body>
</html>

````

### README.md
````md
# 🐾 PawHouse · Nhà Chó Mèo

Căn phòng ấm áp có 5 bé chó mèo tự sinh hoạt, cùng máy phát **piano cổ điển** để đọc sách hay học bài.
Web tĩnh HTML/CSS/JS thuần, không thư viện, không file ảnh hay nhạc: mọi thứ vẽ bằng canvas, nhạc tổng hợp bằng Web Audio. Chạy được ngay trên **GitHub Pages**.

## Các bé
| Tên | Loài | Tính cách |
|---|---|---|
| Mướp | mèo mướp cam | ham ăn, mê cuộn len |
| Mun | mèo mun mặc "tuxedo" | lạnh lùng, đêm mới quậy |
| Xám | mèo xám mắt xanh | nhỏ nhất nhà |
| Bơ | cún Shiba đuôi cuộn | mê nhặt bóng |
| Lạc | cún Corgi chân ngắn | tai to, hay vẫy đuôi |

Các bé tự đi dạo, ngồi, liếm lông, vẫy đuôi, chạy loạn, đi ăn khi đói, về ổ ngủ khi mệt hoặc khi trời tối (đồng hồ và cửa sổ theo giờ thật).

## Tương tác
- 🖐️ **Vuốt ve**: bấm vào bé để vuốt ve, bé thả tim, mèo kêu grừ, cún sủa
- 🎾 **Ném bóng**: cún chạy nhặt rồi mang về
- 🔴 **Laser**: rê chuột trên sàn, mèo vồ theo
- 🧶 **Cuộn len**: mèo đánh cuộn len lăn khắp phòng
- 🐟 **Cho ăn**: đổ đầy bát, bé nào đói sẽ chạy tới
- 🕰️ **Ánh sáng** tự động, ngày hoặc đêm · 💡 bật/tắt đèn · 🔈 bật/tắt tiếng kêu
- 📣 **Gọi** bé lại gần · bảng chỉ số 🍖 đói / 😊 vui / ⚡ năng lượng (tự lưu)
- 📖 **Chế độ học**: các bé đi ngủ, phòng dịu lại, nhạc tự bật, hẹn giờ 25 phút, xong có chuông báo

## 🎵 Thư viện nhạc (nút 🎼)
| Tab | Nội dung | Nguồn |
|---|---|---|
| 🎹 **Piano** | 8 bài cổ điển, mỗi bài ~2.5–4.5 phút (lặp có biến tấu): Gymnopédie No.1, Moonlight Sonata I, Prelude in C (Bach), Für Elise, Canon in D, Minuet in G, Ode to Joy, Ah! vous dirai-je Maman | Offline: tác phẩm public domain, bản phối tự soạn, tiếng đàn tổng hợp Web Audio |
| | + Piano online | Audius |
| 🌙 **Lofi chill** | 10 bài **Lofi Việt tự sáng tác** (~4.5–5.5 phút): Mưa Phố Cổ, Cà Phê Sáng Hà Nội, Đêm Sài Gòn, Hoàng Hôn Hồ Tây, Đèn Lồng Hội An, Sương Sớm Đà Lạt, Gió Đồng Quê, Chuyến Tàu Đêm Bắc Nam, Mùa Hạ Cuối Cùng, Ban Công Tầng Ba | Offline: sinh bằng thuật toán (hợp âm jazz, ngũ cung Bắc/Nam, trống lofi, tiếng đĩa than, tiếng mưa) |
| | + Lofi chill online | Audius (tìm "lofi việt", "lofi vietnam", "lo-fi chill", trending Lo-Fi) |
| 🇻🇳 **Nhạc trẻ** | 26 bài V-pop/lofi gợi ý (Dự Báo Thời Tiết Hôm Nay Mưa, Chàng Trai Bất Tử, Có Hẹn Với Thanh Xuân, Đi Về Nhà, Lạ Lùng, Nàng Thơ, 3107…) → mở bản lofi trên YouTube / Spotify / Zing MP3. **Dán link YouTube** (video/playlist) để phát ngay trong PawHouse qua trình phát nhúng chính thức | Không lưu nhạc có bản quyền |
| 🔎 **Tìm kiếm** | Tìm bài/nghệ sĩ/thể loại trong nhạc offline + Audius | |

**Audius** (`api.audius.co`) là kho nhạc mở, miễn phí, không cần API key. Bài do chính nghệ sĩ đăng và cho phép phát trực tuyến.
Bài V-pop hay lofi Việt nổi tiếng thường **không có** trên Audius vì vướng bản quyền, nên kết quả "lofi việt" tuỳ vào những gì nghệ sĩ tự đăng.
Mất mạng thì nhạc offline vẫn chạy bình thường.

Điều khiển: ▶/⏸ (phím **Space**), ⏮ ⏭, tua, âm lượng, 🔁 lần lượt / 🔂 lặp 1 bài / 🔀 ngẫu nhiên, ⏹ **Tắt nhạc**.

## Deploy GitHub Pages
```bash
git init && git add . && git commit -m "PawHouse 🐾"
git branch -M main
git remote add origin https://github.com/<user>/pawhouse.git
git push -u origin main
```
Settings › Pages › *Deploy from a branch* › `main` / `/ (root)` → `https://<user>.github.io/pawhouse/`

Chạy thử cục bộ: mở `index.html` bằng Live Server hoặc mở trực tiếp file.
Trình duyệt chỉ cho phát âm thanh sau khi người dùng bấm một lần (bấm ▶ hoặc vuốt ve một bé).

## Cấu trúc
```
index.html          giao diện + điều khiển
assets/style.css    giao diện
assets/room.js      căn phòng, AI chó mèo, đồ chơi, ánh sáng
assets/vpop.js      tab Nhạc trẻ + trình phát YouTube nhúng
assets/music.js     piano + lofi tự sáng tác + bộ tổng hợp + Audius + trình phát
```

````

### assets\music.js
````js
/* =====================================================================
   PawHouse · Âm nhạc
   🎹 Piano cổ điển (offline) – bản phối tự soạn từng nốt, tác phẩm public domain,
      tổng hợp tiếng đàn bằng Web Audio. Mỗi bài lặp có biến tấu ~3–4 phút.
   🌙 Lofi Việt (offline) – nhạc lofi do dự án tự sáng tác bằng thuật toán:
      hợp âm jazz, ngũ cung Việt, trống lofi, tiếng đĩa than. Mỗi bài ~5 phút.
   🌐 Online – catalogue nhạc mở Audius (api.audius.co, miễn phí, không cần key):
      lofi / piano / chill do nghệ sĩ tự đăng và cho phép phát trực tuyến.
   ===================================================================== */
(function(){
  const APP='PawHouse';
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,rep=(s,n)=>Array(n).fill(s).join(' ');
  const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  const midi=s=>{const m=s.match(/^([A-G])(#|b)?(-?\d)$/);if(!m)return null;return 12*(+m[3]+1)+NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)};

  /* ================= 1. PIANO CỔ ĐIỂN ================= */
  const PIANO=[
    {id:'gymno',title:'Gymnopédie No.1',artist:'Erik Satie',year:1888,bpm:66,loops:3,mood:'Thư thái · đọc sách',parts:[
      'R/12 R/1 F#5/1 A5/1 G5/1 F#5/1 C#5/1 B4/1 C#5/1 D5/1 A4/3 F#4/3 R/3 R/3 R/3 R/1 F#5/1 A5/1 G5/1 F#5/1 C#5/1 B4/1 C#5/1 D5/1 A4/3 C#5/3 F#5/3 E5/3 D5/3 R/3',
      rep('G2/1 B3+D4+F#4/2 D2/1 A3+C#4+F#4/2',10)]},
    {id:'moon',title:'Moonlight Sonata · I',artist:'L. v. Beethoven',year:1801,bpm:54,loops:4,mood:'Tĩnh lặng · tập trung',parts:[
      'R/16 G#4/.75 G#4/.25 G#4/3 A4/2 G#4/2 F#4/2 B4/2 E4/4',
      rep(rep('G#3/.3333 C#4/.3333 E4/.3334',8)+' '+rep('A3/.3333 C#4/.3333 E4/.3334',2)+' '+rep('A3/.3333 D4/.3333 F#4/.3334',2)+' G#3/.3333 C4/.3333 F#4/.3334 G#3/.3333 C#4/.3333 E4/.3334 G#3/.3333 C#4/.3333 D#4/.3334 F#3/.3333 C4/.3333 D#4/.3334',2),
      rep('C#2+C#3/4 B1+B2/4 A1+A2/2 F#1+F#2/2 G#1+G#2/4',2)]},
    {id:'bach',title:'Prelude in C · BWV 846',artist:'J. S. Bach',year:1722,bpm:62,loops:2,mood:'Đều đặn · học bài',gen:'bach'},
    {id:'elise',title:'Für Elise',artist:'L. v. Beethoven',year:1810,bpm:124,loops:6,mood:'Nhẹ nhàng',parts:[
      'E5/.5 D#5/.5 E5/.5 D#5/.5 E5/.5 B4/.5 D5/.5 C5/.5 A4/1 R/.5 C4/.5 E4/.5 A4/.5 B4/1 R/.5 E4/.5 G#4/.5 B4/.5 C5/1 R/.5 E4/.5 '+
      'E5/.5 D#5/.5 E5/.5 D#5/.5 E5/.5 B4/.5 D5/.5 C5/.5 A4/1 R/.5 C4/.5 E4/.5 A4/.5 B4/1 R/.5 E4/.5 C5/.5 B4/.5 A4/2 '+
      'R/.5 B4/.5 C5/.5 D5/.5 E5/1.5 G4/.5 F5/.5 E5/.5 D5/1.5 F4/.5 E5/.5 D5/.5 C5/1.5 E4/.5 D5/.5 C5/.5 B4/1 R/.5 E4/.5 '+
      'E5/.5 D#5/.5 E5/.5 D#5/.5 E5/.5 B4/.5 D5/.5 C5/.5 A4/1 R/.5 C4/.5 E4/.5 A4/.5 B4/1 R/.5 E4/.5 C5/.5 B4/.5 A4/3',
      'R/4 A2/.5 E3/.5 A3/.5 R/1.5 E2/.5 E3/.5 G#3/.5 R/1.5 A2/.5 E3/.5 A3/.5 R/4.5 A2/.5 E3/.5 A3/.5 R/1.5 E2/.5 E3/.5 G#3/.5 R/1.5 A2/.5 E3/.5 A3/1 '+
      'C3/.5 G3/.5 C4/.5 R/1.5 G2/.5 G3/.5 B3/.5 R/1.5 A2/.5 E3/.5 A3/.5 R/1.5 E2/.5 E3/.5 E4/.5 R/1.5 R/4 A2/.5 E3/.5 A3/.5 R/1.5 E2/.5 E3/.5 G#3/.5 R/1.5 A2/.5 E3/.5 A3/2.5']},
    {id:'canon',title:'Canon in D',artist:'J. Pachelbel',year:1680,bpm:70,loops:3,mood:'Ấm áp',parts:[
      'R/16 F#5/2 E5/2 D5/2 C#5/2 B4/2 A4/2 B4/2 C#5/2 D5/2 C#5/2 B4/2 A4/2 G4/2 F#4/2 G4/2 E4/2 '+
      'D5/1 F#5/1 A5/1 G5/1 F#5/1 D5/1 F#5/1 E5/1 D5/1 B4/1 D5/1 A5/1 G5/1 B5/1 A5/1 G5/1 '+
      'F#5/.5 D5/.5 E5/.5 F#5/.5 F#5/.5 A5/.5 B5/.5 C#6/.5 D6/.5 A5/.5 B5/.5 G5/.5 A5/1 F#5/1 G5/.5 B5/.5 A5/.5 G5/.5 F#5/.5 E5/.5 F#5/.5 D5/.5 E5/1 C#5/1 D5/4',
      rep('D3+A3/2 A2+E3/2 B2+F#3/2 F#2+C#3/2 G2+D3/2 D2+A2/2 G2+D3/2 A2+E3/2',5)]},
    {id:'minuet',title:'Minuet in G',artist:'C. Petzold (Notebook A. M. Bach)',year:1725,bpm:112,loops:3,mood:'Thanh lịch',parts:[
      'D5/1 G4/.5 A4/.5 B4/.5 C5/.5 D5/1 G4/1 G4/1 E5/1 C5/.5 D5/.5 E5/.5 F#5/.5 G5/1 G4/1 G4/1 C5/1 D5/.5 C5/.5 B4/.5 A4/.5 B4/1 C5/.5 B4/.5 A4/.5 G4/.5 F#4/1 G4/.5 A4/.5 B4/.5 G4/.5 A4/3 '+
      'D5/1 G4/.5 A4/.5 B4/.5 C5/.5 D5/1 G4/1 G4/1 E5/1 C5/.5 D5/.5 E5/.5 F#5/.5 G5/1 G4/1 G4/1 C5/1 D5/.5 C5/.5 B4/.5 A4/.5 B4/1 C5/.5 B4/.5 A4/.5 G4/.5 A4/1 B4/.5 A4/.5 G4/.5 F#4/.5 G4/3 '+
      'B5/1 G5/.5 A5/.5 B5/.5 G5/.5 A5/1 D5/.5 E5/.5 F#5/.5 D5/.5 G5/1 E5/.5 F#5/.5 G5/.5 D5/.5 C#5/1 B4/.5 C#5/.5 A4/1 A4/.5 B4/.5 C#5/.5 D5/.5 E5/.5 F#5/.5 G5/1 F#5/1 E5/1 F#5/1 A4/1 C#5/1 D5/3 '+
      'D5/1 G4/.5 F#4/.5 G4/1 E5/1 G4/.5 F#4/.5 G4/1 D5/1 C5/1 B4/1 A4/.5 G4/.5 F#4/.5 G4/.5 A4/1 D4/.5 E4/.5 F#4/.5 G4/.5 A4/.5 B4/.5 C5/1 B4/1 A4/1 B4/.5 D5/.5 G4/1 F#4/1 G4/3',
      'G3+B3/2 A3/1 B3/3 C4/3 B3/3 A3/3 G3/3 D4/1 B3/1 G3/1 D4/1 D3/1 C4/1 G3+B3/2 A3/1 B3/3 C4/3 B3/3 A3/3 G3/3 C4/1 D4/1 D3/1 G3/2 G2/1 '+
      'G3/3 F#3/3 E3/3 A3/2 A2/1 A3/3 B3/1 D4/1 C#4/1 D4/1 F#3/1 A3/1 D4/1 D3/1 C4/1 B3/3 C4/3 B3/1 A3/1 G3/1 D4/2 R/1 D3/2 C4/1 E3/3 D3/1 G3/1 D3/1 G2/3']},
    {id:'ode',title:'Ode to Joy',artist:'L. v. Beethoven',year:1824,bpm:92,loops:4,mood:'Vui tươi',parts:[
      'E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 E5/1.5 D5/.5 D5/2 E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 D5/1.5 C5/.5 C5/2 '+
      'D5 D5 E5 C5 D5 E5/.5 F5/.5 E5 C5 D5 E5/.5 F5/.5 E5 D5 C5 D5 G4/2 E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 D5/1.5 C5/.5 C5/2',
      'C3+G3/2 E3/2 G2/2 B2/2 C3+G3/2 E3/2 G2/2 B2/2 C3+G3/2 E3/2 G2/2 B2/2 C3+G3/2 E3/2 G2/2 C3/2 G2/2 C3/2 G2/2 C3/2 G2/2 C3/2 G2/2 B2/2 C3+G3/2 E3/2 G2/2 B2/2 C3+G3/2 E3/2 G2/2 C3/2']},
    {id:'twinkle',title:'Ah! vous dirai-je, Maman',artist:'W. A. Mozart',year:1781,bpm:96,loops:5,mood:'Ru ngủ',parts:[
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

  /* ================= 2. LOFI VIỆT TỰ SÁNG TÁC ================= */
  // ngũ cung: Bắc (C D F G A), Nam/Oán (C Eb F G Bb), pentatonic trưởng (C D E G A)
  const SC={bac:[0,2,5,7,9],nam:[0,3,5,7,10],maj:[0,2,4,7,9],min:[0,2,3,7,8]};
  const LOFI=[
    {id:'pho-co',title:'Mưa Phố Cổ',bpm:74,key:62,scale:'bac',prog:[[0,4,7,11,14],[9,12,16,19],[2,5,9,12,16],[7,11,14,17]],seed:11,mood:'Mưa rơi · đọc sách',rain:1},
    {id:'cafe-hn',title:'Cà Phê Sáng Hà Nội',bpm:82,key:60,scale:'maj',prog:[[5,9,12,16],[4,7,11,14],[2,5,9,12],[0,4,7,11]],seed:23,mood:'Buổi sáng nhẹ nhàng'},
    {id:'dem-sg',title:'Đêm Sài Gòn',bpm:78,key:57,scale:'min',prog:[[0,3,7,10,14],[5,8,12,15],[10,14,17,21],[3,7,10,14]],seed:37,mood:'Đêm thành phố'},
    {id:'ho-tay',title:'Hoàng Hôn Hồ Tây',bpm:70,key:63,scale:'bac',prog:[[0,4,7,11],[2,5,9,12],[5,9,12,16],[7,11,14,17,21]],seed:41,mood:'Chiều tà'},
    {id:'hoi-an',title:'Đèn Lồng Hội An',bpm:76,key:65,scale:'nam',prog:[[0,3,7,10],[5,8,12,15],[3,7,10,14],[7,10,14,17]],seed:53,mood:'Hoài niệm'},
    {id:'da-lat',title:'Sương Sớm Đà Lạt',bpm:68,key:64,scale:'maj',prog:[[0,4,7,11,14],[5,9,12,16],[9,12,16,19],[7,11,14,17]],seed:67,mood:'Se lạnh · tập trung',rain:0},
    {id:'que-nha',title:'Gió Đồng Quê',bpm:80,key:62,scale:'bac',prog:[[0,7,12,16],[5,9,12,16],[0,4,7,11],[7,11,14,17]],seed:71,mood:'Bình yên'},
    {id:'tau-dem',title:'Chuyến Tàu Đêm Bắc Nam',bpm:84,key:59,scale:'min',prog:[[0,3,7,10],[8,12,15,19],[5,8,12,15],[7,11,14,17]],seed:89,mood:'Rong ruổi'},
    {id:'mua-ha',title:'Mùa Hạ Cuối Cùng',bpm:72,key:61,scale:'maj',prog:[[5,9,12,16],[7,11,14,17],[4,7,11,14],[9,12,16,19]],seed:97,mood:'Mơ màng'},
    {id:'ban-cong',title:'Ban Công Tầng Ba',bpm:86,key:60,scale:'bac',prog:[[2,5,9,12],[7,11,14,17],[0,4,7,11],[9,12,16,19]],seed:103,mood:'Thư giãn'},
  ];
  function rng(seed){let s=seed*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280}}
  function lofiEvents(tr){const R=rng(tr.seed),ev=[],K=tr.key,sc=SC[tr.scale],bars=96;
    const deg=n=>{const o=Math.floor(n/sc.length),i=((n%sc.length)+sc.length)%sc.length;return K+12+o*12+sc[i]};
    // 2 motif × 2 ô nhịp, có biến tấu
    const motif=()=>{const m=[];let pos=0,n=Math.floor(R()*5)+2;while(pos<8){const d=[.5,.5,1,1,1.5,2][Math.floor(R()*6)];if(R()<.22){pos+=d;continue}
      n+=Math.floor(R()*5)-2;n=clamp(n,0,9);m.push([pos,n,Math.min(d,8-pos)]);pos+=d}return m};
    const A=motif(),B=motif();
    const sect=b=>b<4?'intro':b<20?'a':b<40?'b':b<48?'break':b<72?'c':b<88?'b2':'outro';
    for(let b=0;b<bars;b++){const s=sect(b),t0=b*4,ch=tr.prog[b%tr.prog.length],root=K-12+ch[0];
      // keys (rhodes) – rải nhẹ
      const fade=s==='outro'?1-(b-88)/8:1;
      ch.forEach((iv,i)=>ev.push([t0+i*.035,K+iv,3.8,'keys',.11*fade]));
      if(s!=='intro'&&s!=='break'){ev.push([t0+2.5,K+ch[1]+12,.9,'keys',.05*fade])}
      // bass
      if(s!=='intro'){ev.push([t0,root,1.6,'bass',.32*fade]);ev.push([t0+2.5,root+(R()<.5?7:12),1,'bass',.24*fade]);if(R()<.3)ev.push([t0+3.5,root+5,.5,'bass',.18*fade])}
      // trống (swing)
      if(s==='a'||s==='b'||s==='c'||s==='b2'){const sw=.08;
        ev.push([t0,0,0,'kick',.55]);ev.push([t0+2.5+(R()<.4?.5:0),0,0,'kick',.42]);if(R()<.3)ev.push([t0+1.75,0,0,'kick',.3]);
        ev.push([t0+1,0,0,'snare',.32]);ev.push([t0+3,0,0,'snare',.32]);
        for(let h=0;h<8;h++)ev.push([t0+h*.5+(h%2?sw:0),0,0,'hat',h%2?.1:.16])}
      // giai điệu (pluck kiểu đàn tranh/piano)
      if(s==='b'||s==='c'||s==='b2'){const mo=(s==='c'?B:A),off=(b%2)*4;mo.forEach(([p,n,d])=>{if(p>=off&&p<off+4){const nn=s==='c'&&R()<.25?n+1:n;ev.push([t0+(p-off)+(R()<.3?.04:0),deg(nn),d*.9,'pluck',.2*fade])}})}
      if(s==='break'&&b%2===0){ev.push([t0,deg(Math.floor(R()*5)+3),3,'pluck',.12])}}
    return{ev:ev.sort((a,b)=>a[0]-b[0]),len:bars*4+2}}
  LOFI.forEach(tr=>{const r=lofiEvents(tr);tr.ev=r.ev;tr.len=r.len;tr.sec=r.len*60/tr.bpm;tr.artist='PawHouse Lofi';tr.year='';tr.kind='lofi';tr.src='synth';tr.cat='lofi'});

  /* ================= 3. BỘ TỔNG HỢP ================= */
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

  /* ================= 4. NHẠC ONLINE (Audius) ================= */
  const HOSTS=['https://api.audius.co/v1','https://discoveryprovider.audius.co/v1'];let host=null;
  async function api(path){const list=host?[host,...HOSTS.filter(h=>h!==host)]:HOSTS;let last;
    for(const h of list){try{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),9000);
      const r=await fetch(`${h}${path}${path.includes('?')?'&':'?'}app_name=${APP}`,{signal:ctl.signal});clearTimeout(to);if(!r.ok)throw new Error(r.status);host=h;return(await r.json()).data||[]}catch(e){last=e}}
    throw last||new Error('offline')}
  const mapTrack=(x,cat)=>({id:'au:'+x.id,auid:x.id,title:x.title,artist:(x.user&&x.user.name)||'Audius',year:'',sec:x.duration||0,mood:x.genre||x.mood||'',
    art:x.artwork&&(x.artwork['150x150']||x.artwork['480x480']),src:'stream',cat,kind:'online',url:x.permalink?('https://audius.co'+x.permalink):''});
  async function search(q,cat='search',limit=30){const d=await api(`/tracks/search?query=${encodeURIComponent(q)}&limit=${limit}`);return d.filter(x=>x.is_streamable!==false&&x.duration>45).map(x=>mapTrack(x,cat))}
  async function trending(genre,cat){const d=await api(`/tracks/trending?genre=${encodeURIComponent(genre)}&time=month`);return d.filter(x=>x.is_streamable!==false&&x.duration>45).slice(0,30).map(x=>mapTrack(x,cat))}
  async function many(qs,cat){const seen=new Set(),out=[];for(const q of qs){try{const r=typeof q==='function'?await q():await search(q,cat,20);for(const t of r)if(!seen.has(t.auid)){seen.add(t.auid);out.push(t)}}catch(e){if(!out.length&&q===qs[qs.length-1])throw e}}return out}
  const ONLINE={lofi:null,piano:null};
  async function loadOnline(cat,force){if(ONLINE[cat]&&!force)return ONLINE[cat];
    ONLINE[cat]=cat==='lofi'?await many(['lofi viet','lofi việt nam','lofi vietnam','lo-fi chill',()=>trending('Lo-Fi','lofi'),'chill lofi study'],'lofi')
                            :await many(['relaxing piano','piano study','classical piano','solo piano','sleep piano'],'piano');
    return ONLINE[cat]}

  /* ================= 5. TRÌNH PHÁT ================= */
  const audio=new Audio();audio.preload='none';audio.crossOrigin='anonymous';
  const KEY='pawhouse_music2';
  const S=Object.assign({vol:.6,mode:'all',queue:'piano',cur:'gymno'},JSON.parse(localStorage.getItem(KEY)||'{}'));
  const save=()=>localStorage.setItem(KEY,JSON.stringify({vol:S.vol,mode:S.mode,queue:S.queue,cur:S.cur&&!String(S.cur).startsWith('au:')?S.cur:'gymno'}));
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
    tr=t;S.cur=t.id;if(!t.id.startsWith('au:'))S.queue=t.cat;save();
    if(t.src==='synth'){const spb=60/t.bpm;startAt=ctx.currentTime+.12-offset;ptr=0;while(ptr<t.ev.length&&t.ev[ptr][0]*spb<offset)ptr++;
      if(t.kind==='lofi')startVinyl(t.rain);if(!timer)timer=setInterval(tick,40);playing=true;loading=false;fade(S.vol);emit()}
    else{loading=true;playing=true;emit();audio.src=`${host||HOSTS[0]}/tracks/${t.auid}/stream?app_name=${APP}`;audio.volume=S.vol;if(offset)audio.currentTime=offset;
      audio.play().then(()=>{loading=false;emit()}).catch(e=>{loading=false;playing=false;err='Không phát được bài này (mạng hoặc bài đã bị gỡ).';emit()})}}
  audio.addEventListener('ended',()=>{if(tr&&tr.src==='stream')ended()});
  audio.addEventListener('error',()=>{if(tr&&tr.src==='stream'&&playing){err='Bài online lỗi — chuyển bài tiếp.';emit();setTimeout(()=>{if(playing)ended()},1500)}});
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
    stop(){API.pause();pausedAt=0;if(tr&&tr.src==='stream')audio.currentTime=0;emit()},
    seek(f){if(!tr||!tr.sec)return;const at=f*tr.sec;if(tr.src==='stream'){audio.currentTime=at;emit();return}if(playing)start(tr,at);else{pausedAt=at;emit()}},
    vol(v){S.vol=v;save();audio.volume=v;if(ctx&&playing&&tr.src==='synth')fade(v,.15);emit()},
    mode(m){S.mode=m;save();emit()},
    state,on(f){L.push(f)},ctx:()=>ensure(),
    findOffline(q){q=q.toLowerCase();return[...PIANO,...LOFI].filter(t=>(t.title+' '+t.artist+' '+t.mood).toLowerCase().includes(q))}
  };
  window.PawMusic=API;
})();

````

### assets\room.js
````js
/* =====================================================================
   PawHouse · Căn phòng & các bé chó mèo (canvas 2D, vẽ hoàn toàn bằng code)
   ===================================================================== */
(function(){
  const cv=document.getElementById('room'),c=cv.getContext('2d');
  const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[(Math.random()*a.length)|0];
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t;
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0,DPR=1,FT=0,bg=null,t=0;
  const L={};const YMAX=()=>Math.max(FT+(H-FT)*.4,H-(W<620?100:92));                                  // vị trí đồ đạc (tính lại khi resize)

  /* ---------------- trạng thái chung ---------------- */
  const KEY='pawhouse_state';
  const saved=JSON.parse(localStorage.getItem(KEY)||'{}');
  const G={tool:'hand',light:saved.light||'auto',lamp:saved.lamp??true,sfx:saved.sfx??true,focus:false,bowl:{cat:saved.bowlCat??.6,dog:saved.bowlDog??.6}};
  const PET_DEF=[
    {id:'muop',name:'Mướp',sp:'cat',kind:'tabby',fur:'#f0a35e',fur2:'#d9823d',belly:'#fff1dd',eye:'#7bbf5a',size:.09},
    {id:'mun', name:'Mun', sp:'cat',kind:'tux',  fur:'#3a3946',fur2:'#2a2935',belly:'#fbf8f2',eye:'#e9c94a',size:.088},
    {id:'bo',  name:'Bơ',  sp:'dog',kind:'shiba',fur:'#e3a05a',fur2:'#c9803c',belly:'#fff4e6',eye:'#3a2a20',size:.1},
    {id:'lac', name:'Lạc', sp:'dog',kind:'corgi',fur:'#e9b47a',fur2:'#cf9257',belly:'#fffaf2',eye:'#3a2a20',size:.097},
    {id:'xam', name:'Xám', sp:'cat',kind:'grey', fur:'#9aa3b5',fur2:'#7f889c',belly:'#eef1f7',eye:'#6fb6e8',size:.078}];
  const pets=PET_DEF.map((d,i)=>Object.assign({},d,{x:0,y:0,vx:0,face:1,state:'idle',tm:rnd(1,3),tx:0,ty:0,phase:rnd(0,9),blink:0,z:0,emote:null,emoteT:0,
    hunger:saved[d.id+'_h']??rnd(15,40),fun:saved[d.id+'_f']??rnd(55,80),energy:saved[d.id+'_e']??rnd(60,90),hold:false,_init:false}));
  const parts=[];                              // tim, sao, zzz…
  let ball=null,yarn=null,laser=null,pointer={x:-1,y:-1,in:false};
  const hooks=[];const emit=(ev,p)=>hooks.forEach(f=>f(ev,p));

  /* ---------------- âm thanh nhỏ ---------------- */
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

  /* ---------------- ánh sáng theo giờ ---------------- */
  function hourNow(){const d=new Date();return d.getHours()+d.getMinutes()/60}
  function daylight(){if(G.light==='day')return 1;if(G.light==='night')return 0;const h=hourNow();
    if(h>=7&&h<17)return 1;if(h>=5&&h<7)return(h-5)/2;if(h>=17&&h<19)return 1-(h-17)/2;return 0}
  const isNight=()=>daylight()<.35;

  /* ---------------- bố cục ---------------- */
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
  function resize(){DPR=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;c.setTransform(DPR,0,0,DPR,0,0);layout();paintBG()}

  /* ---------------- vẽ nền tĩnh (tường, sàn, đồ đạc) ---------------- */
  function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
  function paintBG(){bg=document.createElement('canvas');bg.width=W*DPR;bg.height=H*DPR;const g=bg.getContext('2d');g.setTransform(DPR,0,0,DPR,0,0);
    // tường
    let gr=g.createLinearGradient(0,0,0,FT);gr.addColorStop(0,'#f6ead9');gr.addColorStop(1,'#ecd9c2');g.fillStyle=gr;g.fillRect(0,0,W,FT);
    g.fillStyle='rgba(200,160,120,.10)';for(let y=20;y<FT-60;y+=46)for(let x=(y/46%2)*23;x<W;x+=46){g.beginPath();g.arc(x,y,2.2,0,TAU);g.fill()}
    g.fillStyle='#e2c8a8';g.fillRect(0,FT-H*.09,W,H*.09);g.fillStyle='#d6b994';g.fillRect(0,FT-H*.09,W,4);g.fillStyle='#c9a47b';g.fillRect(0,FT-8,W,8);
    for(let x=0;x<W;x+=60){g.fillStyle='rgba(150,110,70,.12)';g.fillRect(x,FT-H*.085,2,H*.075)}
    // sàn gỗ
    gr=g.createLinearGradient(0,FT,0,H);gr.addColorStop(0,'#c99263');gr.addColorStop(1,'#a86f45');g.fillStyle=gr;g.fillRect(0,FT,W,H-FT);
    const rows=7;for(let i=1;i<rows;i++){const y=FT+(H-FT)*Math.pow(i/rows,1.25);g.fillStyle='rgba(90,50,25,.18)';g.fillRect(0,y,W,1.5);
      for(let x=(i%2)*90;x<W;x+=180){g.fillRect(x,y-(H-FT)/rows*.9,1.5,(H-FT)/rows*.9)}}
    g.fillStyle='rgba(255,230,200,.07)';for(let i=0;i<30;i++){g.fillRect(rnd(0,W),rnd(FT,H),rnd(40,140),1)}
    // thảm
    const R=L.rug;gr=g.createRadialGradient(R.x,R.y,R.ry*.2,R.x,R.y,R.rx);gr.addColorStop(0,'#b7d0c8');gr.addColorStop(1,'#8fb3a8');
    g.fillStyle='rgba(60,40,30,.12)';g.beginPath();g.ellipse(R.x,R.y+6,R.rx,R.ry,0,0,TAU);g.fill();
    g.fillStyle=gr;g.beginPath();g.ellipse(R.x,R.y,R.rx,R.ry,0,0,TAU);g.fill();
    g.strokeStyle='#f3ead8';g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.ellipse(R.x,R.y,R.rx*.86,R.ry*.8,0,0,TAU);g.stroke();g.setLineDash([]);
    g.strokeStyle='#7fa397';g.lineWidth=2;g.beginPath();g.ellipse(R.x,R.y,R.rx*.6,R.ry*.55,0,0,TAU);g.stroke();
    // khung tranh dấu chân
    const P=L.pic;g.fillStyle='#8a5a3a';rr(g,P.x-P.w/2-6,P.y-P.h/2-6,P.w+12,P.h+12,6);g.fill();g.fillStyle='#fdf6ea';g.fillRect(P.x-P.w/2,P.y-P.h/2,P.w,P.h);
    g.fillStyle='#e7a3a3';const paw=(x,y,s)=>{g.beginPath();g.ellipse(x,y,s,s*.8,0,0,TAU);g.fill();[[-1,-1.1],[-.35,-1.55],[.35,-1.55],[1,-1.1]].forEach(([a,b])=>{g.beginPath();g.ellipse(x+a*s*.9,y+b*s*.9,s*.32,s*.38,0,0,TAU);g.fill()})};
    paw(P.x-P.w*.18,P.y+P.h*.18,P.h*.13);g.fillStyle='#9cc7d9';paw(P.x+P.w*.2,P.y-P.h*.02,P.h*.11);
    // giá sách
    const S=L.shelf,sh=FT-S.top;g.fillStyle='rgba(60,40,30,.15)';g.fillRect(S.x-S.w/2+8,S.top+8,S.w,sh);
    g.fillStyle='#8c5c3c';g.fillRect(S.x-S.w/2,S.top,S.w,sh);g.fillStyle='#a8714b';g.fillRect(S.x-S.w/2+6,S.top+6,S.w-12,sh-12);
    const BC=['#d97b6c','#6f9fd1','#e7c164','#83b38a','#b08ad1','#e59a5b','#5fa8a0','#d76f97'];
    for(let r=0;r<4;r++){const y0=S.top+6+r*(sh-12)/4,hh=(sh-12)/4;g.fillStyle='#8c5c3c';g.fillRect(S.x-S.w/2,y0+hh-6,S.w,6);
      let x=S.x-S.w/2+10;while(x<S.x+S.w/2-14){const bw=rnd(7,14),bh=hh*rnd(.55,.85);if(Math.random()<.12){x+=bw;continue}
        g.fillStyle=pick(BC);g.fillRect(x,y0+hh-6-bh,bw,bh);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+2,y0+hh-6-bh+6,bw-4,2);x+=bw+1.5}}
    // cây xanh
    const PL=L.plant,ps=clamp(W*.03,26,44);g.fillStyle='rgba(60,40,30,.15)';g.beginPath();g.ellipse(PL.x,PL.y+4,ps*1.1,ps*.3,0,0,TAU);g.fill();
    g.fillStyle='#d2805a';g.beginPath();g.moveTo(PL.x-ps,PL.y-ps*1.4);g.lineTo(PL.x+ps,PL.y-ps*1.4);g.lineTo(PL.x+ps*.75,PL.y);g.lineTo(PL.x-ps*.75,PL.y);g.fill();
    g.fillStyle='#b8684a';g.fillRect(PL.x-ps*1.05,PL.y-ps*1.5,ps*2.1,ps*.25);
    for(let i=0;i<9;i++){const a=-Math.PI/2+(i/8-.5)*2.4,len=ps*rnd(1.6,2.6);g.fillStyle=i%2?'#5e9e6a':'#76b67e';g.save();g.translate(PL.x,PL.y-ps*1.45);g.rotate(a+Math.PI/2);
      g.beginPath();g.ellipse(0,-len/2,ps*.32,len/2,0,0,TAU);g.fill();g.strokeStyle='rgba(30,70,40,.35)';g.lineWidth=1;g.beginPath();g.moveTo(0,0);g.lineTo(0,-len*.9);g.stroke();g.restore()}
    // trụ cào mèo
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
    // đèn cây (thân)
    const LM=L.lamp,lh=FT*.55;g.fillStyle='#4b3a30';g.fillRect(LM.x-2,LM.y-lh,4,lh);g.beginPath();g.ellipse(LM.x,LM.y,18,5,0,0,TAU);g.fill();
    // nệm & bát
    const bed=(x,y,s,col,col2)=>{g.fillStyle='rgba(60,40,30,.18)';g.beginPath();g.ellipse(x,y+s*.12,s*1.05,s*.32,0,0,TAU);g.fill();
      g.fillStyle=col;g.beginPath();g.ellipse(x,y,s,s*.36,0,0,TAU);g.fill();g.fillStyle=col2;g.beginPath();g.ellipse(x,y-s*.04,s*.75,s*.24,0,0,TAU);g.fill()};
    bed(L.bedDog.x,L.bedDog.y,clamp(W*.07,60,110),'#c76b6b','#f1c6b9');bed(L.bedCat.x,L.bedCat.y,clamp(W*.05,46,80),'#9a7cc0','#e5d6f3')}

  /* ---------------- phần động: cửa sổ, đồng hồ, đèn, bát ---------------- */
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
    // mái nhà phố xa
    c.fillStyle=dl>.5?'rgba(120,140,160,.5)':'rgba(20,24,50,.85)';for(let i=0;i<7;i++){const bw=w/7,bh=h*(.18+((i*37)%5)*.04);c.fillRect(x+i*bw,y+h-bh,bw-3,bh);
      if(dl<.5){c.fillStyle='rgba(255,214,120,.8)';for(let k=0;k<3;k++)if((i*7+k*3)%4)c.fillRect(x+i*bw+4+k*8,y+h-bh+8,4,5);c.fillStyle='rgba(20,24,50,.85)'}}
    c.restore();
    c.strokeStyle='#fbf6ee';c.lineWidth=10;c.strokeRect(x,y,w,h);c.lineWidth=6;c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.moveTo(x,y+h/2);c.lineTo(x+w,y+h/2);c.stroke();
    c.fillStyle='#fbf6ee';c.fillRect(x-14,y+h+4,w+28,10);
    // rèm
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

  /* ---------------- vẽ thú cưng ---------------- */
  function sc(p){return Math.min(W,H)*p.size*(.72+.55*(p.y-FT)/(H-FT))}
  /* ---------- thú cưng "thật mà vẫn đáng yêu": lông mềm, khối có sáng tối, không viền đen ---------- */
  const R1=(seed,i)=>{const v=Math.sin(seed*91.7+i*12.9898)*43758.5453;return v-Math.floor(v)};
  const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
  const toHex=rgb=>{const m=rgb.match(/\d+/g);return'#'+m.slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join('')};
  const tone=(hex,k)=>toHex(shade(hex,k));
  // khối lông: gradient tạo khối + viền lông tơ bông xù
  function fur(x,y,rx,ry,base,seed,o={}){
    const lite=tone(base,o.lite??.28),dark=tone(base,o.dark??-.22),fz=Math.min(o.fuzz??Math.min(rx,ry)*.08,Math.max(1.5,Math.min(rx,ry)*.09),5),rot=o.rot||0;
    c.save();c.translate(x,y);c.rotate(rot);
    const g=c.createRadialGradient(-rx*.3,-ry*.45,Math.min(rx,ry)*.1,0,0,Math.max(rx,ry)*1.08);
    g.addColorStop(0,lite);g.addColorStop(.55,base);g.addColorStop(1,dark);
    c.fillStyle=g;c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.fill();
    if(o.under){c.save();c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.clip();o.under();c.restore()}
    // lông tơ quanh mép
    const N=Math.round(Math.min(140,Math.max(26,(rx+ry)*1.7)));c.lineCap='round';
    for(let pass=0;pass<2;pass++){c.beginPath();
      for(let i=0;i<N;i++){const a=(i+R1(seed,i)*.8)/N*TAU,ca=Math.cos(a),sa=Math.sin(a);const lit=sa<-.1||ca<-.5;if((pass===0)!==lit)continue;
        const ex=ca*rx,ey=sa*ry,len=fz*(.7+R1(seed,i+99)*.9),bend=(R1(seed,i+7)-.5)*.8;
        c.moveTo(ex*.94,ey*.94);c.lineTo(ex+ca*len+(-sa)*len*bend,ey+sa*len+ca*len*bend)}
      c.strokeStyle=pass?rgba(lite,.9):rgba(base,.85);c.lineWidth=Math.max(.9,fz*.38);c.stroke()}
    // vân lông bên trong
    if(o.tex!==false){c.beginPath();for(let i=0;i<Math.round(N*.45);i++){const px=(R1(seed,i+300)-.5)*rx*1.5,py=(R1(seed,i+500)-.5)*ry*1.4;
      if((px*px)/(rx*rx)+(py*py)/(ry*ry)>.65)continue;c.moveTo(px,py);c.lineTo(px+fz*.25,py+fz*.75)}
      c.strokeStyle=rgba(o.texCol||'#000000',.045);c.lineWidth=1;c.stroke()}
    c.restore()}
  function realEye(x,y,r,iris,cat,look,dil,lid){
    const ry=r*(cat?.82:.92),rx=r*(cat?1.02:.9);
    c.save();c.translate(x,y);
    // hốc mắt tối nhẹ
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
    // mí trên đổ bóng
    const lg=c.createLinearGradient(0,-ry,0,-ry*.1);lg.addColorStop(0,'rgba(0,0,0,.45)');lg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=lg;c.fillRect(-rx,-ry,rx*2,ry);
    if(lid>0){c.fillStyle=lid>.5?'#000':'rgba(0,0,0,0)'}
    c.restore();
    // điểm sáng long lanh
    c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.ellipse(-rx*.32+ix*.4,-ry*.38,r*.24,r*.19,-.5,0,TAU);c.fill();
    c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(rx*.3+ix*.3,ry*.32,r*.1,0,TAU);c.fill();
    c.strokeStyle='rgba(25,12,8,.85)';c.lineWidth=Math.max(1,r*.14);c.beginPath();c.ellipse(0,0,rx,ry,0,Math.PI*1.05,Math.PI*1.95);c.stroke();
    c.restore()}
  function closedEye(x,y,r,happy){c.strokeStyle='rgba(40,22,15,.9)';c.lineWidth=Math.max(1.4,r*.24);c.lineCap='round';c.beginPath();
    if(happy)c.arc(x,y+r*.45,r*.75,Math.PI*1.15,Math.PI*1.85);else c.arc(x,y-r*.15,r*.75,.2,Math.PI-.2);c.stroke();
    if(!happy){c.lineWidth=1;c.beginPath();c.moveTo(x-r*.55,y+r*.25);c.lineTo(x-r*.75,y+r*.5);c.moveTo(x+r*.55,y+r*.25);c.lineTo(x+r*.75,y+r*.5);c.stroke()}}
  function fluffyTail(p,s,seed,len,thick,curl,wagA){
    // đuôi thon dần, lông mềm hai bên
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
    // ---- đuôi ----
    c.save();c.translate(-bw*.9,by-bh*.25);
    if(cat)fluffyTail(p,s,seed+40,s*.6,s*.06,1.6,-.4+wag*.6);
    else if(p.kind==='shiba'){c.rotate(wag*.35);fur(-s*.02,-s*.13,s*.13,s*.12,p.fur,seed+40,{fuzz:s*.04});fur(-s*.02,-s*.15,s*.06,s*.055,p.belly,seed+41,{fuzz:s*.02,tex:false})}
    else{c.rotate(-.3+wag);fur(-s*.06,-s*.02,s*.1,s*.075,p.fur,seed+40,{fuzz:s*.035})}
    c.restore();
    // ---- chân sau (xa) ----
    const leg=(lx,o,far)=>{const sw=walk?Math.sin(ph+o)*s*.07:0,lift=walk?Math.max(0,-Math.cos(ph+o))*s*.045:0;
      const fx=lx+sw,fy=-lift,top=by,w=s*(cat?.115:.13);
      const col=far?tone(p.fur,-.12):p.fur;const g=c.createLinearGradient(fx-w/2,0,fx+w/2,0);g.addColorStop(0,tone(col,.12));g.addColorStop(1,tone(col,-.12));
      c.fillStyle=g;c.beginPath();c.roundRect(fx-w/2,top,w,fy-top-s*.02,w*.45);c.fill();
      const paw=(p.kind==='grey'||p.kind==='tabby')?tone(p.fur,.1):p.belly;fur(fx+s*.015,fy-s*.03,w*.62,s*.042,far?tone(paw,-.1):paw,seed+lx|0,{fuzz:s*.006,tex:false});
      c.strokeStyle='rgba(60,35,20,.25)';c.lineWidth=1;c.beginPath();c.moveTo(fx+s*.0,fy-s*.05);c.lineTo(fx+s*.0,fy-s*.015);c.moveTo(fx+s*.03,fy-s*.05);c.lineTo(fx+s*.03,fy-s*.015);c.stroke()};
    if(sit){leg(-bw*.25,0,true);leg(bw*.45,Math.PI,true)}else{leg(-bw*.6,Math.PI,true);leg(bw*.35,0,true)}
    // ---- thân ----
    c.save();if(sit){c.translate(-s*.03,-s*.04);c.rotate(-.18)}
    fur(0,by,bw,bh,p.fur,seed,{under:()=>{
      const bg=c.createRadialGradient(bw*.2,bh*.9,bh*.1,bw*.2,bh*.9,bw*.85);bg.addColorStop(0,p.belly);bg.addColorStop(.7,rgba(p.belly,.9));bg.addColorStop(1,rgba(p.belly,0));
      c.fillStyle=bg;c.beginPath();c.ellipse(bw*.2,bh*.85,bw*.8,bh*.65,0,0,TAU);c.fill();
      if(p.kind==='tabby'){c.strokeStyle=rgba(p.fur2,.85);c.lineCap='round';for(let i=-3;i<=3;i++){c.lineWidth=s*(.028+R1(seed,i+3)*.012);c.beginPath();c.moveTo(i*bw*.26,-bh*1.05);c.quadraticCurveTo(i*bw*.26+bw*.1,-bh*.4,i*bw*.24-bw*.03,bh*.15);c.stroke()}}
      if(corgi){c.fillStyle=rgba(tone(p.fur,-.05),.9);c.beginPath();c.ellipse(-bw*.1,-bh*.55,bw*.75,bh*.45,0,0,TAU);c.fill()}
      if(p.kind==='tux'){c.fillStyle=p.belly;c.beginPath();c.ellipse(bw*.7,bh*.3,bw*.35,bh*.7,0,0,TAU);c.fill()}
    }});
    c.restore();
    // ---- chân trước (gần) ----
    if(sit){leg(-bw*.05,Math.PI,false);leg(bw*.62,0,false)}else{leg(-bw*.4,0,false);leg(bw*.58,Math.PI,false)}
    // ---- đầu ----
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
    // mắt
    p.blink-=1/60;if(p.blink<-rnd(2.5,5.5))p.blink=.13;
    const er=hr*(cat?.23:.19),ex=hr*(cat?.4:.37),ey=hr*.02;
    const look=pointer.in?[clamp((pointer.x-p.x)/W*6*p.face,-1,1),clamp((pointer.y-p.y)/H*6,-1,1)]:[.25,0];
    const dil=(st==='laser'||st==='chase'?1:0)*.6+(isNight()?.45:0)+(st==='petted'?.2:0);
    if(st==='petted'||st==='wag'||st==='return'){closedEye(-ex,ey,er,true);closedEye(ex,ey,er,true)}
    else if(st==='groom'||p.blink>0){closedEye(-ex,ey,er,false);closedEye(ex,ey,er,false)}
    else{realEye(-ex,ey,er,p.eye,cat,look,clamp(dil,0,.9),0);realEye(ex,ey,er,p.eye,cat,look,clamp(dil,0,.9),0);
      if(p.energy<22&&!fast){c.fillStyle=p.fur;c.beginPath();c.ellipse(-ex,ey-er*.55,er*1.15,er*.55,0,0,TAU);c.ellipse(ex,ey-er*.55,er*1.15,er*.55,0,0,TAU);c.fill()}}
    // má hồng
    const blush=p.fun>65||st==='petted';const bg2=c.createRadialGradient(0,0,0,0,0,hr*.22);
    [[-hr*.66,hr*.34],[hr*.66,hr*.34]].forEach(([bx,byy])=>{const g=c.createRadialGradient(bx,byy,0,bx,byy,hr*.22);g.addColorStop(0,`rgba(255,120,140,${blush?.45:.22})`);g.addColorStop(1,'rgba(255,120,140,0)');c.fillStyle=g;c.beginPath();c.arc(bx,byy,hr*.22,0,TAU);c.fill()});
    // mõm, mũi, miệng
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
    // vòng cổ / khăn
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
    // chân trước gác cằm
    fur(hx-hr*.2,hy+hr*.8,hr*.32,hr*.13,(p.kind==='grey'||p.kind==='tabby')?tone(p.fur,.1):p.belly,seed+77,{fuzz:hr*.04,tex:false});
    const bb=(Math.sin(t*1.8+p.phase)+1)/2;c.fillStyle='rgba(200,230,255,.5)';c.strokeStyle='rgba(150,190,230,.8)';c.lineWidth=1;c.beginPath();c.arc(hx+hr*.28,hy+hr*.32,hr*(.06+bb*.17),0,TAU);c.fill();c.stroke()}
  function shade(hex,k){const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,f=v=>Math.round(clamp(k<0?v*(1+k):v+(255-v)*k,0,255));return`rgb(${f(r)},${f(g)},${f(b)})`}
  function drawBallAt(x,y,r){const gr=c.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);gr.addColorStop(0,'#f6ff9a');gr.addColorStop(1,'#b8d43a');c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
    c.strokeStyle='#fff';c.lineWidth=Math.max(1,r*.15);c.beginPath();c.arc(x-r*.9,y,r*.8,-.8,.8);c.stroke();c.beginPath();c.arc(x+r*.9,y,r*.8,Math.PI-.8,Math.PI+.8);c.stroke()}
  function drawYarn(){if(!yarn)return;const r=clamp(W*.014,10,16);c.fillStyle='rgba(50,30,20,.2)';c.beginPath();c.ellipse(yarn.x,yarn.y+2,r,r*.3,0,0,TAU);c.fill();
    c.save();c.translate(yarn.x,yarn.y-r);c.rotate(yarn.rot);c.fillStyle='#e7768f';c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.strokeStyle='#c4506c';c.lineWidth=1.5;
    for(let i=0;i<4;i++){c.beginPath();c.ellipse(0,0,r*.9,r*(.25+i*.2),i*.8,0,TAU);c.stroke()}c.restore();
    c.strokeStyle='#e7768f';c.lineWidth=1.5;c.beginPath();c.moveTo(yarn.x,yarn.y);c.quadraticCurveTo(yarn.x-r*2,yarn.y+r,yarn.x-r*3.5,yarn.y+r*.3);c.stroke()}

  /* ---------------- AI thú cưng ---------------- */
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
    // laser ưu tiên với mèo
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
    // nhảy khi đuổi laser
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

  /* ---------------- đồ chơi & hạt ---------------- */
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
    c.fillStyle='#fff';c.strokeStyle='rgba(80,60,50,.25)';c.lineWidth=1.5;c.beginPath();c.roundRect(x-18,y-18,36,30,12);c.fill();c.stroke();
    c.beginPath();c.moveTo(x-5,y+12);c.lineTo(x,y+19);c.lineTo(x+5,y+12);c.fill();
    c.font='18px "Segoe UI Emoji","Apple Color Emoji",system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#333';c.fillText(p.emote,x,y-3);c.textAlign='left';c.textBaseline='alphabetic';c.globalAlpha=1}
  function drawLaser(){if(!laser)return;const g=c.createRadialGradient(laser.x,laser.y,0,laser.x,laser.y,14);g.addColorStop(0,'rgba(255,40,40,1)');g.addColorStop(.3,'rgba(255,40,40,.6)');g.addColorStop(1,'rgba(255,40,40,0)');
    c.fillStyle=g;c.beginPath();c.arc(laser.x,laser.y,14,0,TAU);c.fill()}
  function drawHover(){if(G.tool!=='hand'||!pointer.in)return;const p=hit(pointer.x,pointer.y);if(!p)return;const s=sc(p);
    c.font='700 13px "Segoe UI",system-ui';const txt=p.name;const w=c.measureText(txt).width+18;c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.roundRect(p.x-w/2,p.y+8,w,22,11);c.fill();
    c.fillStyle='#5b4636';c.textAlign='center';c.fillText(txt,p.x,p.y+23);c.textAlign='left'}

  /* ---------------- tương tác ---------------- */
  function hit(x,y){let best=null,bd=1e9;for(const p of pets){const s=sc(p),d=Math.hypot(x-p.x,(y-(p.y-s*.45-p.z))*1.3);if(d<s*.7&&d<bd){bd=d;best=p}}return best}
  function petIt(p){const cat=p.sp==='cat';const was=p.state;p.fun=Math.min(100,p.fun+18);p.state='petted';p.tm=2.2;p.vx=p.vy=0;hearts(p.x,p.y-sc(p)*.8,7);
    sfx(cat?(was==='sleep'||Math.random()<.5?'purr':'meow'):'bark');emote(p,was==='sleep'?'😪':(cat?'😽':'🥰'),1.6);emit('pet',p)}
  cv.addEventListener('pointerdown',e=>{const x=e.clientX,y=e.clientY;if(G.tool==='hand'){const p=hit(x,y);if(p)petIt(p);else if(y>FT){parts.push({k:'t',ch:'✨',x,y,vx:0,vy:-30,l:.7,L:.7,s:16})}}
    else if(G.tool==='ball'){if(y>FT*.8)throwBall(x,Math.max(y,FT+10))}
    else if(G.tool==='yarn'){if(y>FT*.8)dropYarn(x,Math.max(y,FT+10))}});
  cv.addEventListener('pointermove',e=>{pointer={x:e.clientX,y:e.clientY,in:true};if(G.tool==='laser'&&e.clientY>FT-20)laser={x:e.clientX,y:Math.max(e.clientY,FT)};else laser=null;
    cv.style.cursor=G.tool==='hand'?(hit(e.clientX,e.clientY)?'grab':'default'):G.tool==='laser'?'none':'crosshair'});
  cv.addEventListener('pointerleave',()=>{pointer.in=false;laser=null});

  /* ---------------- vòng lặp ---------------- */
  let last=performance.now(),acc=0,saveT=0;
  function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    pets.forEach(p=>step(p,dt));stepBall(dt);stepYarn(dt);
    c.drawImage(bg,0,0,W,H);drawWindow();drawClock();drawBowls();
    const objs=pets.map(p=>({y:p.y,d:()=>drawPet(p)}));if(ball&&!ball.held)objs.push({y:ball.y,d:drawBall});if(yarn)objs.push({y:yarn.y,d:drawYarn});
    objs.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
    // ánh sáng ban đêm
    const dl=daylight();if(dl<1){c.fillStyle=`rgba(20,24,60,${(1-dl)*(lampOn()?.32:.5)})`;c.fillRect(0,0,W,H)}
    if(G.focus){c.fillStyle='rgba(30,25,45,.18)';c.fillRect(0,0,W,H)}
    drawLampHead();drawLaser();pets.forEach(drawEmote);drawParts(dt);drawHover();
    if((saveT+=dt)>5){saveT=0;persist()}
    acc+=dt;if(acc>.5){acc=0;emit('tick')}
    requestAnimationFrame(frame)}
  function persist(){const o={light:G.light,lamp:G.lamp,sfx:G.sfx,bowlCat:G.bowl.cat,bowlDog:G.bowl.dog};pets.forEach(p=>{o[p.id+'_h']=p.hunger;o[p.id+'_f']=p.fun;o[p.id+'_e']=p.energy});localStorage.setItem(KEY,JSON.stringify(o))}
  addEventListener('resize',resize);addEventListener('beforeunload',persist);
  resize();requestAnimationFrame(frame);

  /* ---------------- API cho giao diện ---------------- */
  window.PawRoom={pets,G,
    tool(k){G.tool=k;laser=null},
    feed(){G.bowl.cat=1;G.bowl.dog=1;sfx('pop');pets.forEach(p=>{if(p.state!=='sleep'&&p.hunger>20){const cat=p.sp==='cat',B=cat?L.bowlCat:L.bowlDog;goTo(p,B.x-sc(p)*.6+rnd(-10,10),B.y+4,'goeat');emote(p,'😋',1.2)}});emit('feed')},
    call(id){const p=pets.find(q=>q.id===id);if(!p)return;if(p.state==='sleep'){p.energy=Math.max(p.energy,40)}goTo(p,W*.5+rnd(-40,40),FT+(H-FT)*.6,'come',true);emote(p,'❗',1);sfx(p.sp==='cat'?'meow':'bark')},
    pet(id){const p=pets.find(q=>q.id===id);if(p)petIt(p)},
    light(m){G.light=m;persist()},lamp(v){G.lamp=v;persist()},sfx(v){G.sfx=v;persist()},
    focus(v){G.focus=v;pets.forEach(p=>{p.tm=Math.min(p.tm,rnd(.2,1.5))});if(!v)pets.forEach(p=>{if(p.state==='sleep'){p.energy=Math.max(p.energy,70);p.tm=0;p.state='idle'}})},
    chime:()=>sfx('chime'),
    clearToys(){ball=null;yarn=null},
    mood(p){if(p.state==='sleep')return'💤 Đang ngủ';if(p.state==='gosleep')return'🥱 Đi về ổ ngủ';if(p.state==='eat'||p.state==='goeat')return'🍖 Đang ăn';if(p.state==='laser')return'🔴 Đuổi đèn laser';
      if(p.state==='chase'||p.state==='return')return p.sp==='cat'?'🧶 Đang chơi len':'🎾 Đang chơi bóng';if(p.state==='petted')return'🥰 Được vuốt ve';if(p.state==='zoom')return'⚡ Chạy loạn';
      if(p.hunger>70)return'🍽️ Đói bụng';if(p.energy<25)return'🥱 Buồn ngủ';if(p.fun<30)return'😿 Buồn chán';if(p.state==='groom')return'👅 Liếm lông';if(p.state==='walk')return'🐾 Đi dạo';return p.fun>70?'😊 Vui vẻ':'🙂 Thư giãn'},
    on(f){hooks.push(f)}};
})();

````

### assets\style.css
````css
:root{--ink:#4a3428;--mut:#8a7464;--card:#fffaf3ee;--line:#ecdcc8;--acc:#e98f86;--acc2:#7d93c7;--ok:#76b67e;--shadow:0 18px 50px -24px rgba(60,35,20,.45)}
*{box-sizing:border-box;margin:0}
html,body{height:100%;overflow:hidden;background:#ecd9c2;font-family:"Nunito","Segoe UI",system-ui,sans-serif;color:var(--ink)}
#room{position:fixed;inset:0;width:100vw;height:100vh;display:block;touch-action:none}
button{font:inherit;color:inherit}
.glass{background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}

/* thanh trên */
.top{position:fixed;left:14px;right:14px;top:12px;display:flex;align-items:center;gap:10px;pointer-events:none;z-index:5}
.top>*{pointer-events:auto}
.brand{display:flex;align-items:center;gap:10px;padding:8px 14px;border-radius:16px}
.brand b{font-size:18px;letter-spacing:.2px}.brand b i{font-style:normal;color:var(--acc)}
.brand small{display:block;font-size:11px;color:var(--mut);font-weight:600}
.tools{display:flex;gap:4px;padding:5px;border-radius:16px;margin:0 auto;flex-wrap:wrap;justify-content:center}
.tools button{all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;padding:7px 11px;border-radius:12px;font-size:13px;font-weight:700;color:var(--ink);transition:.15s;white-space:nowrap}
.tools button span{font-size:17px;line-height:1}
.tools button:hover{background:#f6e7d6}
.tools button.on{background:linear-gradient(135deg,#ffd8cf,#ffe9c9);box-shadow:inset 0 0 0 1.5px #e9a58f}
.tools .sep{width:1px;background:var(--line);margin:4px 2px}
.tools button:focus-visible,.np button:focus-visible,.pet button:focus-visible{outline:2px solid var(--acc2);outline-offset:2px}
.chip{padding:8px 12px;border-radius:14px;font-weight:800;font-size:14px;display:flex;align-items:center;gap:8px}

/* thẻ thú cưng */
.pets{position:fixed;right:14px;top:78px;width:250px;max-height:calc(100vh - 200px);overflow:auto;border-radius:18px;padding:10px;z-index:4;scrollbar-width:thin;transition:.25s}
.pets h3{font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:var(--mut);margin:2px 4px 8px;display:flex;justify-content:space-between;align-items:center}
.pets h3 button{all:unset;cursor:pointer;font-size:16px}
.pets.min .pet{display:none}
.pet{padding:9px 10px;border-radius:14px;background:#fff;border:1px solid #f1e5d6;margin-bottom:7px}
.pet .hd{display:flex;align-items:center;gap:8px}
.pet .av{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:17px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.12)}
.pet b{font-size:14px}.pet .md{font-size:11.5px;color:var(--mut);font-weight:600}
.pet .bt{margin-left:auto;display:flex;gap:4px}
.pet .bt button{all:unset;cursor:pointer;font-size:14px;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:#f8efe4}
.pet .bt button:hover{background:#ffe3d6}
.bars{display:grid;gap:4px;margin-top:7px}
.bar{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--mut);font-weight:700}
.bar span{width:16px;text-align:center}
.bar i{flex:1;height:6px;border-radius:4px;background:#f1e5d6;overflow:hidden;position:relative}
.bar i b{position:absolute;inset:0 auto 0 0;border-radius:4px;transition:width .5s}

/* trình phát nhạc */
.player{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;width:min(760px,calc(100vw - 28px));border-radius:20px;padding:10px 14px;display:flex;align-items:center;gap:14px;z-index:6}
.disc{width:46px;height:46px;border-radius:50%;flex:none;background:radial-gradient(circle,#fffaf3 0 16%,#3a2c26 17% 22%,#5b463c 23% 100%);position:relative;box-shadow:0 4px 12px rgba(0,0,0,.2)}
.disc:after{content:"";position:absolute;inset:6px;border-radius:50%;border:1px solid rgba(255,255,255,.12)}
.player.on .disc{animation:spin 4s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.np{flex:1;min-width:0}
.np .tt{display:flex;align-items:baseline;gap:8px;white-space:nowrap;overflow:hidden}
.np .tt b{font-size:15px;overflow:hidden;text-overflow:ellipsis}.np .tt small{color:var(--mut);font-weight:700;font-size:12px}
.prog{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:11px;color:var(--mut);font-weight:700;font-variant-numeric:tabular-nums}
.prog input{flex:1}
input[type=range]{-webkit-appearance:none;appearance:none;height:5px;border-radius:4px;background:#ecdcc8;outline:none;cursor:pointer}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:var(--acc);border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.25)}
input[type=range]::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:var(--acc);border:2px solid #fff}
.ctl{display:flex;align-items:center;gap:4px}
.ctl button{all:unset;cursor:pointer;width:36px;height:36px;border-radius:12px;display:grid;place-items:center;font-size:16px;transition:.15s}
.ctl button:hover{background:#f6e7d6}
.ctl .pp{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#f2a094,#e98f86);color:#fff;font-size:18px;box-shadow:0 6px 16px -6px #e98f86}
.ctl .pp:hover{filter:brightness(1.06)}
.ctl button.on{background:#ffe3d6}
.vol{display:flex;align-items:center;gap:6px;width:120px}
.vol input{width:80px}
.lib{position:fixed;left:50%;transform:translateX(-50%) translateY(12px);bottom:96px;width:min(620px,calc(100vw - 24px));height:min(68vh,620px);border-radius:20px;padding:12px;z-index:7;
  opacity:0;pointer-events:none;transition:.22s;display:flex;flex-direction:column;gap:8px}
.lib.open{opacity:1;pointer-events:auto;transform:translateX(-50%)}
.lib-top{display:flex;align-items:center;gap:8px}
.tabs{display:flex;gap:4px;background:#f4e8da;padding:4px;border-radius:14px;flex:1}
.tabs button{all:unset;cursor:pointer;flex:1;text-align:center;padding:8px 6px;border-radius:10px;font-weight:800;font-size:13.5px;color:#7a6253;transition:.15s}
.tabs button.on{background:#fff;color:var(--ink);box-shadow:0 2px 8px -2px rgba(80,50,30,.25)}
.x{all:unset;cursor:pointer;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:var(--mut)}.x:hover{background:#f6e7d6}
.sbox{display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:4px 4px 4px 12px}
.sbox:focus-within{border-color:#e9a58f;box-shadow:0 0 0 4px #e98f8622}
.sbox input{flex:1;border:0;outline:0;font:inherit;font-size:14px;background:transparent;color:var(--ink);min-width:0}
.sbox button{all:unset;cursor:pointer;padding:7px 14px;border-radius:10px;background:linear-gradient(135deg,#f2a094,#e98f86);color:#fff;font-weight:800;font-size:13px}
.chips{display:flex;gap:6px;flex-wrap:wrap}.chips:empty{display:none}
.chips button{all:unset;cursor:pointer;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:#f6ecdf;color:#7a6253}
.chips button:hover{background:#ffe3d6;color:var(--ink)}
.tracks{flex:1;overflow:auto;scrollbar-width:thin;margin:0 -4px;padding:0 4px}
.sec h4{position:sticky;top:0;z-index:1;background:linear-gradient(#fffaf3,#fffaf3ee);font-size:12px;letter-spacing:1px;text-transform:uppercase;color:var(--mut);padding:8px 6px 6px;margin:0;display:flex;justify-content:space-between}
.sec h4 span{font-weight:700;letter-spacing:0;text-transform:none}
.tr{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:7px 8px;border-radius:12px}
.tr:hover{background:#f8efe4}.tr.cur{background:linear-gradient(135deg,#ffe3d6,#fff0dc)}
.tr .art{width:40px;height:40px;border-radius:10px;flex:none;overflow:hidden;display:grid;place-items:center;background:linear-gradient(135deg,#f3dcc5,#e9cbe0);font-size:18px;font-style:normal}
.tr .art img{width:100%;height:100%;object-fit:cover}
.tr .meta{min-width:0;flex:1}
.tr .meta b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tr .meta small{display:block;color:var(--mut);font-weight:600;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tr em{font-style:normal;font-size:11px;font-weight:800;color:#a2876f;background:#f6ecdf;padding:3px 8px;border-radius:999px;white-space:nowrap;max-width:140px;overflow:hidden;text-overflow:ellipsis}
.tr em.onl{background:#e3f0ff;color:#4f7fb8}
.tr .d{font-size:12px;color:var(--mut);font-weight:700;width:40px;text-align:right;font-variant-numeric:tabular-nums}
.eq{display:flex;gap:2px;align-items:flex-end;height:16px}.eq s{display:block;width:3px;background:#e98f86;border-radius:2px;animation:eq 1s ease-in-out infinite}
.eq s:nth-child(2){animation-delay:-.3s}.eq s:nth-child(3){animation-delay:-.6s}@keyframes eq{0%,100%{height:4px}50%{height:16px}}
.note{color:var(--mut);font-size:13px;font-weight:600;padding:10px 8px}.note.big{text-align:center;padding:40px 10px;line-height:1.8}
.lnk{all:unset;cursor:pointer;color:#e07a6f;font-weight:800;text-decoration:underline}
.lib .modes{display:flex;gap:6px;flex-wrap:wrap}
.lib .modes button{all:unset;cursor:pointer;padding:5px 10px;border-radius:999px;font-size:12px;font-weight:800;border:1px solid var(--line)}
.lib .modes button.on{background:#ffe3d6;border-color:#e9a58f}
.lib .off{margin-left:auto;color:#c55b5b!important;border-color:#f0c9c9!important}
.disc.img{background-size:cover!important;background-position:center}
.disc[data-k=lofi]:not(.img){background:radial-gradient(circle,#fffaf3 0 16%,#2e3a5c 17% 22%,#46557e 23% 100%)}
.toast{position:fixed;left:50%;top:76px;transform:translateX(-50%);padding:9px 16px;border-radius:999px;font-weight:800;font-size:14px;z-index:8;opacity:0;transition:.3s;pointer-events:none}
.toast.show{opacity:1;top:84px}
.focusbar{display:none}
body.focus .focusbar{display:flex}
.hint{position:fixed;left:14px;bottom:96px;font-size:12px;font-weight:700;color:#6b5546;background:#fff8efcc;padding:6px 10px;border-radius:10px;z-index:3;max-width:260px}

@media(max-width:900px){.pets{top:auto;bottom:96px;right:10px;width:220px;max-height:40vh}.brand small{display:none}.tools button em{display:none}.hint{display:none}}
@media(max-width:620px){.lib{bottom:84px;height:72vh}.tr em{display:none}.top{flex-wrap:wrap}.tools{margin:0;width:100%}.vol{display:none}.pets{width:calc(100vw - 20px);right:10px;bottom:92px}.pets:not(.min){max-height:34vh}.player{gap:8px;padding:8px 10px}.np .tt small{display:none}}
@media(prefers-reduced-motion:reduce){.player.on .disc{animation:none}}
/* 🇻🇳 nhạc trẻ + YouTube */
.tabs button{font-size:12.5px}
.ytadd{display:flex;gap:6px;padding:4px 6px 8px;flex-wrap:wrap}
.ytadd input{flex:2;min-width:160px;border:1.5px solid var(--line);border-radius:10px;padding:7px 10px;font:inherit;font-size:13px;background:#fff;outline:0}
.ytadd input#ytname{flex:1;min-width:110px}.ytadd input:focus{border-color:#e9a58f}
.ytadd button{all:unset;cursor:pointer;padding:7px 12px;border-radius:10px;background:#ff5a5a;color:#fff;font-weight:800;font-size:13px}
.tr.vp,.tr.yt{cursor:default}.tr.yt{cursor:pointer}
.mini{all:unset;cursor:pointer;font-size:11px;font-weight:800;padding:4px 8px;border-radius:999px;background:#f6ecdf;color:#7a6253;white-space:nowrap;text-decoration:none}
.mini.yt{background:#ffe1e1;color:#d33}.mini.sp{background:#dff6e6;color:#1d9a4f}.mini.zg{background:#efe3ff;color:#7a45c9}
.mini:hover{filter:brightness(.95)}
#ytbox{position:fixed;right:14px;bottom:92px;width:min(360px,calc(100vw - 28px));border-radius:16px;overflow:hidden;z-index:6;display:none}
#ytbox.show{display:block}
.ytbar{display:flex;align-items:center;gap:4px;padding:6px 8px}.ytbar b{flex:1;font-size:13px}
.ytbar button{all:unset;cursor:pointer;width:28px;height:26px;border-radius:8px;display:grid;place-items:center;font-size:13px}.ytbar button:hover{background:#f6e7d6}
.ytwrap{aspect-ratio:16/9;background:#000}#ytbox.mini .ytwrap{height:0;aspect-ratio:auto;overflow:hidden}
.ytwrap iframe,#ytframe{width:100%;height:100%;display:block;border:0}
@media(max-width:620px){.tr.vp .mini.sp,.tr.vp .mini.zg{display:none}#ytbox{bottom:84px}}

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
