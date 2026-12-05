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
