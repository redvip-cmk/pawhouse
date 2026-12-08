/* =====================================================================
   PawHouse · Pet outings (v7)
   The five house pets visit the outdoor scenes and live a little there:
   picnics, strolls, campfires, moon-gazing, boating, fishing, snowmen…
   - One "outing" at a time per scene, shuffled, with quiet gaps between
   - Pure pixel sprites on the low-res scene canvas (cheap to draw)
   - Night scenes tint the pets; lanterns and fires add a warm glow
   v8: people live here too — pets only appear with a reason
   ===================================================================== */
(function(){
  const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[(Math.random()*a.length)|0],clamp=(x,a,b)=>x<a?a:x>b?b:x;
  let g=null,w=1,h=1,T=0,S=2,G0=null,lc=null,GL=[];   // drawn on a small canvas, then scaled up S× (chunkier, cheaper)
  const X=f=>Math.round(f*w),Y=f=>Math.round(f*h);

  /* ---------------- sprites (facing right, anchored bottom-centre) ---------------- */
  const F=s=>{const r=s.trim().split('\n').map(x=>x.trim());const W=Math.max(...r.map(x=>x.length));return r.map(x=>x.padEnd(W,'.'))};
  const SP={cat:{
    walk:[F(`
..........a..a
..........aaaa
t.........aaea
.t........aaan
..taaaaaaaab..
...aaaaaaaab..
...aaaaaaaa...
...a..a..a..a.`),F(`
..........a..a
..........aaaa
t.........aaea
.t........aaan
..taaaaaaaab..
...aaaaaaaab..
...aaaaaaaa...
....a.a...a.a.`)],
    sit:[F(`
......a..a
......aaaa
......aaea
......aaan
.....aabb.
t...aaabb.
.t..aaaab.
..taaaaab.
...aa.aa..`),F(`
......a..a
......aaaa
......aaea
......aaan
.....aabb.
....aaabb.
tt..aaaab.
..taaaaab.
...aa.aa..`)],
    eat:[F(`
.............
t............
.t.aaaaaaa...
..taaaaaaaaa.
...aaaaaaa.aa
...aaaaaaa.ae
...a..a....an`),F(`
.............
t............
.t.aaaaaaa...
..taaaaaaaa..
...aaaaaaaaaa
...aaaaaaa.ae
...a..a....an`)],
    back:[F(`
a...a..
aa.aa..
aaaaa..
aaaaa..
.aaa...
aaaaa..
aaaaa.t
aaaaa.t
.aaaaat`),F(`
a...a..
aa.aa..
aaaaa..
aaaaa..
.aaa...
aaaaa..
aaaaa..
aaaaa.t
.aaaatt`)],
    lie:[F(`
.........a..a
.........aaaa
t........aaea
.taaaaaaaaaan
..aaaaaaaabb.`)],
    sleep:[F(`
...aaaa...
.aaaaaaaa.
taaaaaaaab
taaaaaaaab`),F(`
..........
.aaaaaaaa.
taaaaaaaab
taaaaaaaab`)]},
   dog:{
    walk:[F(`
...........a.a.
..........aaaa.
t.........aaeaa
tt........aaaan
.taaaaaaaaab...
..aaaaaaaaab...
..aaaaaaaaa....
..a..a...a..a..`),F(`
...........a.a.
..........aaaa.
t.........aaeaa
tt........aaaan
.taaaaaaaaab...
..aaaaaaaaab...
..aaaaaaaaa....
...a.a....a.a..`)],
    sit:[F(`
.......a.a..
......aaaa..
......aaeaa.
......aaaan.
.....aabb...
tt..aaabb...
.t.aaaabb...
..aaaaaab...
..aa.aa.....`),F(`
.......a.a..
......aaaa..
......aaeaa.
......aaaan.
.....aabb...
t...aaabb...
tt.aaaabb...
..aaaaaab...
..aa.aa.....`)],
    eat:[F(`
..............
tt............
.taaaaaaaa....
..aaaaaaaaaa..
..aaaaaaaa.aa.
..aaaaaaaa.aea
..a..a.....aan`),F(`
..............
tt............
.taaaaaaaa....
..aaaaaaaaa...
..aaaaaaaaaaa.
..aaaaaaaa.aea
..a..a.....aan`)],
    back:[F(`
a....a.
aa..aa.
aaaaaa.
aaaaaa.
.aaaa..
aaaaaa.
aaaaaatt
aaaaaa.t
.aaaa...`),F(`
a....a.
aa..aa.
aaaaaa.
aaaaaa.
.aaaa..
aaaaaa.
aaaaaa.t
aaaaaatt
.aaaa...`)],
    lie:[F(`
..........a.a.
.........aaaa.
tt.......aaeaa
.taaaaaaaaaaan
..aaaaaaaabb..`)],
    sleep:[F(`
...aaaaa...
.aaaaaaaaa.
taaaaaaaaab
taaaaaaaaab`),F(`
...........
.aaaaaaaaa.
taaaaaaaaab
taaaaaaaaab`)]}};
  // the dog's run uses the walk frames faster; 'wag' = sit with the tail flicking
  SP.cat.run=SP.cat.walk;SP.dog.run=SP.dog.walk;SP.cat.wag=SP.cat.sit;SP.dog.wag=SP.dog.sit;
  // people (facing right): h hair, s skin, c shirt/coat, p trousers, k shoes
  SP.human={stand:[F(`
..hhh...
.hhhhh..
.hhsss..
..ssss..
...ss...
..cccc..
.cccccc.
.cccccc.
.s.cc.s.
..pppp..
..pp.pp.
..pp.pp.
..kk.kk.`)],walk:[F(`
..hhh...
.hhhhh..
.hhsss..
..ssss..
...ss...
..cccc..
.cccccc.
.cccccc.
.s.cc.s.
..pppp..
..pp.pp.
.pp...pp
.kk...kk`),F(`
..hhh...
.hhhhh..
.hhsss..
..ssss..
...ss...
..cccc..
..cccc..
..cccc..
..scc...
..pppp..
...pp...
...pp...
...kk...`)],sit:[F(`
..hhh....
.hhhhh...
.hhsss...
..ssss...
...ss....
..cccc...
.ccccccs.
.cccc....
.ppppppp.
.pppppppk`)],back:[F(`
..hhhh..
.hhhhhh.
.hhhhhh.
..hhhh..
...ss...
.cccccc.
cccccccc
cccccccc
.pppppp.
.pppppp.`)],bend:[F(`
........
.....hhh
....hhhhs
..ccccss.
.cccccs..
.cccc.s..
..ccc....
..pppp...
..pp.pp..
..pp.pp..
..kk.kk..`),F(`
........
........
.....hhh
..cchhhhs
.ccccss..
.cccc.s..
..ccc....
..pppp...
..pp.pp..
..pp.pp..
..kk.kk..`)]};
  SP.human.run=SP.human.walk;SP.human.wag=SP.human.stand;SP.human.lie=SP.human.sit;SP.human.sleep=SP.human.sit;SP.human.eat=SP.human.bend;
  const shrink=(fr,drop)=>fr.map(f=>f.filter((_,i)=>!drop.includes(i)));
  SP.kid={};for(const k in SP.human){const fr=SP.human[k],n=fr[0].length;SP.kid[k]=shrink(fr,n>=13?[4,7,10]:n>=11?[6,9]:[6])}
  const SKIN=['#f2d0b0','#e8b890','#c8946a','#8a5a3a'],HAIR=['#2a1e1a','#4a3020','#8a5a30','#d8b060','#1a1a22','#b8b8c0'];
  const LOOKS={any:()=>({c:pick(['#4a78d0','#e45a5a','#63c74d','#feae34','#b06ad0','#f4f0e8','#3e8948']),p:pick(['#3a4a6a','#5a4a3a','#2a2a3a','#8a7a5a'])}),
    farmer:()=>({c:pick(['#c8783a','#6a8ac8','#8a5a3a']),p:'#4a5a8a',hat:'straw'}),hiker:()=>({c:pick(['#e45a5a','#3e8948','#feae34']),p:'#4a4a3a',bag:1}),
    winter:()=>({c:pick(['#c83a3a','#3a5aa8','#4a6a4a']),p:'#2a2a3a',hat:'beanie',scarf:'#f4f0e8'}),pj:()=>({c:pick(['#7a8ac8','#c8a0c8','#8ab0a0']),p:null}),
    rain:()=>({c:pick(['#f0c030','#3a6a4a','#5a6a8a']),p:'#2a2a3a',hat:'rain'}),kid:()=>({c:pick(['#e45a5a','#feae34','#4a78d0','#ff8fc8']),p:pick(['#3a4a6a','#4a78d0'])})};
  let lookN=0;function look(kind){const o=(LOOKS[kind]||LOOKS.any)(),L={id:'h'+(lookN++),col:{h:pick(HAIR),s:pick(SKIN),c:o.c,p:o.p||o.c,k:'#2a1e1a'}};
    if(kind==='pj'||kind==='winter')L.col.k='#5a4a4a';Object.assign(L,o);delete L.c;delete L.p;return L}
  const PETS={
    mango:{sp:'cat',name:'Mango',p:{a:'#e8964e',b:'#fff1dd',e:'#2a1a18',n:'#e07a7a',t:'#c8702e'}},
    inky:{sp:'cat',name:'Inky',p:{a:'#33323e',b:'#fbf8f2',e:'#e9c94a',n:'#e07a7a',t:'#33323e'}},
    smokey:{sp:'cat',name:'Smokey',p:{a:'#9aa3b5',b:'#eef1f7',e:'#2a2a3a',n:'#e08a9a',t:'#7f889c'}},
    butter:{sp:'dog',name:'Butter',p:{a:'#e3a05a',b:'#fff4e6',e:'#2a1a14',n:'#2a1a14',t:'#fff4e6'}},
    peanut:{sp:'dog',name:'Peanut',p:{a:'#e9b47a',b:'#fffaf2',e:'#2a1a14',n:'#2a1a14',t:'#cf9257'}}};

  /* ---------------- colour helpers & lighting ---------------- */
  const hex=c=>{const n=parseInt(c.slice(1),16);return[n>>16,(n>>8)&255,n&255]};
  const mix=(a,b,k)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
  const LIGHT={beach:['#ff9a60',.12],cliff:['#3a1e48',.42],forest:['#b8d8b0',.08],stars:['#0c1030',.55],aurora:['#0e2a38',.45],field:['#ff9050',.14],
    flowers:['#ffffff',0],sakura:['#ffc8d8',.06],rain:['#2a3444',.38],snow:['#1a2448',.42],lake:['#7a4a7a',.22],desert:['#2e2048',.45],falls:['#0c1c2c',.5]};
  let pcache={},lightKey='';
  function pal(id,warm,lk){const L=LIGHT[cur]||['#000000',0],k=warm?L[1]*.35:L[1],key=(lk?lk.id:id)+(warm?'w':'');
    if(lightKey!==cur){pcache={};lightKey=cur}if(pcache[key])return pcache[key];
    const o={},src=lk?lk.col:PETS[id].p;for(const c in src)o[c]=mix(src[c],L[0],k);if(!o.t)o.t=o.a;return pcache[key]=o}
  const shade=c=>{const L=LIGHT[cur]||['#000000',0];return mix(c,L[0],L[1])};

  /* ---------------- drawing primitives ---------------- */
  const R=(x,y,ww,hh,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(ww)),Math.max(1,Math.round(hh)))};
  function drawMap(map,x,y,p,flip,al){const H=map.length,W=map[0].length,x0=Math.round(x-W/2),y0=Math.round(y-H);g.globalAlpha=al;
    for(let j=0;j<H;j++){const row=map[j];for(let i=0;i<W;i++){const ch=row[flip?W-1-i:i];if(ch!=='.'){g.fillStyle=p[ch]||p.a;g.fillRect(x0+i,y0+j,1,1)}}}g.globalAlpha=1}
  function glow(x,y,r,col,a){GL.push([x,y,r,col,a])}
  function glowNow(x,y,r,col,a){const gr=g.createRadialGradient(x,y,0,x,y,r);const[cr,cg,cb]=hex(col);gr.addColorStop(0,`rgba(${cr},${cg},${cb},${a})`);gr.addColorStop(1,`rgba(${cr},${cg},${cb},0)`);
    g.globalCompositeOperation='screen';g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.globalCompositeOperation='source-over'}
  const line=(x0,y0,x1,y1,c,a=1)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=1;g.beginPath();g.moveTo(Math.round(x0)+.5,Math.round(y0)+.5);g.lineTo(Math.round(x1)+.5,Math.round(y1)+.5);g.stroke();g.globalAlpha=1};

  /* ---------------- particles ---------------- */
  let FX=[];
  function fx(k,x,y,n=1){for(let i=0;i<n;i++){const o={k,x:x+rnd(-1.5,1.5),y,vx:rnd(-2,2),vy:-rnd(4,7),l:0,L:rnd(1.4,2.2)};
      if(k==='crumb'||k==='splash'||k==='sand'||k==='snow'||k==='spark'){o.vx=rnd(-7,7);o.vy=-rnd(6,14);o.L=rnd(.5,.9);o.grav=1}
      if(k==='steam'){o.vx=rnd(-.8,.8);o.vy=-rnd(2.5,4);o.L=rnd(1.5,2.5)}
      if(k==='zz'){o.vx=rnd(.6,1.4);o.vy=-rnd(1.5,2.4);o.L=3.5}
      if(k==='star'){o.vx=rnd(30,55)*(Math.random()<.5?-1:1);o.vy=rnd(10,20);o.L=.7}
      if(k==='fly'){o.vx=rnd(-3,3);o.vy=rnd(-3,3);o.L=rnd(3,5)}
      FX.push(o)}}
  function drawFX(dt){FX=FX.filter(p=>{p.l+=dt;if(p.l>p.L)return false;const a=1-p.l/p.L;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.grav)p.vy+=34*dt;
    const x=Math.round(p.x),y=Math.round(p.y);g.globalAlpha=a;
    if(p.k==='heart'){g.fillStyle='#ff6f91';g.fillRect(x,y,1,1);g.fillRect(x+2,y,1,1);g.fillRect(x,y+1,3,1);g.fillRect(x+1,y+2,1,1)}
    else if(p.k==='note'){g.fillStyle='#fff6d0';g.fillRect(x,y,2,1);g.fillRect(x+1,y-3,1,3);g.fillRect(x+2,y-3,1,1)}
    else if(p.k==='zz'){g.fillStyle='#e0e4ff';g.fillRect(x,y,3,1);g.fillRect(x+1,y+1,1,1);g.fillRect(x,y+2,3,1)}
    else if(p.k==='steam'){g.globalAlpha=a*.5;g.fillStyle='#f4f0ff';g.fillRect(x,y,1,2)}
    else if(p.k==='star'){g.fillStyle='#fffbe0';g.fillRect(x,y,2,1);g.globalAlpha=a*.4;g.fillRect(x-Math.sign(p.vx)*3,y-1,3,1)}
    else if(p.k==='fly'){const b=.5+.5*Math.sin(p.l*9);g.globalAlpha=a*b;g.fillStyle='#fff3a0';g.fillRect(x,y,1,1);glow(x,y,3,'#fff3a0',.3*a*b)}
    else if(p.k==='bang'){g.fillStyle='#ffffff';g.fillRect(x,y-3,1,2);g.fillRect(x,y,1,1)}
    else{g.fillStyle=p.k==='splash'?'#dff0ff':p.k==='snow'?'#ffffff':p.k==='spark'?'#ffc860':p.k==='sand'?'#e8d0a0':'#c89060';g.fillRect(x,y,1,1)}
    g.globalAlpha=1;return true})}

  /* ---------------- actors ----------------
     pets: {pet, steps}; props: {draw, steps?}
     steps: {to:[x,y],v,a} {do:s,a,fps,fx,rate,dx,dy} {set:{…}} {face:±1} {hop:px,t} {call:fn} {wait:s}
     overlays (via set): umb, rod:{x,y}, stick:{x,y}, mug, lantern, kite:{x,y}, scarf, row */
  let A=[],V=null,gap=3,cur=null,bags={},hooks=[];
  function pet(id,x,y,steps,o={}){const d=id?PETS[id]:{sp:'human'};const ac=Object.assign({pet:id,sp:d.sp,x,y,z:0,d:o.d||1,steps,i:0,t:0,anim:'sit',fps:2,al:1,o:{},wait:o.delay||0,on:null},o);A.push(ac);return ac}
  function human(L,x,y,steps,o={}){const ac=pet(null,x,y,steps,Object.assign({sp:o.kid?'kid':'human',look:L,hum:1,anim:'stand'},o));
    ['umb','scarf','hat','bag','basket','mug'].forEach(k=>{if(L[k]&&k!=='mug')ac.o[k]=L[k]});return ac}
  function prop(draw,x,y,o={}){const ac=Object.assign({draw,x,y,z:0,steps:o.steps||[],i:0,t:0,al:0,o:{},k:0,wait:0,prop:1,keep:1},o);A.push(ac);return ac}
  function stepActor(ac,dt){if(ac.wait>0){ac.wait-=dt;return}const s=ac.steps[ac.i];if(!s){ac.done=true;return}ac.t+=dt;
    if(s.to){if(ac.t===dt){ac.sx=ac.x;ac.sy=ac.y}const tx=s.to[0],ty=s.to[1]==null?ac.y:s.to[1],dx=tx-ac.x,dy=ty-ac.y,dist=Math.hypot(dx,dy),mv=(s.v||10)*dt;
      if(Math.abs(dx)>.3&&!s.keepFace)ac.d=dx>0?1:-1;ac.anim=s.a||'walk';ac.fps=s.fps||(s.v>16?9:5);if(dist<=mv){ac.x=tx;ac.y=ty;nx(ac)}else{ac.x+=dx/dist*mv;ac.y+=dy/dist*mv}}
    else if(s.follow){const tg=s.follow;if(tg.done||ac.t>s.until){if(s.home){ac.al=Math.max(0,ac.al-dt*2)}nx(ac);return}
      const tx=tg.x+(s.ox||0)*(tg.d||1)*(tg.prop?1:-1),ty=tg.y+(tg.prop?0:2),dx=tx-ac.x,dy=ty-ac.y,dist=Math.hypot(dx,dy),moving=tg.anim==='walk'||tg.anim==='run'||(tg.prop&&tg.i<tg.steps.length&&!tg.steps[tg.i].wait);
      if(dist>3){const v=(s.stalk?6:dist>20?16:9)*(s.stalk&&dist>18?1.6:1);ac.d=dx>0?1:-1;ac.anim=v>12?'run':'walk';ac.fps=v>12?9:5;const mv=Math.min(dist,v*dt);ac.x+=dx/dist*mv;ac.y+=dy/dist*mv}
      else{ac.d=tg.x>ac.x?1:-1;if(s.sniff&&!moving){ac.anim='eat';ac.fps=2}else if(s.stalk){ac.anim='lie';if(!moving&&Math.random()<dt*.4){ac.z=0;ac.steps.splice(ac.i,0,{hop:6,t:.45,dx:ac.d*8});fx('heart',ac.x,ac.y-10)}}else{ac.anim=tg.anim==='back'?'back':'sit';ac.fps=1.5}}
      if(!tg.prop&&tg.al===0&&s.home){ac.al=0}}
    else if(s.do!=null){ac.anim=s.a||ac.anim;ac.fps=s.fps||2;if(s.fx&&Math.random()<dt*(s.rate||1))fx(s.fx,ac.x+(s.dx||0)*ac.d,ac.y-(s.dy||8));if(ac.t>=s.do)nx(ac)}
    else if(s.hop!=null){const k=clamp(ac.t/(s.t||.5),0,1);ac.z=Math.sin(k*Math.PI)*s.hop;if(s.dx)ac.x+=s.dx*dt/(s.t||.5);if(k>=1){ac.z=0;nx(ac)}}
    else if(s.wait!=null){if(ac.t>=s.wait)nx(ac)}
    else{if(s.set)Object.assign(ac.o,s.set);if(s.face)ac.d=s.face;if(s.call)s.call(ac);if(s.a)ac.anim=s.a;nx(ac)}}
  const nx=ac=>{ac.i++;ac.t=0};

  /* ---------------- props (tiny pixel drawings, bottom-centre anchored) ---------------- */
  const PR={
    bfly(ac){const x=Math.round(ac.x),y=Math.round(ac.y-12-Math.sin(T*3+ac.x*.1)*4),f=Math.abs(Math.sin(T*16));R(x-1-Math.round(f),y-1,1+Math.round(f),2,shade(ac.c));R(x+1,y-1,1+Math.round(f),2,shade(ac.c));R(x,y-1,1,3,'#3e2731')},
    firefly(ac){const x=Math.round(ac.x),y=Math.round(ac.y-10-Math.sin(T*2+ac.x*.1)*5),b=.5+.5*Math.sin(T*5);g.globalAlpha=b;R(x,y,1,1,'#fff3a0');g.globalAlpha=1;glow(x,y,5,'#fff3a0',.5*b)},
    crab(ac){const x=Math.round(ac.x),y=Math.round(ac.y),c=shade('#e0603a'),mv=ac.i<ac.steps.length&&!ac.steps[ac.i].wait,l=mv&&Math.sin(T*20)>0?1:0;
      R(x-2,y-3,5,2,c);R(x-3,y-4+l,1,1,c);R(x+3,y-4+(1-l),1,1,c);R(x-1,y-4,1,1,'#1a1010');R(x+1,y-4,1,1,'#1a1010');R(x-2,y-1,1,1,c);R(x+2,y-1,1,1,c)},
    fishjump(ac){ac.k=Math.min(1,ac.k+.02);const k=ac.k,x=ac.x+(ac.tx-ac.x)*k,y=ac.y+(ac.ty-ac.y)*k-Math.sin(k*Math.PI)*12;if(k<1){R(x-1,y,3,1,'#c8d8e8');R(x+2,y-1,1,1,'#c8d8e8');R(x+2,y+1,1,1,'#c8d8e8')}},
    blanket(ac){const W=ac.w||28,H=ac.h||7,x0=Math.round(ac.x-W/2),y0=Math.round(ac.y-H),c1=shade(ac.c1||'#d84a4a'),c2=shade(ac.c2||'#fbecd6');
      for(let j=0;j<H;j++)for(let i=0;i<W;i++){const sx=x0+i+Math.round((H-j)*.6);g.fillStyle=((i>>2)+(j>>1))%2?c1:c2;g.fillRect(sx,y0+j,1,1)}},
    basket(ac){const x=Math.round(ac.x),y=Math.round(ac.y);R(x-3,y-4,7,4,shade('#a8703a'));R(x-3,y-4,7,1,shade('#c8904a'));R(x-2,y-7,1,3,shade('#8a5a2a'));R(x+2,y-7,1,3,shade('#8a5a2a'));R(x-2,y-7,5,1,shade('#8a5a2a'));
      if(ac.cloth)R(x-1,y-5,3,1,shade('#d84a4a'))},
    plate(ac){const x=Math.round(ac.x),y=Math.round(ac.y),f=ac.food||'fish';if(!ac.noPlate)R(x-3,y-1,7,1,shade('#f4f4f8'));if(ac.k>=1)return;
      if(f==='fish'){R(x-2,y-2,4,1,shade('#9ab0c8'));R(x+2,y-3,1,1,shade('#9ab0c8'));R(x+2,y-1,1,1,shade('#9ab0c8'))}
      else if(f==='cake'){R(x-2,y-4,4,3,shade('#f6e0c0'));R(x-2,y-4,4,1,shade('#ff8fab'));R(x,y-5,1,1,shade('#e43b44'))}
      else if(f==='melon'){R(x-2,y-3,4,2,shade('#ff5a5a'));R(x-2,y-1,4,1,shade('#3e8948'));R(x-1,y-3,1,1,'#1a1010')}
      else if(f==='bone'){R(x-2,y-2,5,1,shade('#f4ead8'));R(x-3,y-3,1,1,shade('#f4ead8'));R(x+2,y-3,1,1,shade('#f4ead8'))}
      else if(f==='sandwich'){R(x-2,y-3,4,1,shade('#e8c080'));R(x-2,y-2,4,1,shade('#6ab04a'));R(x-2,y-1,4,1,shade('#e8c080'))}},
    cup(ac){const x=Math.round(ac.x),y=Math.round(ac.y);R(x-1,y-3,3,3,shade(ac.c||'#f4f4f8'));R(x+2,y-2,1,1,shade(ac.c||'#f4f4f8'));if(Math.random()<.04)fx('steam',x,y-4)},
    lantern(ac){const x=Math.round(ac.x),y=Math.round(ac.y),f=.85+.15*Math.sin(T*7+ac.x);glow(x,y-3,14,'#ffc060',.35*f*ac.al);R(x-1,y-5,3,4,'#ffe49a');R(x-1,y-6,3,1,'#3a2a20');R(x-1,y-1,3,1,'#3a2a20')},
    fire(ac){const x=Math.round(ac.x),y=Math.round(ac.y),f=.8+.2*Math.sin(T*9);glow(x,y-3,26,'#ff9a40',.4*f*ac.al);R(x-4,y-1,9,1,'#5a3a2a');R(x-3,y-2,7,1,'#6a4a30');
      for(let i=-2;i<=2;i++){const hh=Math.max(1,Math.round((4-Math.abs(i)*1.3)*(.7+.3*Math.sin(T*11+i*2))));R(x+i,y-2-hh,1,hh,i%2?'#ffb040':'#ffe080')}if(Math.random()<.15)fx('spark',x,y-5)},
    castle(ac){const x=Math.round(ac.x),y=Math.round(ac.y),k=ac.k,c=shade('#d8b878'),d=shade('#b8985a');if(k>.15)R(x-5,y-2,11,2,c);if(k>.35){R(x-4,y-5,3,3,c);R(x+2,y-5,3,3,c)}if(k>.55)R(x-1,y-8,3,6,c);
      if(k>.75){R(x-4,y-6,1,1,d);R(x-2,y-6,1,1,d);R(x+2,y-6,1,1,d);R(x+4,y-6,1,1,d);R(x-1,y-9,1,1,d);R(x+1,y-9,1,1,d)}if(k>.95){R(x,y-13,1,4,'#5a4a3a');R(x+1,y-13,3,2,'#e43b44')}},
    snowman(ac){const x=Math.round(ac.x),y=Math.round(ac.y),k=ac.k,c=shade('#f6f8ff'),s=shade('#c8d0e8');const ball=(cx,cy,r)=>{g.fillStyle=c;g.beginPath();g.arc(cx,cy,r,0,TAU);g.fill();R(cx-r+1,cy+r-1,r*2-1,1,s)};
      if(k>.1)ball(x,y-4,4+(k>.3?1:0));if(k>.45)ball(x,y-11,3);if(k>.7)ball(x,y-16,2.2);if(k>.85){R(x-1,y-17,1,1,'#1a1a22');R(x+1,y-17,1,1,'#1a1a22');R(x+2,y-16,2,1,'#f08030');R(x-3,y-14,7,1,'#e43b44')}
      if(k>.95){R(x-2,y-21,5,1,'#22222a');R(x-1,y-24,3,3,'#22222a');line(x-3,y-11,x-7,y-14,'#6a4a30');line(x+3,y-11,x+7,y-14,'#6a4a30')}},
    snowball(ac){const r=1.2+ac.k*3.2;g.fillStyle=shade('#f6f8ff');g.beginPath();g.arc(Math.round(ac.x),Math.round(ac.y-r),r,0,TAU);g.fill()},
    boat(ac){const x=Math.round(ac.x),y=Math.round(ac.y+Math.sin(T*1.6)*.6),c=shade('#a0603a'),d=shade('#6a3a24'),e=shade('#c88050');
      R(x-12,y-4,24,1,e);R(x-11,y-3,22,1,c);R(x-10,y-2,20,1,c);R(x-8,y-1,16,1,d);
      g.globalAlpha=.35;R(x-13,y+1,26,1,'#e8f0ff');R(x-16-Math.sin(T*2)*2,y+2,4,1,'#e8f0ff');g.globalAlpha=1;
      if(ac.o.row){const ph=Math.sin(T*3.2);line(x-1,y-6,x-7-ph*3,y+1,shade('#8a6a44'));line(x+1,y-6,x+7+ph*3,y+1,shade('#8a6a44'));if(ph>.95)fx('splash',x+(Math.random()<.5?-8:8),y)}
      if(ac.o.umb){line(x+5,y-3,x+5,y-15,'#3a2a2a');R(x-1,y-17,13,2,shade('#e45a5a'));R(x+1,y-18,9,1,shade('#e45a5a'));R(x-1,y-15,1,1,shade('#e45a5a'));R(x+11,y-15,1,1,shade('#e45a5a'))}},
    telescope(ac){const x=Math.round(ac.x),y=Math.round(ac.y),c=shade('#8a8aa0');line(x,y-6,x-3,y,c);line(x,y-6,x+3,y,c);line(x,y-6,x,y,c);R(x-2,y-9,6,2,shade('#c8c8d8'));R(x+4,y-10,2,2,shade('#c8c8d8'))},
    bloom(ac){if(ac.k>=1)return;const x=Math.round(ac.x),y=Math.round(ac.y);R(x,y-3,1,3,shade('#3e8948'));R(x-1,y-4,3,1,shade(ac.c==='#f0e0b0'?'#ffffff':ac.c));R(x,y-5,1,1,shade('#fee761'))},
    mush(ac){if(ac.k>=1)return;const x=Math.round(ac.x),y=Math.round(ac.y);R(x,y-2,1,2,shade('#f4ead8'));R(x-1,y-3,3,1,shade(ac.c||'#e43b44'))},
    tracks(ac){g.globalAlpha=.35*ac.al;g.fillStyle='#a8b4d0';for(const[px,py]of ac.pts)g.fillRect(px,py,1,1);g.globalAlpha=1},
    shooting(ac){if(Math.random()<.004*(ac.rate||1))fx('star',X(rnd(.15,.85)),Y(rnd(.05,.3)))}};

  /* overlays drawn on top of a pet */
  function overlays(ac,px,py,top){const o=ac.o,dir=ac.d,hum=ac.hum,hy=hum?(ac.anim==='sit'?top+6:top+8):top+2,hx=px+dir*(hum?3:3);
    if(hum){if(o.hat==='straw'){R(px-4,top,9,1,shade('#e8c860'));R(px-2,top-2,5,2,shade('#d8b850'))}else if(o.hat==='beanie'){R(px-2,top-1,5,2,shade('#c83a3a'));R(px,top-2,1,1,'#f4f0e8')}
      else if(o.hat==='rain'){R(px-3,top,7,1,shade('#f0c030'));R(px-2,top-1,5,1,shade('#f0c030'))}
      if(o.bag&&ac.anim!=='back')R(px-dir*3-1,top+5,2,4,shade('#6a4a30'));if(o.basket){R(hx-1,hy,4,3,shade('#a8703a'));R(hx-1,hy-1,1,1,shade('#8a5a2a'));R(hx+2,hy-1,1,1,shade('#8a5a2a'))}
      if(o.hoe&&ac.anim==='bend'){const sw=Math.sin(ac.t*4*Math.PI/2);line(px+dir*2,top+5,px+dir*(8+sw*2),py-sw*3,'#6a4a30');R(px+dir*(8+sw*2)-1,py-sw*3,2,1,'#9aa0aa')}
      if(o.leash&&o.leash.al>0){const L=o.leash;g.globalAlpha=.7;g.strokeStyle='#c83a3a';g.beginPath();g.moveTo(hx+.5,hy+.5);g.quadraticCurveTo((hx+L.x)/2,Math.max(hy,L.y)+2,L.x+L.d*4+.5,L.y-6.5);g.stroke();g.globalAlpha=1}}
    if(hum&&o.rod){const tx=px+dir*12,ty=top-4;line(hx,hy,tx,ty,'#6a4a30');const bx=o.rod.x,by=o.rod.y+Math.sin(T*2+ac.x)*.6+(o.bite?Math.sin(T*20):0);line(tx,ty,bx,by,'#e8e8f0',.5);R(bx,by-1,1,1,'#e43b44');R(bx,by,1,1,'#ffffff');o.rod2=1}
    if(o.umb){const ux=hum?hx:px,uy=top-3;line(ux,uy,ux,py-2,'#3a2a2a');R(ux-6,uy-2,13,2,shade(o.umb));R(ux-4,uy-3,9,1,shade(o.umb));R(ux-6,uy,1,1,shade(o.umb));R(ux+6,uy,1,1,shade(o.umb))}
    if(o.rod&&!hum){const hx=px+dir*3,hy=top+2,tx=px+dir*9,ty=top-6;line(hx,hy,tx,ty,'#6a4a30');const bx=o.rod.x,by=o.rod.y+Math.sin(T*2+ac.x)*.6+(o.bite?Math.sin(T*20):0);
      line(tx,ty,bx,by,'#e8e8f0',.5);R(bx,by-1,1,1,'#e43b44');R(bx,by,1,1,'#ffffff')}
    if(o.stick){const ex=o.stick.x,ey=o.stick.y;line(hx,hy,ex,ey,'#6a4a30');R(ex-1,ey-1,2,2,o.toast?'#c89060':'#fffaf0')}
    if(o.mug){const mx=hum?hx+dir:px+dir*4,my=hum?hy+1:py-1;R(mx-1,my-3,3,3,shade(o.mug));if(Math.random()<.03)fx('steam',mx,my-4)}
    if(o.lantern){const lx=hum?hx+dir:px+dir*5,ly=(hum?hy+5:top+4)+Math.sin(T*4)*.5;line(hum?hx:px+dir*3,hum?hy:top+2,lx,ly-3,'#3a2a20');const f=.85+.15*Math.sin(T*7);glow(lx,ly,16,'#ffc060',.45*f);R(lx-1,ly-2,3,3,'#ffe49a')}
    if(o.kite){const kx=o.kite.x+Math.sin(T*1.3)*4,ky=o.kite.y+Math.sin(T*1.9)*3;g.globalAlpha=.6;g.strokeStyle='#f4f0e8';g.beginPath();g.moveTo(hx+.5,hy+.5);
      g.quadraticCurveTo((px+kx)/2,Math.max(top,ky)+12,kx+.5,ky+3.5);g.stroke();g.globalAlpha=1;
      R(kx,ky,1,1,'#e43b44');R(kx-1,ky+1,3,1,'#e43b44');R(kx-2,ky+2,5,1,'#feae34');R(kx-1,ky+3,3,1,'#feae34');R(kx,ky+4,1,1,'#e43b44');
      for(let i=1;i<6;i++)R(kx+Math.round(Math.sin(T*3+i)*1.5),ky+4+i*2,1,1,i%2?'#4a78d0':'#e43b44')}
    if(o.scarf){R(px-2,top+(hum?5:4),5,1,o.scarf)}
    if(o.hat&&!hum){R(px-2,top-1,5,1,o.hat);R(px-1,top-3,3,2,o.hat);R(px,top-4,1,1,'#ffffff')}}

  function drawActor(ac){if(ac.wait>0||ac.al<=0)return;
    if(ac.prop){g.globalAlpha=ac.al;PR[ac.draw](ac);g.globalAlpha=1;return}
    if(ac.on){ac.x=ac.on.x+ac.ox;ac.y=ac.on.y+ac.oy+Math.sin(T*1.6)*.6}
    const fr=SP[ac.sp][ac.anim]||SP[ac.sp].sit,f=fr[Math.floor(ac.t*(ac.fps||2)+(ac.ph||0))%fr.length],px=Math.round(ac.x),py=Math.round(ac.y-ac.z),Wd=f[0].length;
    if(!ac.on){g.globalAlpha=.22*ac.al;g.fillStyle='#000000';g.beginPath();g.ellipse(px,Math.round(ac.y),Wd*.42,1.2,0,0,TAU);g.fill();g.globalAlpha=1}
    const p=pal(ac.pet,ac.o.lantern||ac.warm,ac.look);drawMap(f,px,py,p,ac.d<0,ac.al);
    overlays(ac,px,py,py-f.length)}

  /* ---------------- outing builders ----------------
     People do people things (fishing, farming, picnics, a sleepless night out…).
     Pets only show up with a reason: following their human, begging for food,
     chasing a butterfly, a crab or fireflies, curling up by a warm fire. */
  const pickPet=sp=>pick(Object.keys(PETS).filter(k=>!sp||PETS[k].sp===sp));
  const maybe=p=>Math.random()<p;
  const idle=(s,a='sit',extra={})=>({do:s,a,fps:a==='walk'?5:1.5,...extra});
  const edgeX=d=>d>0?-.06:1.06;

  // --- reusable pet cameos ---
  // a pet wanders in, begs, gets a treat dropped at (fx,fy), eats it and settles down nearby
  function beggar(id,fxp,fy,o={}){const from=o.from!=null?o.from:(fxp/w<.5?-.06:1.06),d=from<.5?1:-1,treat=prop('plate',fxp,fy,{al:0,hidden:1,food:o.food||'fish',noPlate:1});
    const a=pet(id,X(from),fy+2,[{to:[fxp-d*8,fy+2],v:12},{face:d},idle(rnd(2,3),PETS[id].sp==='dog'?'wag':'sit',{fx:'heart',rate:.4}),idle(rnd(1.5,3),'sit'),
      {call:()=>{treat.al=1;fx('crumb',fxp,fy-3,3)}},{to:[fxp-d*5,fy+1],v:8},{do:rnd(3,4),a:'eat',fps:3,fx:'crumb',rate:2,dx:4,dy:2},{call:()=>{treat.k=1}},
      idle(rnd(2,4),PETS[id].sp==='dog'?'wag':'sit',{fx:'heart',rate:.6}),...(o.stay?[idle(1e9,'sleep',{fx:'zz',rate:.3})]:[idle(rnd(6,10),'lie'),{to:[X(from),fy+2],v:10}])],{delay:o.delay||rnd(6,12),d});
    return a}
  // a butterfly / firefly flits across and a pet chases it, hopping now and then
  function chaser(id,y,o={}){const d=maybe(.5)?1:-1,k=o.kind||'bfly',pts=[];for(let i=1;i<=5;i++)pts.push(d>0?i/6+rnd(-.05,.05):1-i/6+rnd(-.05,.05));
    const bug=prop(k,X(edgeX(d)),Y(y),{al:1,c:pick(['#ffb347','#7ec8ff','#ff8fc8','#fff07a'])});
    bug.steps=[...pts.map(x=>({to:[X(x),Y(y+rnd(-.03,.03))],v:14})),{to:[X(-edgeX(d)+ (d>0?.05:-.05)),Y(y-.1)],v:16}];
    const st=[];pts.forEach((x,i)=>{st.push({to:[X(x)-d*6,Y(y+.02)],v:15,a:'run'});if(i%2)st.push({hop:7,t:.5});else st.push(idle(rnd(.4,1),'sit'))});
    st.push(idle(2,'back'),{do:1.5,a:'sit'},{to:[X(edgeX(-d)),Y(y+.02)],v:12});
    pet(id,X(edgeX(d))-d*10,Y(y+.02),st,{delay:o.delay||1.2,d})}

  // --- outings ---
  // two people walk in and have a picnic; the smell of food may bring a pet
  function picnic(o){const bx=X(o.x),by=Y(o.y),d=maybe(.5)?1:-1;prop('blanket',bx,by,{w:o.w||30,c1:o.c1,c2:o.c2,flat:1});prop('basket',bx+12,by-2,{cloth:1});
    (o.food||['sandwich','melon']).forEach((f,i)=>prop('plate',bx-6+i*7,by-3,{food:f}));if(o.cups)[0,1].forEach(i=>prop('cup',bx+3+i*4,by-1,{c:o.cups}));
    const L=look(),M=look(),dur=rnd(40,55);
    human(L,X(edgeX(d)),by+3,[{to:[bx-8,by-1],v:9},{face:1},idle(dur,'sit'),idle(3,'stand'),{to:[X(edgeX(d)),by+3],v:9}],{d});
    human(M,X(edgeX(d))-d*12,by+3,[{to:[bx+5,by-4],v:9},{face:-1},idle(dur*.4,'sit'),idle(dur*.25,'back'),idle(dur*.35,'sit'),idle(3,'stand'),{to:[X(edgeX(d)),by+3],v:9}],{d,delay:.8});
    if(o.pet!==0&&maybe(o.pet||.6))beggar(pickPet(o.sp),bx-14,by+3,{food:o.sp==='cat'?'fish':'bone',delay:rnd(10,16)})}
  // someone fishes; a hopeful cat turns up for the catch
  function fishing(o){const L=look(o.look),y=Y(o.y),bob={x:X(o.bx),y:Y(o.by)},d=o.d||-1,from=o.from;
    if(o.umb)L.umb='#4a78d0';
    const fishSt=[];for(let i=0;i<2;i++)fishSt.push(idle(rnd(8,12),'sit'),{set:{bite:1}},idle(1.2,'sit'),{set:{bite:0}},{call:()=>{fx('splash',bob.x,bob.y,6);catchFish(man,bob)}},idle(3,'sit'));
    const man=human(L,X(from),y,[{to:[X(o.x),y],v:8},{face:d,set:{rod:bob,umb:L.umb||null}},...fishSt,idle(rnd(6,9),'sit'),{set:{rod:null}},idle(1.5,'stand'),{to:[X(from),y],v:8}],{d:-d});
    if(maybe(o.pet||.7))beggar(pickPet('cat'),X(o.x)-d*12,y,{from,delay:rnd(9,13),food:'fish'})}
  function catchFish(a,bob){const f=prop('fishjump',bob.x,bob.y,{al:1});f.tx=a.x+a.d*3;f.ty=a.y-8;f.k=0}
  // rowing out in a boat; the dog rides along in the bow
  function boating(o){const y=Y(o.y),dir=maybe(.5)?1:-1,b=prop('boat',X(dir>0?-.1:1.1),y,{al:1});b.o.row=1;
    const mid=X(rnd(.38,.55)),bob={x:mid+dir*22,y:y+2};
    b.steps=[{to:[mid,y],v:8},{call:a=>a.o.row=0},{wait:rnd(28,36)},{call:a=>a.o.row=1},{to:[X(dir>0?1.12:-.12),y],v:8}];
    const man=human(look(),0,0,[idle(5,'sit'),{set:{rod:bob}},idle(rnd(8,11)),{set:{bite:1}},idle(1.2),{set:{bite:0,rod:null},call:()=>{fx('splash',bob.x,bob.y,6);catchFish(man,bob)}},idle(4),{set:{rod:bob}},idle(1e9)],{on:b,ox:-3*dir,oy:-2,d:dir});
    if(maybe(.6))pet(pickPet('dog'),0,0,[idle(14,'sit'),idle(3,'wag',{fx:'heart',rate:.8}),idle(1e9,'lie')],{on:b,ox:8*dir,oy:-2,d:dir})}
  // a lone walker, maybe with a dog on a leash (or a cat tagging along at night)
  function walker(o){const d=o.d||(maybe(.5)?1:-1),y=Y(o.y),L=look(o.look);const stops=[];const a=o.max||1;
    [.35,.65].forEach((p,i)=>{const x=d>0?p*a:1-p*a;stops.push({to:[X(x),y],v:7});stops.push(idle(rnd(2.5,5),i===0&&o.gazeStop?'back':'stand'))});
    const end=o.back?X(edgeX(d)):X(edgeX(-d));
    const man=human(L,X(edgeX(d)),y,[{set:{lantern:!!o.lantern,umb:o.umb?pick(['#e45a5a','#4a78d0','#feae34']):null,scarf:o.scarf||null}},...stops,{to:[end,y],v:7}],{d});
    const pk=o.pet!=null?o.pet:.65;if(maybe(pk)){const sp=o.sp||'dog',id=pickPet(sp),leash=sp==='dog'&&!o.noLeash;
      const pa=pet(id,X(edgeX(d))+d*12,y+2,[{follow:man,ox:d*12,until:999,sniff:sp==='dog'}],{d});if(leash)man.o.leash=pa}}
  // farmer working the field, dog dozing in the shade
  function farmer(o){const L=look('farmer'),y=Y(o.y),d=maybe(.5)?1:-1,st=[{to:[X(o.x0),y],v:7},{face:d}];let x=o.x0;
    for(let i=0;i<4;i++){st.push({set:{hoe:1}},{do:rnd(4,6),a:'bend',fps:2,fx:'dirt',rate:3,dx:6,dy:1},{set:{hoe:0}},idle(rnd(1.5,2.5),'stand'));x+=d*.06;st.push({to:[X(x),y],v:6})}
    st.push(idle(3,'stand',{fx:'steam',rate:.4,dy:14}),{to:[X(edgeX(-d)),y],v:7});
    human(L,X(edgeX(d)),y,st,{d});
    if(maybe(.6)){const id=pickPet('dog');pet(id,X(edgeX(d)),Y(o.shadeY),[{to:[X(o.shadeX),Y(o.shadeY)],v:10},idle(4,'sit'),idle(1e9,'sleep',{fx:'zz',rate:.3})],{delay:2,d})}}
  // a kid flies a kite; the dog can't resist running along
  function kite(o){const y=Y(o.y),K=look('kid');
    human(K,X(-.06),y,[{set:{kite:{x:X(.05),y:y-10}}},{to:[X(.3),y],v:15,a:'run'},{set:{kite:{x:X(.18),y:Y(.2)}}},idle(rnd(8,10),'stand'),{to:[X(.5),y],v:14,a:'run'},
      {set:{kite:{x:X(.38),y:Y(.12)}}},idle(rnd(10,14),'stand'),{to:[X(.68),y],v:13,a:'run'},{set:{kite:{x:X(.55),y:Y(.15)}}},idle(rnd(6,8),'stand'),{to:[X(1.08),y],v:13,a:'run'}],{d:1,kid:1});
    if(maybe(.7)){const id=pickPet('dog');pet(id,X(-.06),y+4,[{wait:2},{to:[X(.27),y+4],v:16,a:'run'},{hop:6,t:.5},idle(3,'back'),{to:[X(.47),y+4],v:16,a:'run'},{hop:6,t:.5},{hop:5,t:.5},
      idle(rnd(6,9),'back',{fx:'heart',rate:.3}),{to:[X(.65),y+4],v:14,a:'run'},idle(4,'wag'),{to:[X(1.08),y+4],v:15,a:'run'}],{d:1})}}
  // kids building a snowman or a sandcastle; the dog bounces around them
  function builder(o){const thing=prop(o.kind,X(o.x),Y(o.y),{al:1}),n=maybe(.5)?2:1;
    for(let i=0;i<n;i++){const side=i?1:-1,K=look('kid');if(o.kind==='snowman')K.scarf=pick(['#e43b44','#4a78d0','#63c74d']);
      human(K,X(side<0?-.06:1.06),Y(o.y+.02),[{to:[X(o.x+side*.04),Y(o.y+.02)],v:10},{face:-side},...[0,1,2,3,4].flatMap(k=>[{do:rnd(2,3),a:'bend',fps:3,fx:o.kind==='castle'?'sand':'snow',rate:4,dx:5,dy:1},
        {call:()=>{thing.k=Math.min(1,thing.k+(n===2?.1:.19))}},idle(rnd(1,2),'stand')]),{call:()=>{thing.k=1}},idle(rnd(5,7),'stand'),{to:[X(side<0?-.06:1.06),Y(o.y+.02)],v:10}],{kid:1,delay:i*1.5})}
    if(maybe(.5)){const id=pickPet('dog');pet(id,X(1.06),Y(o.y+.06),[{wait:6},{to:[X(o.x+.1),Y(o.y+.06)],v:15,a:'run'},{hop:6,t:.5},idle(2,'wag'),{to:[X(o.x-.1),Y(o.y+.07)],v:15,a:'run'},{hop:6,t:.5},
      idle(3,'wag',{fx:'heart',rate:.6}),idle(rnd(8,12),'lie'),{to:[X(1.06),Y(o.y+.06)],v:12}],{})}}
  // campers around a fire; a cat comes for the warmth
  function campfire(o){const fxp=X(o.x),fy=Y(o.y);prop('fire',fxp,fy);const L=look(),M=look(),dur=rnd(40,55);
    [[L,-14,0,1],[M,13,2,-1]].forEach(([P,ox,oy,f],i)=>{const stick={x:fxp-f*1,y:fy-7};
      human(P,X(ox<0?-.06:1.06),fy+oy,[{to:[fxp+ox,fy+oy],v:8},{face:f,set:{warm:1}},idle(4,'sit'),{set:{stick}},idle(rnd(6,8),'sit'),{set:{stick:{x:stick.x,y:stick.y-4},toast:true}},idle(1),{set:{stick:null,toast:false}},
        idle(dur-12,'sit',{fx:i?'note':null,rate:.5}),idle(2,'stand'),{to:[X(ox<0?-.06:1.06),fy+oy],v:8}],{delay:i*1.2})});
    if(maybe(.6)){const id=pickPet('cat');pet(id,X(maybe(.5)?-.06:1.06),fy+6,[{wait:rnd(8,14)},{to:[fxp-2,fy+7],v:9},{face:1,set:{warm:1}},idle(4,'sit'),idle(1e9,'sleep',{fx:'zz',rate:.3})],{})}}
  // can't sleep: someone steps outside to look at the sky; the pet that woke up follows
  function sleepless(o){const L=look('pj');if(o.mug)L.mug='#ffd080';const y=Y(o.y),sx=X(o.sx),sy=Y(o.sy);if(o.scope)prop('telescope',X(o.x)+9,y);
    const man=human(L,sx,sy,[{call:a=>{a.al=1}},{to:[X(o.x),y],v:6},{set:{mug:L.mug||null}},idle(3,'stand',{fx:'zz',rate:.3,dy:16}),idle(rnd(16,22),'back'),idle(3,'stand',{fx:'zz',rate:.5,dy:16}),{set:{mug:null}},{to:[sx,sy],v:6},{call:a=>{a.al=0}}],{d:X(o.x)>sx?1:-1});
    if(maybe(.7)){const sp=maybe(.5)?'cat':'dog',id=pickPet(sp);pet(id,sx,sy,[{wait:3},{to:[X(o.x)-7,y+1],v:8},{face:1},idle(4,'sit'),idle(rnd(10,14),'back'),idle(4,'sleep'),{follow:man,ox:0,until:30,home:1}],{})}}
  // a forager picks mushrooms while the dog sniffs ahead
  function forager(o){const y=Y(o.y),ms=[.3,.45,.6,.72].map(f=>prop(o.flowers?'bloom':'mush',X(f+rnd(-.03,.03)),Y(o.y+rnd(-.01,.03)),{al:1,c:pick(['#e43b44','#c8783a','#f0e0b0'])}));
    const L=look();L.basket=1;const st=[];ms.forEach(m=>{st.push({to:[m.x-6,m.y],v:7},{face:1},{do:2.5,a:'bend',fps:2},{call:()=>{m.k=1}},idle(1,'stand'))});
    const man=human(L,X(-.06),y,[...st,{to:[X(1.08),y],v:7}],{d:1});
    if(maybe(.6))pet(pickPet('dog'),X(-.06),y+2,[{follow:man,ox:16,until:999,sniff:1}],{d:1})}
  // a crab scuttles along the sand and a curious cat stalks it
  function crab(o){const y=Y(o.y),d=maybe(.5)?1:-1,c=prop('crab',X(edgeX(d)),y,{al:1});
    c.steps=[{to:[X(.35+(d<0?.3:0)),y],v:7},{wait:3},{to:[X(.5),y+2],v:9},{wait:2.5},{to:[X(edgeX(-d)),y+3],v:10}];
    pet(pickPet('cat'),X(edgeX(d))-d*10,y,[{wait:4},{follow:c,ox:-d*12,until:999,stalk:1}],{d})}

  /* ---------------- outings per scene ---------------- */
  const O={
    beach:[['🧺','A picnic under the parasol',()=>picnic({x:.62,y:.95,food:['sandwich','melon'],cups:'#ffd080'})],
      ['🏰','Kids building a sandcastle',()=>builder({kind:'castle',x:.32,y:.86})],
      ['🐕','Morning walk along the shore',()=>walker({y:.79})],
      ['🦀','A crab — and a very curious cat',()=>crab({y:.9})]],
    cliff:[['🌅','Someone watching the sunset',()=>walker({y:.66,d:1,max:.42,back:1,gazeStop:1,pet:.4})]],
    forest:[['🍄','Mushroom foraging',()=>forager({y:.8})],
      ['🦋','A cat chasing a butterfly',()=>chaser(pickPet('cat'),.8)],
      ['🥾','A hiker passing through',()=>walker({y:.78,look:'hiker',pet:.4})]],
    stars:[['🔥','Campers by the fire',()=>campfire({x:.455,y:.86})],
      ['🔭','Can\'t sleep — stargazing',()=>sleepless({sx:.24,sy:.85,x:.66,y:.9,scope:1})]],
    aurora:[['☕','Can\'t sleep — cocoa under the aurora',()=>sleepless({sx:.74,sy:.92,x:.45,y:.95,mug:1})],
      ['🥾','A night walk in the snow',()=>walker({y:.93,look:'winter',lantern:1})]],
    field:[['👨‍🌾','A farmer at work',()=>farmer({y:.9,x0:.3,shadeX:.6,shadeY:.66})],
      ['🪁','A kid flying a kite',()=>kite({y:.88})],
      ['🦋','A dog chasing a butterfly',()=>chaser(pickPet('dog'),.9)]],
    flowers:[['💐','Picking flowers',()=>forager({y:.86,flowers:1})],
      ['🍰','Tea for two under the blossoms',()=>picnic({x:.33,y:.8,food:['cake','cake'],cups:'#ffffff',c1:'#f2a0b8',c2:'#ffffff',sp:'cat'})],
      ['🦋','A cat chasing a butterfly',()=>chaser(pickPet('cat'),.86)]],
    sakura:[['🏮','An evening walk over the bridge',()=>{const pts=[[-.06,.9],[.3,.88],[.5,.8],[.58,.765],[.66,.735],[.74,.75],[.82,.78],[1.06,.8]],P=maybe(.5)?pts:pts.slice().reverse(),L=look();L.lantern=1;
        const st=[{set:{lantern:1}}];P.slice(1).forEach(([x,y])=>{st.push({to:[X(x),Y(y)],v:7});if(Math.abs(x-.66)<.01)st.push(idle(rnd(8,12),'back'))});
        const m=human(L,X(P[0][0]),Y(P[0][1]),st,{});if(maybe(.5))pet(pickPet(),X(P[0][0]),Y(P[0][1]),[{wait:1},{follow:m,ox:-10,until:999}],{})}],
      ['🍵','Tea by the stone lantern',()=>picnic({x:.32,y:.9,food:['cake'],cups:'#8ab060',c1:'#c84a6a',c2:'#f4e0e8',sp:'cat',pet:.5})]],
    rain:[['🎣','Fishing in the rain',()=>fishing({x:.7,y:.81,bx:.62,by:.88,from:1.06,d:-1,umb:1,look:'rain'})],
      ['☂️','Watching the rain from the dock',()=>{const L=look('rain');L.umb=pick(['#e45a5a','#4a78d0','#feae34']);const y=Y(.81);
        const m=human(L,X(1.06),y,[{to:[X(.7),y],v:7},idle(rnd(14,20),'back'),idle(3,'stand'),{to:[X(1.06),y],v:7}],{d:-1});
        if(maybe(.5))pet(pickPet('dog'),X(1.06),y+1,[{wait:1},{follow:m,ox:-9,until:999}],{d:-1})}]],
    snow:[['⛄','Kids building a snowman',()=>builder({kind:'snowman',x:.62,y:.92})],
      ['🌕','Can\'t sleep — moon over the snow',()=>sleepless({sx:.38,sy:.86,x:.55,y:.92,mug:1})],
      ['🥾','A night walk in the snow',()=>walker({y:.92,look:'winter',lantern:1})]],
    lake:[['🚣','Rowing out to fish',()=>boating({y:.88})],
      ['🎣','Fishing off the dock',()=>fishing({x:.78,y:.84,bx:.7,by:.92,from:1.06,d:-1})]],
    desert:[['🏮','A traveller with a lantern',()=>walker({y:.92,lantern:1,look:'hiker'})],
      ['🔭','Can\'t sleep — stargazing on the dunes',()=>sleepless({sx:-.06,sy:.88,x:.42,y:.86,scope:1})]],
    falls:[['✨','A cat chasing fireflies',()=>{chaser(pickPet('cat'),.92,{kind:'firefly'});for(let i=0;i<8;i++)fx('fly',X(rnd(.1,.9)),Y(rnd(.6,.9)))}],
      ['🎣','Night fishing at the plunge pool',()=>fishing({x:.66,y:.9,bx:.56,by:.86,from:1.06,d:-1,look:'rain'})]]};

  function start(id){const list=O[id];if(!list)return;let bag=bags[id];if(!bag||!bag.length){bag=bags[id]=list.map((_,i)=>i).sort(()=>Math.random()-.5);if(bag[bag.length-1]===V?.k&&bag.length>1)bag.reverse()}
    const k=bag.pop(),[emo,name,fn]=list[k];A=[];FX=[];try{fn()}catch(e){console.warn(e);A=[]}
    A.forEach(a=>{if(a.prop&&a.al===0&&!a.hidden)a.fadeIn=1});V={k,emo,name,t:0,end:0};hooks.forEach(f=>f(emo,name,id))}

  window.PawLife={
    on(f){hooks.push(f)},current:()=>V&&{emoji:V.emo,name:V.name},
    list:id=>(O[id]||[]).map(x=>x[0]+' '+x[1]),
    play(k){if(O[cur]&&O[cur][k]){bags[cur]=[k];start(cur)}},
    skip(){V=null;A=[];gap=.5},
    update(ctx,st,id,W,H){G0=ctx;const s=H>=170?2:1,lw=Math.ceil(W/s),lh=Math.ceil(H/s);
      if(!lc||lc.width!==lw||lc.height!==lh||S!==s){S=s;lc=document.createElement('canvas');lc.width=lw;lc.height=lh;w=lw;h=lh;V=null;A=[];gap=2}
      g=lc.getContext('2d');const dt=Math.min(.1,st.dt*2);T+=dt;
      if(id!==cur){cur=id;V=null;A=[];FX=[];gap=rnd(2,4)}
      if(!O[id])return;
      if(!V){gap-=dt;if(gap<=0)start(id);if(!V)return}
      V.t+=dt;for(const a of A){if(a.prop){if(a.fadeIn)a.al=Math.min(1,a.al+dt*.6);if(a.steps.length)stepActor(a,dt)}else stepActor(a,dt);
        if(a.track&&a.anim==='walk'&&Math.random()<dt*6)a.track.pts.push([Math.round(a.x+rnd(-2,2)),Math.round(a.y)])}
      const ppl=A.filter(a=>a.hum),pets=ppl.length?ppl:A.filter(a=>!a.prop),done=pets.every(a=>a.done||(a.on&&a.on.done))&&A.every(a=>!a.prop||!a.steps.length||a.i>=a.steps.length);
      if(done||V.t>240){V.end+=dt;A.forEach(a=>{if(a.prop||!a.hum)a.al=Math.max(0,a.al-dt*.5);if(a.on)a.al=0});if(V.end>2.2){V=null;A=[];gap=rnd(6,14);return}}
      g.clearRect(0,0,w,h);GL=[];
      A.forEach(a=>{if(a.flat)drawActor(a)});
      A.slice().sort((a,b)=>(a.on?a.on.y-.5:a.y)-(b.on?b.on.y-.5:b.y)).forEach(a=>{if(!a.flat)drawActor(a)});
      drawFX(dt);
      // composite: glows first (screen, on the scene), then the sprites scaled up
      const real=g;g=G0;for(const q of GL)glowNow(q[0]*S,q[1]*S,q[2]*S,q[3],q[4]);g.imageSmoothingEnabled=false;g.drawImage(lc,0,0,w*S,h*S);g=real}};
})();
