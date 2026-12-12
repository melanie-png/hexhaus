// ─── SOUND & CHOREOGRAPHY ──────────────────────────────────────────────────────
// Every sound in the house is synthesised at runtime with the Web Audio API —
// no files, no licences, nothing to load. And every sound is *paired*: the
// door creak rides the swing, the thud rides the drop helper, the slam rides
// the shake. window.SFX_LOG records what fired (the QA suite reads it).
window.SFX_LOG = [];
const SFX = (() => {
  let ctx = null, master = null;

  // Must be called from a user gesture (the Enter button) — autoplay policy.
  function unlock(){
    if(!ctx){
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
      } catch(e){ return; }
    }
    if(ctx.state === 'suspended') ctx.resume();
  }
  const ready = () => !!(ctx && ctx.state === 'running');
  const note  = (n) => { SFX_LOG.push(n); if(SFX_LOG.length > 80) SFX_LOG.shift(); };

  // attack/decay envelope
  function env(g, t0, a, d, peak){
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d);
  }
  function noiseBuf(dur){
    const b = ctx.createBuffer(1, Math.max(1, (dur * ctx.sampleRate) | 0), ctx.sampleRate);
    const d = b.getChannelData(0);
    for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }

  // A floorboard creak — dry stick-slip. Sawtooth wobble through a bandpass.
  function creak(intensity){
    intensity = intensity || 1;
    note('creak');
    if(!ready()) return;
    const t0 = ctx.currentTime;
    const f  = 70 + Math.random() * 60;
    const o  = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(f, t0);
    o.frequency.linearRampToValueAtTime(f * (0.6 + Math.random() * 0.8), t0 + 0.28 * intensity);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f * 3; bp.Q.value = 6;
    const g  = ctx.createGain(); env(g, t0, 0.02, 0.3 * intensity, 0.12 * intensity);
    o.connect(bp); bp.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + 0.5 * intensity + 0.1);
  }

  // The door — a longer, unhurried hinge creak, rising in pitch as it swings.
  function doorCreak(){
    note('doorCreak');
    if(!ready()) return;
    const t0 = ctx.currentTime;
    const o  = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(55, t0);
    o.frequency.exponentialRampToValueAtTime(120, t0 + 0.55);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 8;
    bp.frequency.setValueAtTime(300, t0);
    bp.frequency.exponentialRampToValueAtTime(900, t0 + 0.55);
    const g  = ctx.createGain(); env(g, t0, 0.05, 0.6, 0.16);
    o.connect(bp); bp.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + 0.8);
  }

  // A thud — the body knock of an object landing, plus a little settling clatter.
  function thud(size){
    size = size || 1;
    note('thud');
    if(!ready()) return;
    const t0 = ctx.currentTime;
    const o  = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(90 * size, t0);
    o.frequency.exponentialRampToValueAtTime(38 * size, t0 + 0.12);
    const g  = ctx.createGain(); env(g, t0, 0.004, 0.22, 0.5);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + 0.3);
    const n  = ctx.createBufferSource(); n.buffer = noiseBuf(0.15);
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1400;
    const ng = ctx.createGain(); env(ng, t0 + 0.005, 0.002, 0.12, 0.10);
    n.connect(hp); hp.connect(ng); ng.connect(master); n.start(t0);
  }

  // The slam — a door driven shut: deep boom and the whole frame buzzing.
  function slam(){
    note('slam');
    if(!ready()) return;
    const t0 = ctx.currentTime;
    const o  = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(70, t0);
    o.frequency.exponentialRampToValueAtTime(30, t0 + 0.4);
    const g  = ctx.createGain(); env(g, t0, 0.003, 0.5, 0.9);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + 0.7);
    const n  = ctx.createBufferSource(); n.buffer = noiseBuf(0.25);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
    const ng = ctx.createGain(); env(ng, t0, 0.002, 0.24, 0.45);
    n.connect(lp); lp.connect(ng); ng.connect(master); n.start(t0);
  }

  // Rat feet — five quick ticks of claws on board.
  function skitter(){
    note('skitter');
    if(!ready()) return;
    const t0 = ctx.currentTime;
    for(let i = 0; i < 5; i++){
      const n  = ctx.createBufferSource(); n.buffer = noiseBuf(0.03);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass';
      bp.frequency.value = 2200 + Math.random() * 800; bp.Q.value = 3;
      const g  = ctx.createGain(); env(g, t0 + i * 0.045 + Math.random() * 0.012, 0.001, 0.05, 0.05);
      n.connect(bp); bp.connect(g); g.connect(master); n.start(t0 + i * 0.045);
    }
  }

  // An item knocked from its place: falls, thuds on landing, bounces, settles.
  // The animation and the sound are one gesture — this is the pairing point.
  function dropAnim(mesh, targetY, opts){
    opts = opts || {};
    const sc = mesh.getScene();
    let v = 0, bounces = 0, done = false, last = performance.now();
    const spin = opts.spin || 0;
    const obs = sc.onBeforeRenderObservable.add(() => {
      if(mesh.isDisposed()){ sc.onBeforeRenderObservable.remove(obs); return; }
      if(done) return;
      const now = performance.now();
      const dt  = Math.min(0.05, (now - last) / 1000); last = now;
      v += 9.81 * dt * 2.2;                       // a touch heavy, for drama
      mesh.position.y -= v * dt;
      if(spin) mesh.rotation.z += spin * dt;
      if(mesh.position.y <= targetY){
        mesh.position.y = targetY;
        thud(opts.size || 1);
        bounces++;
        if(v > 1.6 && bounces < 3){ v = -v * 0.3; }   // small rebound
        else {
          done = true;
          if(opts.rest) opts.rest(mesh);
          sc.onBeforeRenderObservable.remove(obs);
        }
      }
    });
  }

  // A light switch - a dry mechanical snap.
  function click(){
    note('click');
    if(!ready()) return;
    const t0 = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf(0.05);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2300; bp.Q.value = 7;
    const g = ctx.createGain(); env(g, t0, 0.002, 0.05, 0.5);
    src.connect(bp); bp.connect(g); g.connect(master);
    src.start(t0); src.stop(t0 + 0.09);
  }


  // Thunder. Not one burst of noise: a low body that rolls through several
  // peaks, a second offset layer so the rumble overlaps itself, and a sharp
  // crack only when the strike is close.
  function thunder(close){
    if(!ready()) return;
    note('thunder');
    const t0 = ctx.currentTime;
    const dur = close ? 4.4 : 6.4;

    const src = ctx.createBufferSource(); src.buffer = noiseBuf(dur);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
    lp.frequency.setValueAtTime(close ? 1100 : 380, t0);
    lp.frequency.exponentialRampToValueAtTime(55, t0 + dur * 0.85);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    const rolls = close
      ? [[0.05,0.95],[0.42,0.50],[0.95,0.72],[1.70,0.44],[2.60,0.30],[3.50,0.16]]
      : [[0.20,0.42],[1.10,0.58],[2.20,0.44],[3.30,0.32],[4.60,0.20],[5.80,0.09]];
    for(const [t,v] of rolls) g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t0 + t);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(lp); lp.connect(g); g.connect(master);
    src.start(t0); src.stop(t0 + dur);

    // overlapping low rumble underneath
    const src2 = ctx.createBufferSource(); src2.buffer = noiseBuf(dur);
    const lp2 = ctx.createBiquadFilter(); lp2.type = 'lowpass'; lp2.frequency.value = 165;
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, t0);
    g2.gain.exponentialRampToValueAtTime(0.30, t0 + (close ? 0.30 : 0.95));
    g2.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * 0.95);
    src2.connect(lp2); lp2.connect(g2); g2.connect(master);
    src2.start(t0); src2.stop(t0 + dur);

    // the crack, close strikes only
    if(close){
      const c2 = ctx.createBufferSource(); c2.buffer = noiseBuf(0.45);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2100; bp.Q.value = 0.7;
      const g3 = ctx.createGain(); env(g3, t0, 0.002, 0.32, 0.9);
      c2.connect(bp); bp.connect(g3); g3.connect(master);
      c2.start(t0); c2.stop(t0 + 0.45);
    }
  }


  // ── weather bed ── wind and leaf rustle are always running; the rain layer
  // rides on top and cross-fades as the storm waxes and eases.
  let wx = null;
  function brownBuffer(dur){
    const b = ctx.createBuffer(1, Math.max(1,(dur*ctx.sampleRate)|0), ctx.sampleRate);
    const d = b.getChannelData(0);
    let last = 0;
    for(let i = 0; i < d.length; i++){
      const w = Math.random()*2 - 1;
      last = (last + 0.02*w) / 1.02;
      d[i] = last * 3.2;
    }
    return b;
  }
  function loopLayer(buffer, type, freq, q){
    const src = ctx.createBufferSource();
    src.buffer = buffer; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq;
    if(q) f.Q.value = q;
    const g = ctx.createGain(); g.gain.value = 0.0001;
    src.connect(f); f.connect(g); g.connect(master);
    src.start();
    return g;
  }
  function lfoTo(param, rate, depth){
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = rate;
    const g = ctx.createGain(); g.gain.value = depth;
    o.connect(g); g.connect(param); o.start();
  }
  function ensureWeather(){
    if(!ready()) return null;
    if(wx) return wx;
    const brown = brownBuffer(4);
    const white = noiseBuf(4);
    wx = {
      windG:  loopLayer(brown, 'lowpass', 340, null),
      leafG:  loopLayer(white, 'bandpass', 2900, 1.1),
      rainHiG: loopLayer(white, 'highpass', 1100, null),
      rainLoG: loopLayer(white, 'lowpass', 5200, null)
    };
    // slow gusting so the wind breathes rather than hisses flat
    lfoTo(wx.windG.gain, 0.061, 0.20);
    lfoTo(wx.windG.gain, 0.017, 0.15);
    // leaves tick and settle faster than the wind that moves them
    lfoTo(wx.leafG.gain, 0.29, 0.075);
    lfoTo(wx.leafG.gain, 0.083, 0.055);
    return wx;
  }
  // rain 0..1, wind 0..1, leaves 0..1
  function setWeather(rain, wind, leaves){
    if(!ready()) return;
    const w = ensureWeather(); if(!w) return;
    const t = ctx.currentTime;
    const set = (g, v) => g.gain.setTargetAtTime(Math.max(0.0001, v), t, 0.7);
    set(w.windG,   wind   * 0.30);
    set(w.leafG,   leaves * 0.085);
    set(w.rainHiG, rain   * 0.26);
    set(w.rainLoG, rain   * 0.10);
  }
  function stopWeather(){
    if(!ready() || !wx) return;
    const t = ctx.currentTime;
    ['windG','leafG','rainHiG','rainLoG'].forEach(k => wx[k].gain.setTargetAtTime(0.0001, t, 0.4));
  }


  // A rusted iron gate: grinding noise sweeping through a bandpass, a metal
  // ring on top, and a low groan underneath as the weight swings.
  function gate(){
    if(!ready()) return;
    note('gate');
    const t0 = ctx.currentTime;
    const dur = 1.7;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf(dur);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 9;
    bp.frequency.setValueAtTime(420, t0);
    bp.frequency.linearRampToValueAtTime(780, t0 + dur*0.5);
    bp.frequency.linearRampToValueAtTime(350, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.50, t0 + 0.12);
    g.gain.exponentialRampToValueAtTime(0.30, t0 + dur*0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(bp); bp.connect(g); g.connect(master);
    src.start(t0); src.stop(t0 + dur);

    const osc = ctx.createOscillator(); osc.type = 'triangle'; osc.frequency.value = 880;
    const og = ctx.createGain(); env(og, t0, 0.01, 0.85, 0.05);
    osc.connect(og); og.connect(master); osc.start(t0); osc.stop(t0 + 1.0);

    const o2 = ctx.createOscillator(); o2.type = 'sawtooth';
    o2.frequency.setValueAtTime(96, t0);
    o2.frequency.linearRampToValueAtTime(62, t0 + dur);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 340;
    const g2 = ctx.createGain(); env(g2, t0, 0.28, dur - 0.35, 0.11);
    o2.connect(lp); lp.connect(g2); g2.connect(master);
    o2.start(t0); o2.stop(t0 + dur);
  }

  // A book leaving a shelf: a short air whoosh with paper flapping on top of
  // it, then nothing. The weight is in the low band; the flaps are the scare.
  function flutter(){
    note('flutter');
    if(!ready()) return;
    const t0 = ctx.currentTime;
    const dur = 0.55;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf(dur);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.3;
    bp.frequency.setValueAtTime(760, t0);
    bp.frequency.exponentialRampToValueAtTime(2300, t0 + 0.26);
    bp.frequency.exponentialRampToValueAtTime(620, t0 + dur);
    const g = ctx.createGain(); env(g, t0, 0.03, dur, 0.55);
    src.connect(bp); bp.connect(g); g.connect(master);
    src.start(t0); src.stop(t0 + dur);

    for(let i = 0; i < 5; i++){
      const tt = t0 + 0.05 + i*0.052 + Math.random()*0.02;
      const s2 = ctx.createBufferSource(); s2.buffer = noiseBuf(0.055);
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1700 + Math.random()*900;
      const g2 = ctx.createGain(); env(g2, tt, 0.004, 0.07, Math.max(0.05, 0.24 - i*0.038));
      s2.connect(hp); hp.connect(g2); g2.connect(master);
      s2.start(tt); s2.stop(tt + 0.08);
    }
  }

  // ── the library clock: a long-case that stopped at 3:17 ─────────────────────
  // A dead tick. Dry, wooden, and much too quiet for the size of the case.
  function tick(){
    note('tick');
    if(!ready()) return;
    const t0 = ctx.currentTime;
    const n  = ctx.createBufferSource(); n.buffer = noiseBuf(0.03);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass';
    bp.frequency.value = 2600 + Math.random() * 700; bp.Q.value = 11;
    const g  = ctx.createGain(); env(g, t0, 0.001, 0.035, 0.15);
    n.connect(bp); bp.connect(g); g.connect(master); n.start(t0); n.stop(t0 + 0.05);
    const o  = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(150, t0); o.frequency.exponentialRampToValueAtTime(88, t0 + 0.05);
    const og = ctx.createGain(); env(og, t0, 0.001, 0.05, 0.08);
    o.connect(og); og.connect(master); o.start(t0); o.stop(t0 + 0.09);
  }

  // The gear train trying to start and failing: a low saw wobble under a rattle
  // of slack teeth, then it gives out all at once instead of running down.
  function clockGrind(dur){
    dur = dur || 1.2;
    note('clockGrind');
    if(!ready()) return;
    const t0 = ctx.currentTime;
    const o  = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(46, t0); o.frequency.linearRampToValueAtTime(37, t0 + dur);
    const lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 7.5;
    const lg  = ctx.createGain(); lg.gain.value = 9; lfo.connect(lg); lg.connect(o.frequency);
    const lp  = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 430; lp.Q.value = 3;
    const g   = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.15, t0 + 0.18);
    g.gain.exponentialRampToValueAtTime(0.09, t0 + dur * 0.8);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(lp); lp.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + dur + 0.05); lfo.start(t0); lfo.stop(t0 + dur + 0.05);
    for(let i = 0; i < 7; i++){
      const tt = t0 + 0.08 + i * (dur - 0.25) / 7 + Math.random() * 0.03;
      const n  = ctx.createBufferSource(); n.buffer = noiseBuf(0.04);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass';
      bp.frequency.value = 1500 + Math.random() * 1400; bp.Q.value = 6;
      const ng = ctx.createGain(); env(ng, tt, 0.001, 0.05, 0.04 + Math.random() * 0.05);
      n.connect(bp); bp.connect(ng); ng.connect(master); n.start(tt); n.stop(tt + 0.07);
    }
  }

  // A cracked gong: inharmonic partials, one of them sharp, everything drifting
  // flat as it dies. `bend` pushes each strike further out of tune than the last.
  function chime(bend){
    note('chime');
    if(!ready()) return;
    bend = bend || 0;
    const t0 = ctx.currentTime;
    const f  = 392 * (1 - bend * 0.012);
    const parts = [[1,0.9,2.6],[2.02 + bend * 0.004,0.5,2.1],[2.97,0.32,1.5],[4.21,0.20,1.1],[5.63,0.12,0.8]];
    for(const [mul, amp, dur] of parts){
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(f * mul, t0);
      o.frequency.exponentialRampToValueAtTime(f * mul * (0.994 - bend * 0.002), t0 + dur);
      const g = ctx.createGain(); env(g, t0, 0.004, dur, 0.19 * amp);
      o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.1);
    }
    const n  = ctx.createBufferSource(); n.buffer = noiseBuf(0.06);
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3200;
    const ng = ctx.createGain(); env(ng, t0, 0.001, 0.06, 0.09);
    n.connect(hp); hp.connect(ng); ng.connect(master); n.start(t0); n.stop(t0 + 0.09);
  }

  // The whole thing, in order: a tick that should not be happening, the gear
  // train, three strikes for three o'clock, each worse than the last, then the
  // mechanism gives out mid-note and the room is quieter than it was before.
  function clockStopped(){
    note('clockStopped');
    if(!ready()) return;
    tick();
    setTimeout(() => { if(ready()) tick(); }, 430);
    setTimeout(() => { if(ready()) clockGrind(1.25); }, 900);
    const base = 2150;
    for(let i = 0; i < 3; i++) setTimeout(() => { if(ready()) chime(i); }, base + i * 1250);
    setTimeout(() => { if(ready()) click(); }, base + 3 * 1250 + 800);
  }

  // Feathers on boards. A dry rustle that stops the moment you look at it.
  function rattle(){
    note('rattle');
    if(!ready()) return;
    const t0 = ctx.currentTime;
    for(let i = 0; i < 9; i++){
      const tt = t0 + i * 0.055 + Math.random() * 0.03;
      const n  = ctx.createBufferSource(); n.buffer = noiseBuf(0.05);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass';
      bp.frequency.value = 2600 + Math.random() * 2600; bp.Q.value = 1.8;
      const g  = ctx.createGain(); env(g, tt, 0.002, 0.06, Math.max(0.03, 0.14 - i * 0.012));
      n.connect(bp); bp.connect(g); g.connect(master); n.start(tt); n.stop(tt + 0.08);
    }
  }

  return { unlock, creak, doorCreak, thud, slam, skitter, dropAnim, click, thunder, gate, flutter, setWeather, stopWeather,
           tick, clockGrind, chime, clockStopped, rattle };
})();
window.SFX = SFX;
