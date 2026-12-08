/* =====================================================================
   PawHouse · The room & the cats and dogs (canvas 2D, fully procedural)
   v6: friendships, play-fights, perches, routines, weather, visitors, adaptive quality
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
  let ball=null,yarn=null,laser=null,pointer={x:-1,y:-1,in:false,mv:0};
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
    else if(type==='hiss'){const b=a.createBuffer(1,a.sampleRate*.5|0,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;
      f.type='highpass';f.frequency.value=2800;s.connect(f);g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.05,now+.05);g.gain.linearRampToValueAtTime(0,now+.45);s.start(now);s.stop(now+.5)}
    else if(type==='chirp'){o.type='triangle';f.frequency.value=5000;for(let k=0;k<4;k++){const s=now+k*.09;o.frequency.setValueAtTime(1500,s);o.frequency.linearRampToValueAtTime(1900,s+.06);
      g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.035,s+.01);g.gain.linearRampToValueAtTime(0,s+.07)}o.start(now);o.stop(now+.42)}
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
    {const T=L.tree,ts=clamp(W*.035,30,52),SF=L.sofa,sh2=SF.w*.42,Wn=L.win;
     L.spots=[{id:'sill',x0:Wn.x-Wn.w*.38,x1:Wn.x+Wn.w*.38,y:Wn.y+Wn.h+4,e:'🪟',name:'on the windowsill'},
      {id:'post',x:T.x,y:T.y-ts*3.55,e:'😼',name:'on top of the cat tower'},{id:'post2',x:T.x+ts*.45,y:T.y-ts*1.9,e:'😺',name:'on the cat tower'},
      {id:'sofa',x0:SF.x+SF.w*.15,x1:SF.x+SF.w*.4,y:SF.y-sh2*.42,e:'🛋️',dog:1,name:'on the sofa'},{id:'sofa2',x0:SF.x+SF.w*.6,x1:SF.x+SF.w*.85,y:SF.y-sh2*.42,e:'🛋️',dog:1,name:'on the sofa'}];
     pets.forEach(p=>{if(p.perch){p.perch=null;p.state='idle';p.tm=.5}})}
    pets.forEach((p,i)=>{if(!p._init){p.x=W*(.3+i*.12);p.y=FT+(H-FT)*rnd(.3,.85);p._init=true}p.x=clamp(p.x,W*.04,W*.96);p.y=clamp(p.y,FT+(H-FT)*.12,YMAX())})}
  function resize(){W=innerWidth;H=innerHeight;PawPixel.resize(W,H);
    DPR=Math.min(1,Q.ss/PawPixel.PX);cv.width=Math.ceil(W*DPR);cv.height=Math.ceil(H*DPR);rc.setTransform(DPR,0,0,DPR,0,0);   // perf: draw at ~2x the pixel grid, not full res
    const vd=Math.min(2,devicePixelRatio||1);view.width=W*vd;view.height=H*vd;vc.setTransform(vd,0,0,vd,0,0);
    if(window.PawScenes)PawScenes.resize(PawPixel.w,PawPixel.h);layout();paintBG()}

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
    drawWeather(x,y,w,h);c.restore();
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
    const walk=['walk','run','chase','laser','return','zoom','come','goeat','gosleep','beg','play','flee','stalk','hunt','goride'].includes(st)&&Math.abs(p.vx)+Math.abs(p.vy)>2;
    const fast=['run','zoom','laser','chase','return','come','play','flee','hunt','goride'].includes(st);
    const ph=t*(fast?14:7.5)+p.phase;
    c.save();c.translate(p.x,p.y);
    if(p.z<s*.9&&!p.riding){const sh=c.createRadialGradient(0,0,0,0,0,s*.55);sh.addColorStop(0,'rgba(60,35,20,.28)');sh.addColorStop(1,'rgba(60,35,20,0)');c.fillStyle=sh;c.beginPath();c.ellipse(0,1,s*.55,s*.12,0,0,TAU);c.fill()}
    c.translate(0,-p.z);
    if(st==='sleep'){c.scale(p.face,1);drawSleep(p,s,cat,seed);c.restore();return}
    const bounce=walk?Math.abs(Math.sin(ph))*s*(fast?.05:.03):st==='groove'?Math.abs(Math.sin(t*5+p.phase))*s*.035:Math.sin(t*2+p.phase)*s*.01;
    const br=walk?1:1+Math.sin(t*2+p.phase)*.018;
    c.translate(0,-bounce);c.scale(p.face,1);
    if(st==='stalk')c.scale(1.08,.8);else if(st==='stretch'){const k=Math.sin(clamp((1.8-p.tm)/1.8,0,1)*Math.PI);c.scale(1+.16*k,1-.22*k)}else if(st==='scratch')c.scale(1,1+Math.sin(t*14)*.04);
    const sit=['idle','groom','wag','beg','petted','groove','perch','ride','bark','tussle','sniff','scratch'].includes(st),eat=st==='eat'||st==='sniff',corgi=p.kind==='corgi';
    const legL=s*(corgi?.1:.16),bw=s*(corgi?.42:.36),bh=s*.2*br,by=-legL-bh*.85;
    const happy=['wag','petted','return','chase','come','play','flee','tussle','groove','ride'].includes(st)||(!cat&&p.fun>70);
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
    const tilt=st==='groove'?Math.sin(t*5+p.phase)*.16:st==='bark'?-.15:st==='petted'?Math.sin(t*3)*.12:(st==='idle'?Math.sin(t*.7+p.phase)*.07:0)+(eat?.3:0)+(st==='groom'?Math.sin(t*5)*.05:0);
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
    if(st==='petted'||st==='wag'||st==='return'||st==='groove'){closedEye(-ex,ey,er,true);closedEye(ex,ey,er,true)}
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
    const open=st==='beg'||eat||(st==='bark'&&Math.sin(t*12)>0)||st==='tussle'||(st==='petted'&&!cat)||(st==='laser'&&Math.sin(t*6)>.6)||(!cat&&happy);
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
  function goTo(p,x,y,st,run){unperch(p);p.then=null;p.tx=clamp(x,W*.04,W*.96);p.ty=clamp(y,FT+(H-FT)*.1,YMAX());p.state=st;p.run=!!run}
  function emote(p,e,dur=2.2){p.emote=e;p.emoteT=dur}
  function decide(p){
    const wasSleep=p.state==='sleep';if(p.pair)endPair(p.pair,false);unperch(p);p.sunny=false;p.tgt=null;p.prey=null;p.cuddle=null;
    if(wasSleep&&Math.random()<.55){p.state='stretch';p.tm=1.8;emote(p,'🥱',1.4);return}
    p.tm=rnd(2,5);const cat=p.sp==='cat',night=isNight(),bowl=cat?L.bowlCat:L.bowlDog,food=cat?G.bowl.cat:G.bowl.dog;
    if(G.focus&&Math.random()<.85){const B=cat?L.bedCat:L.bedDog;goTo(p,B.x+rnd(-20,20),B.y+rnd(-6,6),'gosleep');return}
    if(p.energy<22||(night&&Math.random()<(cat?.15:.55))){const fr=pets.find(q=>q!==p&&q.state==='sleep'&&!q.perch&&getB(p,q)>62);
      if(fr&&Math.random()<.6){goTo(p,fr.x+sc(p)*.75*(fr.x>W/2?-1:1),fr.y+rnd(-4,4),'gosleep');p.cuddle=fr}else{const B=cat?L.bedCat:L.bedDog;goTo(p,B.x+rnd(-25,25),B.y+rnd(-6,6),'gosleep')}return}
    if(p.hunger>55){if(food>.05){goTo(p,bowl.x-sc(p)*.6,bowl.y+4,'goeat');return}goTo(p,bowl.x-sc(p)*.9,bowl.y+10,'beg');emote(p,'🍽️');return}
    if(cat&&yarn&&Math.random()<.5){goTo(p,yarn.x,yarn.y,'chase',true);return}
    if(!cat&&ball&&!ball.held&&ball.z<1&&Math.random()<.5){goTo(p,ball.x,ball.y,'chase',true);return}
    if(!G.focus&&social(p))return;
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
    p.energy=clamp(p.energy+dt*(p.state==='sleep'?2.2:(['run','zoom','chase','laser','play','flee','tussle','hunt'].includes(p.state)?-.6:-.05)),0,100);
    if(p.perch)p.z+=(p.pz-p.z)*Math.min(1,dt*7);
    if(p.emoteT>0)p.emoteT-=dt;
    // cats prioritise the laser
    if(cat&&laser&&p.state!=='eat'){if(p.state==='sleep'){if(Math.random()<dt*.5){p.state='idle';emote(p,'❗',1)}}else{if(p.perch||p.riding)unperch(p);if(p.pair)endPair(p.pair,false);p.state='laser';p.tx=laser.x;p.ty=clamp(laser.y,FT+(H-FT)*.1,YMAX());p.run=true}}
    else if(p.state==='laser'){p.state='idle';p.tm=rnd(1,2)}
    const moving=['walk','zoom','chase','return','goeat','gosleep','beg','laser','come','play','flee','stalk','hunt','goride'].includes(p.state);
    if(moving){
      if(p.state==='chase'){const tg=cat?yarn:ball;if(!tg||(ball&&tg===ball&&ball.held)){p.state='idle';p.tm=1}else{p.tx=tg.x;p.ty=tg.y}}
      if(p.tgt){const q=p.tgt();if(!q){p.state='idle';p.tm=1;p.tgt=null;p.prey=null}else{p.tx=clamp(q.x,W*.04,W*.96);p.ty=clamp(q.y,FT+(H-FT)*.1,YMAX())}
        if((p.state==='hunt'||p.state==='goride')&&(p.huntT+=dt)>10){p.state='idle';p.tm=1;p.tgt=null;p.prey=null}}
      if(p.state==='stalk'&&p.prey==='ptr'&&(t-pointer.mv<.2||!pointer.in||pointer.y<FT))pounce(p,'😼');
      if(p.state==='play'){const b=p.buddy;p.chaseT+=dt;if(!b||b.state!=='flee'||p.chaseT>9){emote(p,'😮‍💨',1.2);endPair(p.pair,false)}else{p.tx=b.x-sc(p)*.4*Math.sign(b.x-p.x||1);p.ty=b.y}}
      const dx=p.tx-p.x,dy=(p.ty-p.y)*1.4,d=Math.hypot(dx,dy),v=speed(p,p.run||p.state==='laser')*(p.state==='laser'?1.25:p.state==='flee'?.8:p.state==='stalk'?.42:1);
      if(Math.abs(dx)>2)p.face=dx>0?1:-1;
      if(d<Math.max(4,v*dt*1.2)){p.vx=p.vy=0;arrive(p)}else{p.vx=dx/d*v;p.vy=dy/d*v/1.4;p.x+=p.vx*dt;p.y+=p.vy*dt}
    }else{p.vx=p.vy=0;p.tm-=dt;if(p.state==='sleep'){if(p.energy>=99&&!G.focus&&!(isNight()&&!cat&&Math.random()<.995))p.tm=Math.min(p.tm,0);else p.tm=1}
      if(p.state==='eat'){const k=cat?'cat':'dog';G.bowl[k]=Math.max(0,G.bowl[k]-dt*.035);if(p.hunger<6||G.bowl[k]<=0){p.state='idle';p.tm=2;emote(p,'😋')}else p.tm=1}
      if(['tussle','bark','groove','ride','perch','scratch'].includes(p.state))live(p,dt);
      if(p.tm<=0)decide(p)}
    // jump while chasing the laser
    if(p.state==='laser'&&laser&&Math.hypot(p.x-laser.x,p.y-laser.y)<sc(p)*.6&&p.z<=0&&Math.random()<.05)p.jz=sc(p)*1.4;
    if(!p.jz&&p.z>0&&!p.perch&&!p.riding)p.jz=-.01;
    if(p.jz){p.z+=p.jz*dt*4;p.jz-=sc(p)*dt*9;if(p.z<=0){p.z=0;p.jz=0}}
    if(p.state==='sleep'&&Math.random()<dt*.7)parts.push({k:'z',x:p.x+sc(p)*.3*p.face,y:p.y-sc(p)*.55,vy:-14,vx:rnd(4,10),l:2.2,L:2.2,s:rnd(10,16)})}
  function arrive(p){const cat=p.sp==='cat';
    if(p.state==='walk'&&p.then){const n=p.then;p.then=null;p.state=n.st;p.tm=n.tm;if(n.f)n.f(p);if(n.e)emote(p,n.e,1.4);return}
    switch(p.state){
      case 'play':{const b=p.buddy;if(b&&b.state==='flee'){p.state=b.state='tussle';b.vx=b.vy=0;p.tm=b.tm=rnd(1.8,2.8);p.lead=true;b.lead=false;faceTo(p,b);faceTo(b,p);
        if(Math.random()<.5)sfx(cat?'meow':'bark');parts.push({k:'t',ch:'💥',x:(p.x+b.x)/2,y:p.y-sc(p)*.6,vx:0,vy:-20,l:.6,L:.6,s:18})}else endPair(p.pair,false);break}
      case 'flee':{const b=p.buddy;if(b&&b.state==='play'&&b.buddy===p)fleeSpot(p,b);else{p.state='idle';p.tm=1;p.pair=null;p.buddy=null}break}
      case 'stalk':pounce(p,'🐾');break;
      case 'hunt':{const bf=env.bf;if(p.prey==='vac'){p.state='bark';p.tm=rnd(1.5,2.5);p.prey=null;p.tgt=null;break}
        if(bf&&!bf.leave&&bf.h<sc(p)*2.4){p.jz=sc(p)*rnd(1.3,1.8);bf.scare=1.5;emote(p,Math.random()<.3?'😹':'🦋',1.2);p.fun=Math.min(100,p.fun+10);sfx('pop')}
        p.state='idle';p.tm=rnd(.8,1.6);p.tgt=null;p.prey=null;break}
      case 'goride':if(vac&&!vac.leave&&!vac.rider){p.state='ride';p.riding=true;vac.rider=p;p.tm=rnd(8,16);p.tgt=null;emote(p,'😎',1.6)}else{p.state='idle';p.tm=1;p.tgt=null}break;
      case 'goeat':p.state='eat';p.face=1;p.tm=1;break;
      case 'gosleep':p.state='sleep';p.tm=1;if(p.cuddle){emote(p,'💞',1.6);addB(p,p.cuddle,2);hearts(p.x,p.y-sc(p)*.6,2)}else if(p.sunny)emote(p,'☀️',1.6);break;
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


  /* =====================================================================
     v6 · social life, daily routines and room environment
     ===================================================================== */
  // ---- friendship between every pair of pets (saved) ----
  const BK='pawhouse_bond',bond=JSON.parse(localStorage.getItem(BK)||'{}');
  const bkey=(a,b)=>a.id<b.id?a.id+'|'+b.id:b.id+'|'+a.id;
  const getB=(a,b)=>bond[bkey(a,b)]??(a.sp===b.sp?(a.sp==='dog'?72:62):45);
  const addB=(a,b,v)=>{bond[bkey(a,b)]=clamp(getB(a,b)+v,0,100)};
  const FREE=['idle','walk','groom','wag','groove'];
  const isFree=p=>FREE.includes(p.state)&&!p.perch&&!p.pair&&!p.riding;
  const musicOn=()=>{try{return PawMusic.state().playing}catch(e){return false}};
  const floorY=(a,b)=>rnd(FT+(H-FT)*a,Math.max(FT+(H-FT)*a+1,Math.min(YMAX(),FT+(H-FT)*b)));
  const faceTo=(p,q)=>{p.face=q.x>p.x?1:-1};
  const spotFree=s=>!s.by||(s.by.perch!==s&&!(s.by.then&&s.by.then.spot===s));
  function puff(x,y,ch,n=1,s=14){for(let i=0;i<n;i++)parts.push({k:'t',ch:Array.isArray(ch)?pick(ch):ch,x:x+rnd(-10,10),y:y+rnd(-4,4),vx:rnd(-18,18),vy:rnd(-35,-18),l:rnd(.6,1.1),L:1.1,s})}

  function unperch(p){if(p.perch){p.perch.by=null;p.perch=null}if(p.riding){p.riding=false;if(vac&&vac.rider===p)vac.rider=null}}
  function unride(p){unperch(p);p.state='idle';p.tm=rnd(1,2);p.jz=sc(p)*.7;p.y=clamp(p.y+rnd(6,14),FT+(H-FT)*.1,YMAX());emote(p,'😸',1)}
  function goPerch(p,s,e,tm){const x=s.x0!=null?rnd(s.x0,s.x1):s.x;goTo(p,x,FT+(H-FT)*.11,'walk');s.by=p;
    p.then={spot:s,st:'perch',tm:tm||rnd(8,18),f:a=>{a.perch=s;a.pz=Math.max(0,a.y-s.y);a.face=pick([-1,1]);emote(a,e||s.e,1.4)}}}

  // ---- play: tag + play-fighting, several rounds, roles swap ----
  function startPlay(a,b){const pr={a,b,rounds:(rnd(2,4))|0};a.pair=b.pair=pr;a.buddy=b;b.buddy=a;chaseRole(a,b);emote(a,a.sp==='cat'?'😼':'😆',1.2);emote(b,'❗',1)}
  function chaseRole(ch,fl){ch.state='play';ch.run=true;ch.chaseT=0;fl.state='flee';fl.run=true;fleeSpot(fl,ch)}
  function fleeSpot(fl,ch){const away=fl.x>ch.x?1:-1;let x=fl.x+away*rnd(W*.12,W*.3);if(x<W*.06||x>W*.94)x=W*(fl.x>W/2?rnd(.15,.4):rnd(.6,.85));fl.tx=x;fl.ty=floorY(.15,1)}
  function endPair(pr,happy){if(!pr)return;[pr.a,pr.b].forEach(q=>{if(q.pair!==pr)return;q.pair=null;q.buddy=null;q.state=happy&&q.sp==='dog'?'wag':'idle';q.tm=rnd(1.5,3)});
    if(happy){addB(pr.a,pr.b,5);[pr.a,pr.b].forEach(q=>{q.fun=Math.min(100,q.fun+12);emote(q,pick(['💖','😆','🥳']),1.6)})}}

  function greet(a,b){if(Math.hypot(a.x-b.x,a.y-b.y)>sc(a)*2.4){a.state='idle';a.tm=1;return}
    faceTo(a,b);const bd=getB(a,b);
    if(b.state==='sleep'){emote(a,'🤫',1.4);a.tm=1.5;return}
    if(!isFree(b)){emote(a,'🤷',1.2);a.tm=1;return}
    faceTo(b,a);b.state='sniff';b.tm=2.2;b.vx=b.vy=0;
    if(a.sp!==b.sp&&bd<35){const k=a.sp==='cat'?a:b,d=k===a?b:a;emote(k,'😾',1.6);emote(d,'😟',1.4);sfx('hiss');addB(a,b,2);
      goTo(k,clamp(k.x+(k.x>d.x?1:-1)*W*.3,W*.05,W*.95),floorY(.2,1),'zoom',true);return}
    addB(a,b,3);emote(a,bd>70?'💕':bd>50?'😊':'👃',1.6);emote(b,bd>70?'💞':'👃',1.6);if(bd>70)hearts((a.x+b.x)/2,a.y-sc(a)*.9,3)}

  function pounce(p,e){p.jz=sc(p)*rnd(1.1,1.5);p.state='idle';p.tm=rnd(1,2);p.tgt=null;emote(p,e,1.2);p.fun=Math.min(100,p.fun+8);
    const d=p.prey;p.prey=null;if(d&&typeof d==='object'){emote(d,'❗',1.2);if(d.state==='sleep'){d.state='idle';d.tm=1;d.energy=Math.max(d.energy,45)}
      addB(p,d,getB(p,d)>50?2:-2);if(d.sp==='dog'&&d.energy>35&&!d.pair&&d.state!=='eat'&&Math.random()<.55)startPlay(d,p)}}
  function startHunt(p){p.state='hunt';p.run=true;p.huntT=0;p.prey='bug';p.tgt=()=>env.bf&&!env.bf.leave?{x:env.bf.x,y:env.bf.fy}:null;emote(p,'👀',1)}

  // ---- what a pet might do on its own (called from decide) ----
  function social(p){const cat=p.sp==='cat',h=hourNow(),dl=daylight(),others=pets.filter(q=>q!==p);
    if(cat&&env.bf&&!env.bf.leave&&p.energy>25&&Math.random()<.5){startHunt(p);return true}
    if(vac&&!vac.leave){if(!cat&&Math.random()<.35){p.state='bark';p.tm=rnd(2,3);return true}
      if(cat&&!vac.rider&&Math.random()<.25){goRide(p);return true}}
    if(Math.random()<.16){const cand=others.filter(isFree);if(cand.length){
      cand.sort((x,y)=>getB(p,y)-getB(p,x));const b=Math.random()<.7?cand[0]:pick(cand),bd=getB(p,b);
      if(p.energy>40&&b.energy>40&&bd>55&&(p.sp===b.sp||bd>65)){startPlay(p,b);return true}
      goTo(p,b.x-sc(p)*.8*Math.sign(b.x-p.x||1),b.y,'walk');p.then={st:'sniff',tm:2.2,f:a=>greet(a,b)};emote(p,'💬',1);return true}}
    if(cat&&Math.random()<.07){const d=others.find(q=>q.sp==='dog'&&['idle','sleep','eat','groove'].includes(q.state)&&!q.perch);
      if(d){p.state='stalk';p.run=false;p.prey=d;p.tgt=()=>({x:d.x-d.face*sc(d)*.55,y:d.y});emote(p,'👀',1.4);return true}}
    if(cat&&pointer.in&&G.tool==='hand'&&pointer.y>FT&&t-pointer.mv>2.5&&Math.random()<.4&&!pets.some(q=>q.prey==='ptr')){
      p.state='stalk';p.run=false;p.prey='ptr';p.tgt=()=>pointer;emote(p,'👀',1.4);return true}
    if(Math.random()<(cat?.14:.05)){const sp=L.spots.filter(s=>spotFree(s)&&(cat||s.dog));if(sp.length){goPerch(p,pick(sp));return true}}
    if(cat&&L.sunP&&dl>.7&&env.rain<.2&&Math.random()<.12){goTo(p,L.sunP.x+rnd(-20,20),L.sunP.y+rnd(-8,8),'gosleep');p.sunny=true;return true}
    if(musicOn()&&!G.focus&&Math.random()<.2){p.state='groove';p.tm=rnd(4,8);emote(p,'🎵',1.2);return true}
    if(h>=18&&h<23&&Math.random()<.12){goTo(p,L.lamp.x+rnd(W*.06,W*.2),floorY(.3,.6),'walk');p.then={st:'idle',tm:rnd(5,9),e:'🛋️'};return true}
    if(!cat&&Math.random()<.05){goTo(p,L.plant.x-sc(p)*.7,FT+(H-FT)*.12,'walk');p.then={st:'sniff',tm:2.5,e:'🌱',f:a=>a.face=1};return true}
    if(cat&&Math.random()<.07){goTo(p,L.tree.x-sc(p)*.55,FT+(H-FT)*.12,'walk');p.then={st:'scratch',tm:2.6,e:'🐾',f:a=>a.face=1};return true}
    return false}
  function goRide(p){p.state='goride';p.run=true;p.huntT=0;p.tgt=()=>vac&&!vac.leave&&!vac.rider?{x:vac.x,y:vac.y}:null;emote(p,'😼',1)}

  // ---- per-frame life of special states ----
  function live(p,dt){const s=sc(p);
    if(p.state==='tussle'){const b=p.buddy;if(!b||b.state!=='tussle'){p.pair=null;p.state='idle';p.tm=1;return}
      faceTo(p,b);if(p.z<=0&&!p.jz&&Math.random()<dt*2.5)p.jz=s*rnd(.5,1);
      if(Math.random()<dt*2)puff((p.x+b.x)/2,p.y-s*.3,['💨','✨','💢']);
      if(p.tm<=0){if(!p.lead){p.tm=.3;return}const pr=p.pair;if(pr&&--pr.rounds>0&&p.energy>25&&b.energy>25){p.lead=false;chaseRole(b,p)}else endPair(pr,true)}}
    else if(p.state==='bark'){if(vac)p.face=vac.x>p.x?1:-1;if(Math.random()<dt*.7){sfx('bark');emote(p,'❗',.8)}
      if(p.tm<=0&&vac&&!vac.leave&&Math.random()<.6){p.state='hunt';p.run=false;p.huntT=0;p.prey='vac';p.tgt=()=>vac&&{x:vac.x-sc(p)*1.1*(vac.x>p.x?1:-1),y:vac.y}}}
    else if(p.state==='groove'){if(Math.random()<dt*1.1)parts.push({k:'t',ch:pick(['♪','♫','♩']),x:p.x+rnd(-10,10),y:p.y-s*.95,vx:rnd(-12,12),vy:-30,l:1.3,L:1.3,s:rnd(14,19),col:pick(['#7a5af8','#e43b44','#124e89','#3e8948'])});if(!musicOn())p.tm=Math.min(p.tm,.2)}
    else if(p.state==='ride'){if(!vac||vac.leave){unride(p);return}p.x=vac.x;p.y=vac.y+1;p.z=vac.r*.3;p.face=Math.cos(vac.a)>0?1:-1;if(p.tm<=0)unride(p)}
    else if(p.state==='perch'){if(p.tm<=0&&p.energy<85&&Math.random()<.45){p.state='sleep';p.tm=1}}
    else if(p.state==='scratch'){if(Math.random()<dt*4)puff(p.x+p.face*s*.4,p.y-s*.6,'·',1,12)}}

  /* ---------------- environment: weather, sun patch, visitors ---------------- */
  const NOW=new Date(),MON=NOW.getMonth();
  const env={weather:'clear',wT:rnd(90,200),rain:0,snow:0,flash:0,thT:rnd(20,40),rsT:0,evT:rnd(18,30),bird:null,bf:null,
    winter:MON===11||MON<=1,xmas:MON===11||(MON===0&&NOW.getDate()<7),motes:Array.from({length:12},()=>[Math.random(),Math.random(),rnd(0,9)])};
  let vac=null;
  function thunder(){if(G.scene!=='room')return;try{window.PawAmbient&&PawAmbient.play('thunder')}catch(e){}
    pets.filter(p=>p.sp==='dog'&&isFree(p)&&Math.random()<.5).forEach(p=>{const B=L.bedDog;goTo(p,B.x+rnd(-25,25),B.y+rnd(-6,6),'gosleep');emote(p,'😨',1.6)});
    pets.filter(p=>p.sp==='cat'&&p.state==='sleep'&&Math.random()<.4).forEach(p=>emote(p,'🙀',1.2))}
  function stepEnv(dt){
    env.wT-=dt;if(env.wT<=0){const r=Math.random();env.weather=env.weather!=='clear'?'clear':(env.winter?(r<.6?'snow':'rain'):'rain');
      env.wT=env.weather==='clear'?rnd(180,420):rnd(120,280);emit('weather',env.weather)}
    const k=Math.min(1,dt*.15);env.rain+=((env.weather==='rain'?1:0)-env.rain)*k;env.snow+=((env.weather==='snow'?1:0)-env.snow)*k;
    if(env.rain>.6){env.thT-=dt;if(env.thT<=0){env.thT=rnd(30,70);env.flash=1;setTimeout(thunder,rnd(700,1800))}
      if(G.scene==='room'&&(env.rsT-=dt)<=0){env.rsT=rnd(5,8);try{window.PawAmbient&&PawAmbient.play('rain')}catch(e){}}}
    if(env.flash>0)env.flash=Math.max(0,env.flash-dt*2.2);
    if(G.scene!=='room')return;
    if((env.evT-=dt)<=0){env.evT=rnd(28,60);const ev=[];if(!env.bird&&env.rain<.3&&daylight()>.2)ev.push('bird','bird');if(!env.bf)ev.push('bug');if(!vac&&!G.focus&&daylight()>.3)ev.push('vacuum');if(ev.length)spawn(pick(ev))}
    stepBird(dt);stepBug(dt);stepVac(dt)}
  function spawn(k){
    if(k==='bird'){const d=Math.random()<.5?1:-1;env.bird={ph:'in',t:0,d,x:d>0?-.1:1.1,lx:rnd(.25,.75),hy:0,peck:0,stay:rnd(10,16),col:pick([['#8a6a4a','#e8d8c0'],['#4a78d0','#f0a060'],['#c8302a','#a82820'],['#6a5a50','#e07040']])}}
    else if(k==='bug'){const night=isNight(),fy=FT+(H-FT)*.15;env.bf={x:L.win.x,fy,h:fy-(L.win.y+L.win.h*.5),t:0,rt:0,life:rnd(22,35),scare:0,leave:false,reacted:false,
      moth:night,col:night?'#d8cfb8':pick(['#ffb347','#7ec8ff','#ff8fc8','#fff07a'])}}
    else if(k==='vacuum'){vac={x:W+40,y:floorY(.35,1),r:clamp(W*.028,20,34),a:Math.PI,life:rnd(35,50),leave:false,rider:null,bumpT:0};vacWay();
      pets.forEach(p=>{if(!isFree(p))return;if(p.sp==='dog'&&Math.random()<.75){p.state='bark';p.tm=rnd(2.5,4);emote(p,'❗',1)}
        else if(p.sp==='cat'){if(!pets.some(q=>q.state==='goride')&&Math.random()<.45)setTimeout(()=>{if(isFree(p)&&vac&&!vac.rider)goRide(p)},rnd(2000,5000));else if(Math.random()<.3){emote(p,'🙀',1.2);goTo(p,clamp(p.x+(p.x>W/2?1:-1)*W*.25,W*.05,W*.95),floorY(.2,1),'zoom',true)}}})}
    emit('env',k)}
  // a small bird visits the window ledge outside
  function stepBird(dt){const b=env.bird;if(!b)return;b.t+=dt;
    if(b.ph==='in'){b.x+=(b.lx-b.x)*Math.min(1,dt*1.4)+b.d*dt*.02;b.hy=Math.max(0,(Math.abs(b.lx-b.x))*1.2);if(Math.abs(b.lx-b.x)<.01){b.ph='sit';b.t=0;birdReact()}}
    else if(b.ph==='sit'){if(Math.random()<dt*.8)b.peck=.35;if(b.peck>0)b.peck-=dt;if(Math.random()<dt*.25){b.d*=-1}
      const s=L.spots[0];if(s.by&&s.by.perch===s){if((b.chat=(b.chat||0)+dt)>2.5){b.chat=-rnd(2,4);sfx('chirp');emote(s.by,pick(['😺','👀','😻']),1.2)}if(b.t>6)b.stay=Math.min(b.stay,b.t+1)}
      if(b.t>b.stay){b.ph='out';b.t=0;b.d=Math.random()<.5?1:-1}}
    else{b.x+=b.d*dt*.5;b.hy+=dt*.9;if(b.t>3)env.bird=null}}
  function birdReact(){pets.filter(p=>p.sp==='cat'&&(isFree(p)||(p.state==='sleep'&&!p.perch&&Math.random()<.3))).forEach(p=>{if(Math.random()>.7)return;const s=L.spots[0];
    if(spotFree(s))goPerch(p,s,'👀',rnd(10,16));else{goTo(p,L.win.x+rnd(-L.win.w*.35,L.win.w*.35),FT+(H-FT)*.13,'walk');p.then={st:'idle',tm:rnd(5,8),e:'👀'}}})}
  function drawBird(x,y,w,h){const b=env.bird;if(!b)return;const u=Math.max(2,Math.round(h/50)),bx=Math.round(x+b.x*w),by=Math.round(y+h-2-b.hy*h*.5-(b.ph==='out'?b.t*h*.25:0)),d=b.d;
    const R=(dx,dy,ww,hh,col)=>{c.fillStyle=col;c.fillRect(bx+(d>0?dx:-dx-ww)*u,by+dy*u,ww*u,hh*u)};const fly=b.ph!=='sit',fl=Math.sin(b.t*22)>0,pk=b.peck>0?1:0;
    if(!fly){R(-1,-1,1,1,'#5a3a2a');R(1,-1,1,1,'#5a3a2a')}
    R(-3,-4,2,1,b.col[0]);R(-2,-5+(fly?0:0),5,3,b.col[0]);R(-1,-3,3,1,b.col[1]);R(2,-6+pk,2,2,b.col[0]);R(4,-5+pk,1,1,'#f0b030');R(3,-6+pk,1,1,'#1a1010');
    if(fly)R(-1,fl?-7:-3,3,fl?2:1,b.col[0])}
  // a butterfly (day) or a moth (night, drawn to the lamp) flutters around the room
  function stepBug(dt){const b=env.bf;if(!b)return;b.t+=dt;b.life-=dt;if(b.life<=0)b.leave=true;if(b.scare>0)b.scare-=dt;
    if((b.rt-=dt)<=0){b.rt=rnd(1.5,3.5);
      if(b.leave){b.tx=L.win.x;b.tfy=FT+(H-FT)*.15;b.th=b.tfy-(L.win.y+L.win.h*.4)}
      else if(b.moth&&lampOn()&&Math.random()<.6){b.tx=L.lamp.x+rnd(-12,26);b.tfy=FT+(H-FT)*.1;b.th=b.tfy-(L.lamp.y-FT*.55+8)+rnd(-8,8)}
      else{b.tx=rnd(W*.1,W*.9);b.tfy=floorY(.15,1);b.th=rnd(30,Math.max(40,b.tfy-H*.22))}}
    if(b.scare>0)b.th=Math.max(b.th,b.h+50);
    b.x+=(b.tx-b.x)*Math.min(1,dt*.6)+Math.sin(b.t*3.1)*dt*22;b.fy+=(b.tfy-b.fy)*Math.min(1,dt*.5);b.h+=(b.th-b.h)*Math.min(1,dt*(b.scare>0?2.2:.6))+Math.sin(b.t*5.3)*dt*16;
    if(!b.reacted&&b.t>2){b.reacted=true;pets.filter(p=>p.sp==='cat'&&isFree(p)&&p.energy>25&&Math.random()<.55).slice(0,2).forEach(startHunt)}
    if(b.leave&&(Math.hypot(b.x-b.tx,b.fy-b.tfy)<25||b.life<-14))env.bf=null}
  function drawBug(){const b=env.bf;if(!b)return;const u=clamp(W*.005,3,6),y=b.fy-b.h,f=Math.abs(Math.sin(b.t*(b.moth?26:16)));
    c.fillStyle='rgba(40,30,20,.12)';c.beginPath();c.ellipse(b.x,b.fy,u*1.6,u*.4,0,0,TAU);c.fill();
    c.fillStyle=b.col;[-1,1].forEach(s=>{c.beginPath();c.ellipse(b.x+s*u*f*.9,y-u*.3,u*f+.6,u*1.1,s*.4,0,TAU);c.fill();c.beginPath();c.ellipse(b.x+s*u*f*.6,y+u*.6,u*f*.7+.5,u*.7,s*.3,0,TAU);c.fill()});
    c.fillStyle='#3e2731';c.fillRect(b.x-.8,y-u,1.6,u*2.2)}
  // a robot vacuum wanders the floor: dogs bark at it, a cat may hitch a ride
  function vacWay(){vac.tx=rnd(W*.08,W*.92);vac.ty=floorY(.25,1)}
  function stepVac(dt){if(!vac)return;const v=vac;v.life-=dt;if(v.bumpT>0)v.bumpT-=dt;
    if(v.life<=0&&!v.leave){v.leave=true;v.tx=W+90;v.ty=v.y;if(v.rider)unride(v.rider)}
    const ta=Math.atan2((v.ty-v.y)*1.6,v.tx-v.x);let da=ta-v.a;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;v.a+=da*Math.min(1,dt*2.5);
    const sp=clamp(W*.06,40,90);v.x+=Math.cos(v.a)*sp*dt;v.y=clamp(v.y+Math.sin(v.a)*sp*dt*.6,FT+(H-FT)*.15,YMAX());
    if(!v.leave&&Math.hypot(v.tx-v.x,v.ty-v.y)<v.r)vacWay();
    if(!v.leave&&v.bumpT<=0)for(const p of pets){if(p===v.rider)continue;const dx=p.x-v.x,dy=(p.y-v.y)*1.6;if(Math.hypot(dx,dy)<v.r+sc(p)*.3&&Math.cos(v.a)*dx+Math.sin(v.a)*dy>0){
      v.bumpT=1.5;v.a+=Math.PI*.8;vacWay();emote(p,p.state==='sleep'?'😴':pick(['😳','😾','🙄']),1.3);if(p.sp==='cat'&&p.state!=='sleep'&&!p.perch&&Math.random()<.5)p.jz=sc(p)*1.2;break}}
    if(v.leave&&v.x>W+70)vac=null}
  function drawVac(){const v=vac,r=v.r,ry=r*.45,hh=r*.3,x=v.x,y=v.y;const E=(cx,cy,a,b,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(cx,cy,a,b,0,0,TAU);c.fill()};
    E(x,y+2,r*1.1,ry*1.1,'rgba(40,30,20,.22)');E(x,y,r,ry,'#24262f');c.fillRect(x-r,y-hh,r*2,hh);E(x,y-hh,r,ry,'#4b5163');E(x,y-hh,r*.74,ry*.74,'#5d6579');
    const ca=Math.cos(v.a),sa=Math.sin(v.a);E(x-ca*r*.1,y-hh-sa*ry*.1,r*.2,ry*.2,'#9aa3b5');E(x+ca*r*.55,y-hh+sa*ry*.55,2.6,2,(t*2|0)%2?'#63c74d':'#2f6b2a');
    const bx=x+Math.cos(v.a+.7)*r*.92,by=y+Math.sin(v.a+.7)*ry*.92;c.strokeStyle='#c9ccd6';c.lineWidth=1.2;c.beginPath();for(let i=0;i<3;i++){const q=t*18+i*2.09;c.moveTo(bx,by);c.lineTo(bx+Math.cos(q)*r*.28,by+Math.sin(q)*r*.12)}c.stroke()}
  // warm sun patch on the floor that moves with the time of day
  function sunPatch(){const Wn=L.win,u=clamp((hourNow()-7)/10,0,1);return{x:Wn.x+(.5-u)*W*.36,y:FT+(H-FT)*.34,w:Wn.w*.7,h:(H-FT)*.22,sk:(.5-u)*W*.12}}
  function drawSun(){const k=daylight()*(1-env.rain)*(1-env.snow*.6);if(k<.08||G.light==='night'){L.sunP=null;return}
    const S=sunPatch(),Wn=L.win;L.sunP=S;const x0=S.x-S.w/2,y0=S.y-S.h/2;
    c.save();c.globalAlpha=.06*k;c.fillStyle='#fff3c4';c.beginPath();c.moveTo(Wn.x-Wn.w/2,Wn.y+Wn.h);c.lineTo(Wn.x+Wn.w/2,Wn.y+Wn.h);c.lineTo(x0+S.w+S.sk,y0+S.h);c.lineTo(x0+S.sk,y0+S.h);c.closePath();c.fill();
    c.globalAlpha=.22*k;c.fillStyle='#ffe9a6';c.beginPath();c.moveTo(x0+S.sk*.3,y0);c.lineTo(x0+S.w+S.sk*.3,y0);c.lineTo(x0+S.w+S.sk,y0+S.h);c.lineTo(x0+S.sk,y0+S.h);c.closePath();c.fill();
    c.globalAlpha=.1*k;c.fillStyle='#b98a4a';c.fillRect(x0+S.w*.48+S.sk*.65,y0,S.w*.04,S.h);c.fillRect(x0+S.sk*.65,y0+S.h*.48,S.w,S.h*.05);
    c.globalAlpha=.7*k;c.fillStyle='#fff8dc';for(const m of env.motes){const mx=lerp(Wn.x-Wn.w/2,x0+S.sk,m[1])+m[0]*S.w+Math.sin(t*.3+m[2])*10,my=lerp(Wn.y+Wn.h,y0+S.h,m[1]);m[1]=(m[1]+fdt*.012)%1;c.fillRect(mx,my-Math.sin(t*.5+m[2])*8,2,2)}
    c.restore()}
  // fairy lights in December
  function drawLights(){if(!env.xmas)return;const n=36,sw=3,night=1-daylight();c.strokeStyle='#3e5a3a';c.lineWidth=1.5;c.beginPath();
    const P=i=>{const u=i/n,x=u*W,f=(u*sw)%1;return[x,H*.025+Math.sin(f*Math.PI)*H*.035]};for(let i=0;i<=n;i++){const[x,y]=P(i);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
    const C=['#ff4d5e','#ffd84d','#4dd2ff','#7dff6a','#ff8fe0'];for(let i=1;i<n;i++){const[x,y]=P(i),on=.55+.45*Math.sin(t*1.6+i*1.7);
      if(night>.2){c.globalAlpha=.25*on*night;c.fillStyle=C[i%5];c.beginPath();c.arc(x,y+4,9,0,TAU);c.fill()}
      c.globalAlpha=.5+.5*on;c.fillStyle=C[i%5];c.beginPath();c.ellipse(x,y+4,2.6,3.6,0,0,TAU);c.fill()}c.globalAlpha=1}
  // weather on the window glass
  function drawWeather(x,y,w,h){if(env.winter){c.fillStyle='rgba(245,248,255,.9)';for(let i=0;i<7;i++){const bw=w/7,bh=h*(.18+((i*37)%5)*.04);c.fillRect(x+i*bw,y+h-bh-2,bw-3,3)}}
    drawBird(x,y,w,h);const m=Math.max(env.rain,env.snow*.6);if(m>.02){c.fillStyle=`rgba(70,80,100,${.38*m})`;c.fillRect(x,y,w,h)}
    if(env.rain>.02){c.strokeStyle=`rgba(215,228,255,${.75*env.rain})`;c.lineWidth=1.6;c.beginPath();const N=(46*env.rain)|0;
      for(let i=0;i<N;i++){const fx=(i*.618)%1,sp=.8+((i*.37)%1)*.7,py=y+((t*sp*1.3+i*.137)%1)*h;c.moveTo(x+fx*w,py);c.lineTo(x+fx*w-3,py+10)}c.stroke()}
    if(env.snow>.02){c.fillStyle=`rgba(255,255,255,${.9*env.snow})`;const N=(50*env.snow)|0;for(let i=0;i<N;i++){const fx=(i*.618)%1,sp=.6+((i*.41)%1)*.8,py=y+((t*.1*sp+i*.173)%1)*h;c.fillRect(x+fx*w+Math.sin(t+i)*6,py,2+(i%3===0),2+(i%3===0))}}
    if(env.flash>0){c.fillStyle=`rgba(235,240,255,${.7*env.flash})`;c.fillRect(x,y,w,h)}}

  /* ---------------- performance / quality ---------------- */
  const QP={high:{fps:60,ss:2,bias:0},eco:{fps:20,ss:1.25,bias:1},auto:[{fps:30,ss:2,bias:0},{fps:30,ss:1.5,bias:0},{fps:20,ss:1.25,bias:1}]};
  const Q={mode:localStorage.getItem('pawhouse_q')||'auto',lvl:0,fps:30,ss:2,ms:0,real:0};
  function qp(){return Q.mode==='auto'?QP.auto[Q.lvl]:QP[Q.mode]||QP.auto[0]}
  function applyQ(re){const q=qp();Q.fps=q.fps;Q.ss=q.ss;PawPixel.bias=q.bias;if(re)resize();emit('quality',Q)}
  let ema=8,tuneT=0,fc=0,fcT=0,slow=0;
  function tune(cost,dt){ema=ema*.9+cost*.1;Q.ms=ema;fc++;fcT+=dt;if(fcT>=1){Q.real=Math.round(fc/fcT);fc=0;fcT=0}
    if(Q.mode!=='auto'||(tuneT+=dt)<3)return;tuneT=0;const budget=1000/Q.fps;
    if(ema>budget*.55||(Q.real&&Q.real<Q.fps*.7&&!document.hidden)){if(++slow>=2&&Q.lvl<2){Q.lvl++;slow=0;applyQ(true)}}else slow=0}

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
  function petIt(p){const cat=p.sp==='cat';const was=p.state;if(p.pair)endPair(p.pair,false);p.fun=Math.min(100,p.fun+18);p.state='petted';p.tm=2.2;p.vx=p.vy=0;hearts(p.x,p.y-sc(p)*.8,7);
    sfx(cat?(was==='sleep'||Math.random()<.5?'purr':'meow'):'bark');emote(p,was==='sleep'?'😪':(cat?'😽':'🥰'),1.6);emit('pet',p)}
  view.addEventListener('pointerdown',e=>{if(G.scene!=='room')return;const x=e.clientX,y=e.clientY;if(G.tool==='hand'){const p=hit(x,y);if(p)petIt(p);else if(y>FT){parts.push({k:'t',ch:'✨',x,y,vx:0,vy:-30,l:.7,L:.7,s:16})}}
    else if(G.tool==='ball'){if(y>FT*.8)throwBall(x,Math.max(y,FT+10))}
    else if(G.tool==='yarn'){if(y>FT*.8)dropYarn(x,Math.max(y,FT+10))}});
  view.addEventListener('pointermove',e=>{if(G.scene!=='room'){view.style.cursor='default';return}pointer={x:e.clientX,y:e.clientY,in:true,mv:t};if(G.tool==='laser'&&e.clientY>FT-20)laser={x:e.clientX,y:Math.max(e.clientY,FT)};else laser=null;
    view.style.cursor=G.tool==='hand'?(hit(e.clientX,e.clientY)?'grab':'default'):G.tool==='laser'?'none':'crosshair'});
  view.addEventListener('pointerleave',()=>{pointer.in=false;laser=null});

  /* ---------------- main loop ---------------- */
  let last=performance.now(),acc=0,saveT=0,lastDraw=0,fdt=0;
  function frame(now){requestAnimationFrame(frame);
    const fps=G.focus?Math.min(Q.fps,24):Q.fps;if(now-lastDraw<1000/fps-2)return;lastDraw=now;   // perf: frame cap
    const t0=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;fdt=dt;
    pets.forEach(p=>step(p,dt));stepBall(dt);stepYarn(dt);stepEnv(dt);
    if(G.scene!=='room'){PawScenes.draw(PawPixel.lc,t,dt,G.focus);PawPixel.present(view,vc,null,W,H,'rich')}
    else{
      c=rc;c.drawImage(bg,0,0,W,H);drawWindow();drawClock();drawBowls();drawSun();
      const objs=pets.map(p=>({y:p.y,d:()=>drawPet(p)}));if(ball&&!ball.held)objs.push({y:ball.y,d:drawBall});if(yarn)objs.push({y:yarn.y,d:drawYarn});if(vac)objs.push({y:vac.y,d:drawVac});
      objs.sort((a,b)=>a.y-b.y).forEach(o=>o.d());drawBug();
      // night lighting
      const dl=daylight();if(dl<1){c.fillStyle=`rgba(20,24,60,${(1-dl)*(lampOn()?.32:.5)})`;c.fillRect(0,0,W,H)}
      if(env.rain>.05||env.snow>.05){c.fillStyle=`rgba(40,50,80,${.12*Math.max(env.rain,env.snow*.6)})`;c.fillRect(0,0,W,H)}
      if(env.flash>0){c.fillStyle=`rgba(225,232,255,${.16*env.flash})`;c.fillRect(0,0,W,H)}
      if(G.focus){c.fillStyle='rgba(30,25,45,.18)';c.fillRect(0,0,W,H)}
      drawLampHead();drawLights();drawLaser();
      PawPixel.present(view,vc,cv,W,H);
      // crisp overlay (emotes, names, particles) drawn on the real screen
      c=vc;vc.imageSmoothingEnabled=false;pets.forEach(drawEmote);drawParts(dt);drawHover();c=rc}
    if((saveT+=dt)>5){saveT=0;persist()}
    acc+=dt;if(acc>.5){acc=0;emit('tick')}
    tune(performance.now()-t0,dt)}
  function persist(){const o={scene:G.scene,light:G.light,lamp:G.lamp,sfx:G.sfx,bowlCat:G.bowl.cat,bowlDog:G.bowl.dog};pets.forEach(p=>{o[p.id+'_h']=p.hunger;o[p.id+'_f']=p.fun;o[p.id+'_e']=p.energy});try{localStorage.setItem(KEY,JSON.stringify(o));localStorage.setItem(BK,JSON.stringify(bond))}catch(e){}}
  addEventListener('resize',resize);addEventListener('beforeunload',persist);
  applyQ(false);resize();requestAnimationFrame(frame);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)persist();last=performance.now()});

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
    mood(p){const MM={play:'🏃 Playing tag',flee:'🏃 Running away!',tussle:'🤼 Play-fighting',sniff:'👃 Sniffing',stalk:'🐾 Stalking…',groove:'🎵 Vibing to the music',
        ride:'🤖 Riding the vacuum',bark:'🐕 Barking at the vacuum',goride:'🤖 Chasing the vacuum',scratch:'🐾 Scratching the post',stretch:'🥱 Stretching',hunt:p.prey==='vac'?'🤖 Following the vacuum':'🦋 Hunting a bug'};
      if(p.state==='sleep'&&p.sunny)return'☀️ Sunbathing';if(p.state==='sleep'&&p.perch)return'💤 Napping '+p.perch.name;if(p.state==='sleep'&&p.cuddle)return'💞 Cuddling '+p.cuddle.name;
      if(p.state==='perch')return(p.perch&&p.perch.id==='sill'&&env.bird?'👀 Watching a bird':'😌 Sitting '+(p.perch?p.perch.name:'up high'));if(MM[p.state])return MM[p.state];
      if(p.state==='sleep')return'💤 Sleeping';if(p.state==='gosleep')return'🥱 Heading to bed';if(p.state==='eat'||p.state==='goeat')return'🍖 Eating';if(p.state==='laser')return'🔴 Chasing the laser';
      if(p.state==='chase'||p.state==='return')return p.sp==='cat'?'🧶 Playing with yarn':'🎾 Playing ball';if(p.state==='petted')return'🥰 Being petted';if(p.state==='zoom')return'⚡ Zoomies';
      if(p.hunger>70)return'🍽️ Hungry';if(p.energy<25)return'🥱 Sleepy';if(p.fun<30)return'😿 Bored';if(p.state==='groom')return'👅 Grooming';if(p.state==='walk')return'🐾 Strolling';return p.fun>70?'😊 Happy':'🙂 Relaxed'},
    on(f){hooks.push(f)},
    // v6
    Q,quality(m){Q.mode=m;Q.lvl=0;try{localStorage.setItem('pawhouse_q',m)}catch(e){}applyQ(true)},
    env,weather(w){env.weather=w;env.wT=w==='clear'?rnd(180,420):rnd(120,280);emit('weather',w)},
    event(k){if(k==='bird'&&!env.bird)spawn('bird');else if(k==='bug'&&!env.bf)spawn('bug');else if(k==='vacuum'&&!vac)spawn('vacuum')},
    bond:(a,b)=>getB(pets.find(p=>p.id===a),pets.find(p=>p.id===b)),
    bestFriend(p){let best=null,v=-1;pets.forEach(q=>{if(q!==p&&getB(p,q)>v){v=getB(p,q);best=q}});return best&&{pet:best,v:Math.round(v)}},
    snapshot(){return view}};
})();

