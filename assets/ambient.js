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

