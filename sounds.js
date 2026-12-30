/* DJBruhh sound engine. Every instrument is generated in code, so there are no audio files to load. */
const Sounds = (() => {
  const SR = 44100, TAU = Math.PI * 2, cache = {};
  const hz = m => 440 * 2 ** ((m - 69) / 12);

  function toBuffer(d, peak = .8) {
    let max = 0;
    for (const v of d) max = Math.max(max, Math.abs(v));
    const g = max ? peak / max : 0, fade = 400;
    for (let i = 0; i < d.length; i++) d[i] *= g * Math.min(1, (d.length - i) / fade);
    const b = new AudioBuffer({ length: d.length, sampleRate: SR, numberOfChannels: 1 });
    b.copyToChannel(d, 0);
    return b;
  }

  // Piano: stacked, slightly stretched partials that die away faster the higher they are
  function piano(m) {
    const f = hz(m), d = new Float32Array(SR * 2.6), base = 1.1 + (m - 48) * .035;
    for (let k = 1; k <= 9; k++) {
      const fk = f * k * Math.sqrt(1 + .0004 * k * k);
      if (fk > 15000) break;
      const a = k ** -1.35 * (k === 7 ? .4 : 1), dec = base * (.7 + k * .45);
      for (const det of [.9996, 1.0005]) {
        const w = TAU * fk * det / SR;
        for (let i = 0; i < d.length; i++) d[i] += a * Math.sin(w * i) * Math.exp(-dec * i / SR);
      }
    }
    for (let i = 0; i < 900; i++) d[i] = d[i] * Math.min(1, i / 60) + (Math.random() - .5) * .35 * Math.exp(-i / 160);
    return toBuffer(d);
  }

  // Guitar and bass: Karplus-Strong plucked string
  function pluck(m, secs, bright, keep) {
    const f = hz(m), p = SR / f - .5;
    let n = Math.floor(p), fr = p - n;
    if (fr < .1) { n--; fr++; }
    const C = (1 - fr) / (1 + fr), line = new Float32Array(n), d = new Float32Array(SR * secs);
    let lp = 0;
    for (let i = 0; i < n; i++) line[i] = lp += bright * ((Math.random() * 2 - 1) - lp);
    const mean = line.reduce((a, b) => a + b, 0) / n;
    for (let i = 0; i < n; i++) line[i] -= mean;
    let prev = 0, ls = 0, la = 0;
    for (let i = 0, j = 0; i < d.length; i++) {
      const o = line[j], s = keep * .5 * (o + prev);
      prev = o;
      la = C * s + ls - C * la; ls = s;
      line[j] = la; d[i] = o;
      j = (j + 1) % n;
    }
    return toBuffer(d);
  }

  const noise = () => Math.random() * 2 - 1;
  const drumMakers = {
    36(d) { let p = 0; each(d, t => { p += TAU * (46 + 130 * Math.exp(-t * 32)) / SR; return Math.sin(p) * Math.exp(-t * 7.5) + noise() * .25 * Math.exp(-t * 300); }); },
    38(d) { let l = 0; each(d, t => { const n = noise(); l += .25 * (n - l); return (n - l) * .8 * Math.exp(-t * 17) + (Math.sin(TAU * 188 * t) + .5 * Math.sin(TAU * 330 * t)) * .7 * Math.exp(-t * 26); }); },
    42(d) { hat(d, 60); }, 46(d) { hat(d, 9); },
    39(d) { let l = 0, b = 0; each(d, t => { const n = noise(); l += .35 * (n - l); b += .1 * (l - b); let e = Math.exp(-Math.max(0, t - .03) * 20); if (t < .03) e = Math.exp(-(t % .01) * 260); return (l - b) * e; }); },
    45(d) { tom(d, 88); }, 50(d) { tom(d, 150); },
    49(d) { hat(d, 2.6, 1); }
  };
  function each(d, fn) { for (let i = 0; i < d.length; i++) d[i] = fn(i / SR); }
  function hat(d, dec, wash) {
    let l = 0; const fs = [3170, 4230, 5410, 6650, 7930, 9110];
    each(d, t => { const n = noise(); l += .6 * (n - l); let s = 0; for (const f of fs) s += Math.sign(Math.sin(TAU * f * t)); return ((n - l) * 1.4 + s * (wash ? .05 : .09)) * Math.exp(-t * dec); });
  }
  function tom(d, f) { let p = 0; each(d, t => { p += TAU * f * (1 + .7 * Math.exp(-t * 22)) / SR; return Math.sin(p) * Math.exp(-t * 6) + noise() * .12 * Math.exp(-t * 90); }); }
  const drumLen = { 36: .7, 38: .4, 42: .1, 46: .5, 39: .35, 45: .8, 50: .7, 49: 1.8 };

  function buffer(inst, m) {
    const key = inst + m;
    if (cache[key]) return cache[key];
    if (inst === 'piano') return cache[key] = piano(m);
    if (inst === 'guitar') return cache[key] = pluck(m, 2.4, .55, .9965);
    if (inst === 'bass') return cache[key] = pluck(m, 2.4, .16, .998);
    const d = new Float32Array(Math.floor(SR * (drumLen[m] || .4)));
    (drumMakers[m] || drumMakers[42])(d);
    return cache[key] = toBuffer(d, .9);
  }

  /* A rack is a mixer: one channel per sample, a shared room and echo, then a limiter.
     It works the same for live playback and for rendering the download. */
  function rack(ctx) {
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -9; lim.ratio.value = 8; lim.attack.value = .003; lim.release.value = .16;
    const master = ctx.createGain(); master.gain.value = .75;
    const out = ctx.createGain(); out.gain.value = .72;
    master.connect(lim); lim.connect(out); out.connect(ctx.destination);

    const room = ctx.createConvolver(), ir = ctx.createBuffer(2, ctx.sampleRate * 1.5, ctx.sampleRate);   // must match the device's own rate
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = noise() * (1 - i / d.length) ** 3; }
    room.buffer = ir;
    const roomIn = ctx.createGain(); roomIn.gain.value = .16;
    roomIn.connect(room); room.connect(master);

    const delay = ctx.createDelay(2), fb = ctx.createGain(); fb.gain.value = .38;
    delay.connect(fb); fb.connect(delay); delay.connect(master);

    const chans = {};
    return {
      ctx, master, chans,
      setEcho(sec) { delay.delayTime.value = Math.min(1.9, sec); },
      chan(id, fx) {
        let c = chans[id];
        if (!c) {
          c = chans[id] = { in: ctx.createGain(), lp: ctx.createBiquadFilter(), echo: ctx.createGain() };
          c.in.connect(c.lp); c.lp.connect(master); c.lp.connect(roomIn); c.lp.connect(c.echo); c.echo.connect(delay);
        }
        c.in.gain.value = fx.mute ? 0 : fx.vol;
        c.lp.frequency.value = Math.min(20000, 300 * 2 ** (fx.tone * 6.05));
        c.echo.gain.value = fx.echo * .7;
        return c;
      }
    };
  }

  const LEVEL = { piano: .55, guitar: .5, bass: .8, drums: .85, sax: .3, synth: .2 };

  /* Play one note at time t. Leave dur out for a held note. Returns { off(time), kill() }. */
  function note(r, chan, inst, m, t, dur) {
    const ctx = r.ctx, g = ctx.createGain(), srcs = [];
    g.connect(chan.in);
    const lvl = LEVEL[inst];
    let rel;
    if (inst === 'sax' || inst === 'synth') {
      const f = hz(m), lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.connect(g);
      const osc = (type, freq, vol) => {
        const o = ctx.createOscillator(), og = ctx.createGain();
        o.type = type; o.frequency.value = freq; og.gain.value = vol;
        o.connect(og); og.connect(lp); o.start(t); srcs.push(o); return o;
      };
      g.gain.setValueAtTime(0, t);
      if (inst === 'sax') {
        rel = .09;
        const a = osc('sawtooth', f, .8), b = osc('square', f * 1.002, .25);
        for (const o of [a, b]) { o.detune.setValueAtTime(-55, t); o.detune.linearRampToValueAtTime(0, t + .07); }
        const v = ctx.createOscillator(), vg = ctx.createGain();
        v.frequency.value = 5.3; vg.gain.setValueAtTime(0, t + .2); vg.gain.linearRampToValueAtTime(16, t + .6);
        v.connect(vg); vg.connect(a.detune); vg.connect(b.detune); v.start(t); srcs.push(v);
        const n = ctx.createBufferSource(), ng = ctx.createGain();
        n.buffer = breath(); n.loop = true; ng.gain.value = .12; n.connect(ng); ng.connect(lp); n.start(t); srcs.push(n);
        lp.Q.value = 1.8;
        lp.frequency.setValueAtTime(f * 1.5, t); lp.frequency.linearRampToValueAtTime(Math.min(9000, f * 5.5), t + .08); lp.frequency.linearRampToValueAtTime(Math.min(7000, f * 4), t + .4);
        g.gain.linearRampToValueAtTime(lvl, t + .045);
      } else {
        rel = .22;
        osc('sawtooth', f * .996, .6); osc('sawtooth', f * 1.004, .6); osc('square', f / 2, .4);
        lp.Q.value = 5;
        lp.frequency.setValueAtTime(Math.min(11000, f * 9), t); lp.frequency.exponentialRampToValueAtTime(Math.min(5000, f * 2.6), t + .35);
        g.gain.linearRampToValueAtTime(lvl, t + .008);
      }
    } else {
      rel = { piano: .3, bass: .1, guitar: 0, drums: 0 }[inst];   // 0 = always ring out
      const s = ctx.createBufferSource();
      s.buffer = buffer(inst, m); s.connect(g); s.start(t); srcs.push(s);
      g.gain.setValueAtTime(lvl, t);
    }
    const stopAll = at => srcs.forEach(s => { try { s.stop(at); } catch (e) {} });
    const v = {
      off(at) {
        if (!rel) return;
        at = Math.max(at, t + .06);
        g.gain.setTargetAtTime(0, at, rel / 3);
        stopAll(at + rel * 2);
      },
      kill() {
        const n = ctx.currentTime;
        g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, .012); stopAll(n + .08);
      }
    };
    srcs[0].onended = () => { g.disconnect(); v.over = true; };
    if (dur != null) v.off(t + dur);
    return v;
  }

  let br;
  function breath() { if (br) return br; const d = new Float32Array(SR); each(d, noise); return br = toBuffer(d, 1); }

  /* Play part of an imported file. */
  function clip(r, chan, buf, t, from, secs, rate) {
    const s = r.ctx.createBufferSource(), g = r.ctx.createGain();
    s.buffer = buf; s.playbackRate.value = rate; s.connect(g); g.connect(chan.in);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.8, t + .003);
    g.gain.setValueAtTime(.8, Math.max(t + .003, t + secs - .005)); g.gain.linearRampToValueAtTime(0, t + secs);
    s.start(t, from, secs * rate);
    const v = { off() {}, kill() { try { s.stop(); } catch (e) {} } };
    s.onended = () => { g.disconnect(); v.over = true; };
    return v;
  }

  function click(r, t, strong) {
    const o = r.ctx.createOscillator(), g = r.ctx.createGain();
    o.frequency.value = strong ? 1760 : 1175;
    g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + .06);
    o.connect(g); g.connect(r.ctx.destination); o.start(t); o.stop(t + .07);
    return { off() {}, kill() { try { o.stop(); } catch (e) {} } };
  }

  /* AudioBuffer -> file */
  const pcm = f => { const o = new Int16Array(f.length); for (let i = 0; i < f.length; i++) { const s = Math.max(-1, Math.min(1, f[i])); o[i] = s < 0 ? s * 32768 : s * 32767; } return o; };

  async function toMp3(buf, onProgress) {
    const enc = new lamejs.Mp3Encoder(2, buf.sampleRate, 192), L = pcm(buf.getChannelData(0)), R = pcm(buf.getChannelData(1)), out = [];
    for (let i = 0, k = 0; i < L.length; i += 1152, k++) {
      const c = enc.encodeBuffer(L.subarray(i, i + 1152), R.subarray(i, i + 1152));
      if (c.length) out.push(new Uint8Array(c));
      if (k % 150 === 0) { onProgress(i / L.length); await new Promise(r => setTimeout(r)); }
    }
    const end = enc.flush();
    if (end.length) out.push(new Uint8Array(end));
    return new Blob(out, { type: 'audio/mpeg' });
  }

  function toWav(buf) {
    const L = pcm(buf.getChannelData(0)), R = pcm(buf.getChannelData(1)), n = L.length * 4, v = new DataView(new ArrayBuffer(44 + n));
    const str = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    str(0, 'RIFF'); v.setUint32(4, 36 + n, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
    v.setUint32(24, buf.sampleRate, true); v.setUint32(28, buf.sampleRate * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n, true);
    for (let i = 0; i < L.length; i++) { v.setInt16(44 + i * 4, L[i], true); v.setInt16(46 + i * 4, R[i], true); }
    return new Blob([v], { type: 'audio/wav' });
  }

  return { SR, buffer, rack, note, clip, click, toMp3, toWav };
})();
