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
