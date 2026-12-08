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
        const k=s.bag.pop();s.last=k;try{list[k](st);window.PawJournal&&PawJournal(id,k)}catch(e){console.warn(e);A=[]}s.next=rnd(12,24)}}
      A=A.filter(ac=>stepActor(ac,dt,T));
      A.slice().sort((a,b)=>a.y-b.y).forEach(ac=>{if(ac.wait>0||ac.al<=0)return;const fr=SP[ac.s][ac.anim]||SP[ac.s][Object.keys(SP[ac.s])[0]];
        const f=fr[Math.floor(ac.t*(ac.fps||0))%fr.length]||fr[0],Wd=f[0].length;
        if(ac.shadow&&ac.z<20)shadow(ac.x,ac.y,Wd,ac.al);if(ac.water)ripple(ac.x,ac.y,Wd,T,ac.al);
        drawMap(f,ac.x,ac.y-ac.z,ac.p,ac.d<0,ac.al)});
      drawFX(dt)},
    // a click on the scene invites the next visitor a little sooner
    nudge(){const s=state[state._cur];if(s&&!A.length&&s.next>2){s.next=rnd(1.5,3);return true}return false},
    // for testing: force a specific story in the current scene
    play(id,k){const s=state[id];A=[];FX=[];const list=S[id];if(list&&list[k]){const st=PawScenes.sceneState;if(st)list[k](st)}},
    count:id=>(S[id]||[]).length,active:()=>A.length,actors:()=>A.map(a=>[a.s,Math.round(a.x),Math.round(a.y),a.anim,a.i,a.steps.length])};
})();

