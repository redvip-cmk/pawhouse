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

