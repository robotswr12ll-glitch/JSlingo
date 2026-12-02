/* ============================================================
   HOLLOW COURTS — a liminal brutalist exploration game
   Single-file game logic. Three.js r128 (vendored), no assets.
   ============================================================ */
'use strict';

/* ---------------- utils ---------------- */
const R = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;
function fmtTime(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

/* ---------------- procedural canvas textures ---------------- */
function canvasTex(size, draw, repX, repY) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (repX) t.repeat.set(repX, repY || repX);
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = 4;
  return t;
}

function concreteDraw(base, blotch, grimeAmt) {
  return (g, s) => {
    g.fillStyle = base; g.fillRect(0, 0, s, s);
    // large tonal blotches
    for (let i = 0; i < 46; i++) {
      const x = R(0, s), y = R(0, s), r = R(20, 120);
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const dark = Math.random() < 0.5;
      gr.addColorStop(0, dark ? 'rgba(70,62,50,' + R(0.03, 0.10) + ')' : 'rgba(235,228,210,' + R(0.03, 0.08) + ')');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    // fine grain
    const id = g.getImageData(0, 0, s, s), d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      const n = (Math.random() - 0.5) * 18;
      d[i] += n; d[i + 1] += n; d[i + 2] += n;
    }
    g.putImageData(id, 0, 0);
    // formwork seams (horizontal board lines)
    g.strokeStyle = 'rgba(60,54,44,0.20)'; g.lineWidth = 1.4;
    for (let y = s / 4; y < s; y += s / 4) { g.beginPath(); g.moveTo(0, y + R(-2, 2)); g.lineTo(s, y + R(-2, 2)); g.stroke(); }
    // tie holes
    g.fillStyle = 'rgba(50,44,36,0.35)';
    for (let y = s / 4; y < s; y += s / 4) for (let x = s / 4; x < s; x += s / 4) {
      g.beginPath(); g.arc(x + R(-6, 6), y + R(-24, 24), R(2, 4), 0, TAU); g.fill();
    }
    // hairline cracks
    g.strokeStyle = 'rgba(45,40,32,0.35)'; g.lineWidth = 0.8;
    for (let i = 0; i < 7; i++) {
      let x = R(0, s), y = R(0, s); g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 14; k++) { x += R(-14, 14); y += R(4, 18); g.lineTo(x, y); }
      g.stroke();
    }
    // bottom grime
    if (grimeAmt) {
      const gr = g.createLinearGradient(0, s, 0, s * 0.55);
      gr.addColorStop(0, 'rgba(52,46,38,' + grimeAmt + ')'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, s, s);
    }
    // rain streak stains
    for (let i = 0; i < 12; i++) {
      const x = R(0, s), w = R(3, 14), h = R(s * 0.2, s * 0.9);
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(58,52,42,' + R(0.05, 0.16) + ')'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x, 0, w, h);
    }
  };
}

const texConcrete    = canvasTex(512, concreteDraw('#b3a892', 0, 0.28));
const texFloor       = canvasTex(512, concreteDraw('#a89d89', 0, 0.18), 6, 6);
const texDark        = canvasTex(512, concreteDraw('#8c8271', 0, 0.4));

const texDoorRed = canvasTex(256, (g, s) => {
  g.fillStyle = '#8f1a10'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 1600; i++) { g.fillStyle = 'rgba(0,0,0,' + R(0.02, 0.09) + ')'; g.fillRect(R(0, s), R(0, s), 2, 2); }
  g.strokeStyle = 'rgba(30,5,3,0.8)'; g.lineWidth = 5;
  g.strokeRect(18, 14, s - 36, s - 28);
  g.strokeRect(40, 36, s - 80, (s - 72) / 2 - 8);
  g.strokeRect(40, s / 2 + 8, s - 80, (s - 72) / 2 - 8);
  g.fillStyle = 'rgba(20,4,2,0.9)'; g.beginPath(); g.arc(s - 40, s / 2, 6, 0, TAU); g.fill();
});

const texDoorDrab = canvasTex(256, (g, s) => {
  g.fillStyle = '#5e4034'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 1600; i++) { g.fillStyle = 'rgba(0,0,0,' + R(0.03, 0.1) + ')'; g.fillRect(R(0, s), R(0, s), 2, 2); }
  g.strokeStyle = 'rgba(20,10,6,0.8)'; g.lineWidth = 5;
  g.strokeRect(18, 14, s - 36, s - 28);
  g.strokeRect(40, 36, s - 80, (s - 72) / 2 - 8);
  g.strokeRect(40, s / 2 + 8, s - 80, (s - 72) / 2 - 8);
  g.fillStyle = 'rgba(15,7,4,0.9)'; g.beginPath(); g.arc(s - 40, s / 2, 6, 0, TAU); g.fill();
});

const texWater = canvasTex(256, (g, s) => {
  g.fillStyle = '#2e4a56'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 60; i++) {
    g.strokeStyle = 'rgba(180,220,225,' + R(0.04, 0.16) + ')'; g.lineWidth = R(0.6, 2);
    const y = R(0, s); g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= s; x += 16) g.lineTo(x, y + Math.sin(x * 0.06 + i) * R(2, 7));
    g.stroke();
  }
  for (let i = 0; i < 26; i++) {
    const x = R(0, s), y = R(0, s), r = R(4, 26);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(220,240,240,' + R(0.05, 0.18) + ')'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  }
}, 2, 2);

const texShaft = canvasTex(128, (g, s) => {
  const gr = g.createLinearGradient(0, 0, 0, s);
  gr.addColorStop(0, 'rgba(255,236,200,0.55)'); gr.addColorStop(0.7, 'rgba(255,236,200,0.12)'); gr.addColorStop(1, 'rgba(255,236,200,0)');
  g.fillStyle = gr; g.fillRect(0, 0, s, s);
});
texShaft.encoding = THREE.sRGBEncoding;

const texDust = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,244,220,1)'); gr.addColorStop(0.4, 'rgba(255,244,220,0.35)'); gr.addColorStop(1, 'rgba(255,244,220,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
})();

/* ---------------- shared materials ---------------- */
const MAT = {
  wall:   new THREE.MeshStandardMaterial({ map: texConcrete, roughness: 0.96, metalness: 0.0 }),
  floor:  new THREE.MeshStandardMaterial({ map: texFloor,    roughness: 0.97, metalness: 0.0 }),
  dark:   new THREE.MeshStandardMaterial({ map: texDark,     roughness: 0.98, metalness: 0.0 }),
  column: new THREE.MeshStandardMaterial({ map: texConcrete, roughness: 0.94, metalness: 0.0 }),
  step:   new THREE.MeshStandardMaterial({ map: texConcrete, roughness: 0.96, metalness: 0.0 }),
  trim:   new THREE.MeshStandardMaterial({ color: 0x6f675a,  roughness: 0.9,  metalness: 0.05 }),
  doorRed: new THREE.MeshStandardMaterial({ map: texDoorRed, roughness: 0.6, emissive: 0xff2410, emissiveIntensity: 0.55 }),
  doorDrab: new THREE.MeshStandardMaterial({ map: texDoorDrab, roughness: 0.8 }),
  water:  new THREE.MeshStandardMaterial({ map: texWater, roughness: 0.15, metalness: 0.35, emissive: 0x1a3040, emissiveIntensity: 0.5, transparent: true, opacity: 0.94 }),
  black:  new THREE.MeshBasicMaterial({ color: 0x050505 }),
  glow:   new THREE.MeshBasicMaterial({ color: 0xffe9c4, transparent: true, opacity: 0.85, fog: false }),
  white:  new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }),
};
MAT.wall.side = THREE.DoubleSide;

/* ============================================================
   AUDIO — everything synthesized with WebAudio
   ============================================================ */
const AU = {
  ctx: null, master: null, sfx: null, verb: null, verbGain: null,
  ready: false, noiseBuf: null,
  padFilter: null, padGain: null, padHigh: null, rumbleGain: null,
  windGain: null, humGain: null, droneGain: null,
  nextDrip: 0,

  init() {
    if (this.ready) return;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const ctx = this.ctx = new C();
    this.master = ctx.createGain(); this.master.gain.value = 0.9;
    this.master.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.gain.value = 1; this.sfx.connect(this.master);

    // generated hall reverb
    this.verb = ctx.createConvolver();
    this.verb.buffer = this.impulse(2.6, 2.8);
    this.verbGain = ctx.createGain(); this.verbGain.gain.value = 0.55;
    this.verb.connect(this.verbGain); this.verbGain.connect(this.master);

    // shared noise buffer (2s white)
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
    this.noiseBuf = buf;

    // ---- room tone: looped brown-ish noise, very low
    const room = ctx.createBufferSource(); room.buffer = buf; room.loop = true;
    const roomLP = ctx.createBiquadFilter(); roomLP.type = 'lowpass'; roomLP.frequency.value = 160;
    const roomG = ctx.createGain(); roomG.gain.value = 0.045;
    room.connect(roomLP); roomLP.connect(roomG); roomG.connect(this.master); room.start();

    // ---- ambient pad: detuned low saws through lowpass
    this.padFilter = ctx.createBiquadFilter(); this.padFilter.type = 'lowpass'; this.padFilter.frequency.value = 200;
    this.padGain = ctx.createGain(); this.padGain.gain.value = 0.05;
    const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 55;
    const o2 = ctx.createOscillator(); o2.type = 'sawtooth'; o2.frequency.value = 55.35;
    const o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = 110.2;
    const g3 = ctx.createGain(); g3.gain.value = 0.4;
    o1.connect(this.padFilter); o2.connect(this.padFilter); o3.connect(g3); g3.connect(this.padFilter);
    this.padFilter.connect(this.padGain); this.padGain.connect(this.master);
    // dissonant partial that fades in as battery dies
    this.padHigh = ctx.createGain(); this.padHigh.gain.value = 0;
    const o4 = ctx.createOscillator(); o4.type = 'sine'; o4.frequency.value = 220.7;
    const o5 = ctx.createOscillator(); o5.type = 'sine'; o5.frequency.value = 233.1;
    o4.connect(this.padHigh); o5.connect(this.padHigh); this.padHigh.connect(this.master);
    o1.start(); o2.start(); o3.start(); o4.start(); o5.start();
    // slow swell LFO on pad
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.045;
    const lfoG = ctx.createGain(); lfoG.gain.value = 0.018;
    lfo.connect(lfoG); lfoG.connect(this.padGain.gain); lfo.start();

    // ---- drifter rumble (gain driven per-frame)
    const rs = ctx.createOscillator(); rs.type = 'sawtooth'; rs.frequency.value = 36;
    const rs2 = ctx.createOscillator(); rs2.type = 'sine'; rs2.frequency.value = 48.5;
    const rlp = ctx.createBiquadFilter(); rlp.type = 'lowpass'; rlp.frequency.value = 120;
    this.rumbleGain = ctx.createGain(); this.rumbleGain.gain.value = 0;
    rs.connect(rlp); rs2.connect(rlp); rlp.connect(this.rumbleGain); this.rumbleGain.connect(this.master);
    rs.start(); rs2.start();

    // ---- wind (zone 3)
    const w = ctx.createBufferSource(); w.buffer = buf; w.loop = true; w.playbackRate.value = 0.4;
    const wbp = ctx.createBiquadFilter(); wbp.type = 'bandpass'; wbp.frequency.value = 340; wbp.Q.value = 0.6;
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
    w.connect(wbp); wbp.connect(this.windGain); this.windGain.connect(this.master); w.start();
    const wlfo = ctx.createOscillator(); wlfo.frequency.value = 0.13;
    const wlg = ctx.createGain(); wlg.gain.value = 0.03;
    wlfo.connect(wlg); wlg.connect(this.windGain.gain); wlfo.start();

    // ---- socket hum
    const h1 = ctx.createOscillator(); h1.type = 'sine'; h1.frequency.value = 100;
    const h2 = ctx.createOscillator(); h2.type = 'sine'; h2.frequency.value = 200;
    const h2g = ctx.createGain(); h2g.gain.value = 0.3;
    this.humGain = ctx.createGain(); this.humGain.gain.value = 0;
    h1.connect(this.humGain); h2.connect(h2g); h2g.connect(this.humGain);
    this.humGain.connect(this.master); h1.start(); h2.start();

    // ---- final gate drone (silent until unlocked)
    this.droneGain = ctx.createGain(); this.droneGain.gain.value = 0;
    const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 300;
    [36.7, 55, 73.4, 110.05].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = i < 2 ? 'sawtooth' : 'sine'; o.frequency.value = f;
      const og = ctx.createGain(); og.gain.value = i < 2 ? 0.5 : 0.3;
      o.connect(og); og.connect(dlp); o.start();
    });
    dlp.connect(this.droneGain); this.droneGain.connect(this.master);

    this.ready = true;
    this.nextDrip = ctx.currentTime + 3;
  },

  impulse(dur, decay) {
    const rate = this.ctx.sampleRate, len = rate * dur;
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  },

  env(g, t, peak, dec) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
  },

  step(inten) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    s.playbackRate.value = R(0.7, 1.1);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass';
    bp.frequency.value = R(320, 720) + inten * 200; bp.Q.value = 0.9;
    const g = ctx.createGain(); this.env(g, t, 0.05 + inten * 0.09, 0.10);
    s.connect(bp); bp.connect(g); g.connect(this.sfx); g.connect(this.verb);
    s.start(t); s.stop(t + 0.15);
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(85, t);
    o.frequency.exponentialRampToValueAtTime(48, t + 0.07);
    const og = ctx.createGain(); this.env(og, t, 0.03 + inten * 0.04, 0.08);
    o.connect(og); og.connect(this.sfx); o.start(t); o.stop(t + 0.1);
  },

  shutter() {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    [[0, 2600], [0.075, 1600]].forEach(([dt, f]) => {
      const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = f;
      const g = ctx.createGain(); this.env(g, t + dt, 0.22, 0.045);
      s.connect(hp); hp.connect(g); g.connect(this.sfx);
      s.start(t + dt); s.stop(t + dt + 0.08);
    });
    const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 170;
    const og = ctx.createGain(); this.env(og, t + 0.02, 0.10, 0.05);
    o.connect(og); og.connect(this.sfx); o.start(t + 0.02); o.stop(t + 0.1);
  },

  chime(panner, dist) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const base = [523.3, 659.3, 784][Math.floor(Math.random() * 3)];
    [1, 1.5, 2.02].forEach((m, i) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = base * m + R(-2, 2);
      const g = ctx.createGain();
      const peak = 0.05 / (1 + dist * 0.10) / (i + 1);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + 0.03 + i * 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
      o.connect(g); g.connect(panner);
      o.start(t); o.stop(t + 2);
    });
  },

  makePanner(x, y, z) {
    const p = this.ctx.createPanner();
    p.panningModel = 'HRTF'; p.distanceModel = 'inverse';
    p.refDistance = 4; p.maxDistance = 60; p.rolloffFactor = 1.2;
    p.setPosition(x, y, z);
    p.connect(this.sfx); p.connect(this.verb);
    return p;
  },

  scare() {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf; s.playbackRate.value = 0.8;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
    lp.frequency.setValueAtTime(5000, t); lp.frequency.exponentialRampToValueAtTime(180, t + 0.7);
    const g = ctx.createGain(); this.env(g, t, 0.55, 0.75);
    s.connect(lp); lp.connect(g); g.connect(this.master); s.start(t); s.stop(t + 0.8);
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(32, t + 0.9);
    const og = ctx.createGain(); this.env(og, t, 0.4, 0.95);
    o.connect(og); og.connect(this.master); o.start(t); o.stop(t + 1);
  },

  ui() {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 840;
    const g = ctx.createGain(); this.env(g, t, 0.05, 0.05);
    o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 0.07);
  },

  recharge() {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(720, t + 0.7);
    const g = ctx.createGain(); this.env(g, t, 0.12, 0.8);
    o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 0.9);
  },

  unlockDrone() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.droneGain.gain.setValueAtTime(0.0001, t);
    this.droneGain.gain.exponentialRampToValueAtTime(0.20, t + 4.5);
  },

  drip() {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'sine';
    const f = R(700, 1600);
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.24, t + 0.16);
    const g = ctx.createGain(); this.env(g, t, R(0.05, 0.13), 0.22);
    o.connect(g); g.connect(this.verb); g.connect(this.sfx);
    o.start(t); o.stop(t + 0.3);
  },

  // per-frame driver
  update(dt, playerPos, fwd, battery, zone) {
    if (!this.ready) return;
    const L = this.ctx.listener;
    if (L.setPosition) {
      L.setPosition(playerPos.x, playerPos.y, playerPos.z);
      L.setOrientation(fwd.x, fwd.y, fwd.z, 0, 1, 0);
    }
    const low = 1 - battery / 100;
    this.padFilter.frequency.value = 180 + low * 620;
    this.padHigh.gain.value = low * low * 0.035;
    this.padGain.gain.value = 0.045 + low * 0.03;
    this.windGain.gain.value = zone === 2 ? 0.055 : 0.0;
    const now = this.ctx.currentTime;
    if (now > this.nextDrip) { this.drip(); this.nextDrip = now + R(3, 9); }
  }
};

/* ============================================================
   RENDERER / SCENE / LIGHTING / POST
   ============================================================ */
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xc7b096, 0.0105);

const camera = new THREE.PerspectiveCamera(71, innerWidth / innerHeight, 0.1, 1600);

// sky dome (follows camera)
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(900, 24, 16),
  new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {},
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `varying vec3 vP;
      void main(){
        float h = normalize(vP).y;
        vec3 zen = vec3(0.145,0.36,0.62);
        vec3 hor = vec3(0.83,0.74,0.60);
        vec3 gnd = vec3(0.62,0.55,0.44);
        vec3 c = h > 0.0 ? mix(hor, zen, smoothstep(0.02, 0.55, h)) : mix(hor, gnd, smoothstep(0.0, -0.3, h));
        gl_FragColor = vec4(c, 1.0);
      }`
  })
);
sky.frustumCulled = false;
scene.add(sky);

// harsh sun + bounce
const SUN_DIR = new THREE.Vector3(0.62, 0.48, 0.40).normalize();
const sun = new THREE.DirectionalLight(0xffe2b0, 1.75);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -70; sun.shadow.camera.right = 70;
sun.shadow.camera.top = 70; sun.shadow.camera.bottom = -70;
sun.shadow.camera.near = 10; sun.shadow.camera.far = 260;
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
scene.add(sun); scene.add(sun.target);

const hemi = new THREE.HemisphereLight(0x86a8d4, 0x8a7a60, 0.42);
scene.add(hemi);
const amb = new THREE.AmbientLight(0xffe8cc, 0.14);
scene.add(amb);

/* ---- post-processing: scene -> RT -> grain/CA/vignette/darkness quad ---- */
const RT_SCALE = 1.3;
let rt = new THREE.WebGLRenderTarget(innerWidth * RT_SCALE, innerHeight * RT_SCALE, {
  minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter
});
const postMat = new THREE.ShaderMaterial({
  uniforms: {
    tDiffuse: { value: rt.texture }, uTime: { value: 0 },
    uDark: { value: 0 }, uFlash: { value: 0 }, uRed: { value: 0 },
    uGrain: { value: 0.055 }, uCA: { value: 0.0016 }, uVig: { value: 0.30 }
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime,uDark,uFlash,uRed,uGrain,uCA,uVig;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    void main(){
      vec2 uv = vUv; vec2 d = uv - 0.5; float r2 = dot(d,d);
      float ca = uCA * (1.0 + r2*9.0);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + d*ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - d*ca).b;
      float vig = smoothstep(0.95, 0.18, r2*(1.4+uVig));
      col *= mix(1.0, vig, 0.5 + uVig);
      float g = hash(uv*vec2(1731.0,971.0) + fract(uTime)*7.13);
      col += (g-0.5) * uGrain * (1.0 + uDark*2.5);
      col *= (1.0 - uDark);
      col = mix(col, vec3(0.42,0.015,0.01), uRed * smoothstep(0.05, 0.85, r2 + 0.25));
      col = mix(col, vec3(1.0,0.98,0.94), uFlash);
      gl_FragColor = vec4(col, 1.0);
    }`,
  depthWrite: false, depthTest: false
});
const postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat);
postQuad.frustumCulled = false;
const postScene = new THREE.Scene(); postScene.add(postQuad);
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

// post state drivers
let flashV = 0, redV = 0, shakeV = 0;

/* ---- dust motes drifting near the player ---- */
const DUST_N = 320;
const dustPos = new Float32Array(DUST_N * 3);
const dustVel = [];
for (let i = 0; i < DUST_N; i++) {
  dustPos[i * 3] = R(-20, 20); dustPos[i * 3 + 1] = R(0, 12); dustPos[i * 3 + 2] = R(-20, 20);
  dustVel.push({ x: R(-0.12, 0.12), y: R(-0.10, -0.03), z: R(-0.12, 0.12) });
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
  map: texDust, size: 0.055, transparent: true, opacity: 0.55,
  depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
}));
dust.frustumCulled = false;
scene.add(dust);

function updateDust(dt, px, py, pz) {
  const a = dustGeo.attributes.position.array;
  for (let i = 0; i < DUST_N; i++) {
    const j = i * 3, v = dustVel[i];
    a[j] += v.x * dt + Math.sin(perf * 0.4 + i) * 0.02 * dt;
    a[j + 1] += v.y * dt;
    a[j + 2] += v.z * dt;
    // wrap around player
    if (a[j] - px > 20) a[j] -= 40; if (a[j] - px < -20) a[j] += 40;
    if (a[j + 2] - pz > 20) a[j + 2] -= 40; if (a[j + 2] - pz < -20) a[j + 2] += 40;
    if (a[j + 1] < py - 4) a[j + 1] += 14; if (a[j + 1] > py + 10) a[j + 1] -= 14;
  }
  dustGeo.attributes.position.needsUpdate = true;
}

/* ============================================================
   WORLD KIT + LEVEL GEOMETRY (3 zones)
   ============================================================ */
const zoneOrigin = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(2000, 0, 0), new THREE.Vector3(4000, 0, 0)];
const zoneName = ['01 — COURTYARD RING', '02 — STAIR LABYRINTH', '03 — SKY BRIDGE'];
const colliders = [[], [], []];
const rayMeshes = [[], [], []];
const portals = [];
const sockets = [];
const anomalies = [];
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 10);
const instCol = [[], [], []], instStep = [[], [], []], instPost = [[], [], []];

function uvScale(geo, sx, sy) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * sx, uv.getY(i) * sy);
  return geo;
}
function addCollider(zone, x, y, z, w, h, d) {
  const o = zoneOrigin[zone];
  colliders[zone].push({ x0: x + o.x - w / 2, y0: y, z0: z + o.z - d / 2, x1: x + o.x + w / 2, y1: y + h, z1: z + o.z + d / 2 });
}
function solid(zone, x, y, z, w, h, d, mat, opts) {
  opts = opts || {};
  const geo = uvScale(new THREE.BoxGeometry(w, h, d), Math.max(w, d) / 3.2, Math.max(h, Math.min(w, d)) / 3.2);
  const m = new THREE.Mesh(geo, mat || MAT.wall);
  const o = zoneOrigin[zone];
  m.position.set(x + o.x, y + h / 2, z + o.z);
  m.castShadow = opts.cast !== false;
  m.receiveShadow = true;
  scene.add(m);
  if (!opts.noCollide) addCollider(zone, x, y, z, w, h, d);
  if (!opts.noRay) rayMeshes[zone].push(m);
  return m;
}
function addColumn(zone, x, y, z, r, h) {
  const o = zoneOrigin[zone];
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(x + o.x, y + h / 2, z + o.z),
    new THREE.Quaternion(), new THREE.Vector3(r, h, r));
  instCol[zone].push(m);
  addCollider(zone, x, y, z, r * 1.6, h, r * 1.6);
}
function addSteps(zone, x, y, z, dx, dz, count, w, rise, run) {
  // solid staircase ascending toward (dx,dz); (x,z) = base start edge center
  const o = zoneOrigin[zone];
  for (let i = 0; i < count; i++) {
    const cx = x + o.x + dx * run * (i + 0.5), cz = z + o.z + dz * run * (i + 0.5);
    const h = rise * (i + 1);
    const sx = dx === 0 ? w : run, sz = dz === 0 ? w : run;
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(cx, y + h / 2, cz), new THREE.Quaternion(), new THREE.Vector3(sx, h, sz));
    instStep[zone].push(m);
    addCollider(zone, x + dx * run * (i + 0.5), y, z + dz * run * (i + 0.5), sx, h, sz);
  }
}
function addRail(zone, x, y, z, len, alongX) {
  // instanced balusters + handrail + invisible collider wall
  const o = zoneOrigin[zone];
  const n = Math.floor(len / 2) + 1;
  for (let i = 0; i < n; i++) {
    const t = -len / 2 + i * (len / (n - 1));
    const px = x + (alongX ? t : 0) + o.x, pz = z + (alongX ? 0 : t) + o.z;
    instPost[zone].push(new THREE.Matrix4().compose(
      new THREE.Vector3(px, y + 0.55, pz), new THREE.Quaternion(), new THREE.Vector3(0.09, 1.1, 0.09)));
  }
  const hw = alongX ? len : 0.14, hd = alongX ? 0.14 : len;
  solid(zone, x, y + 1.02, z, hw, 0.1, hd, MAT.trim, { noRay: true });
  addCollider(zone, x, y, z, alongX ? len : 0.25, 1.15, alongX ? 0.25 : len);
}
function glowPlane(zone, x, y, z, w, h, rotY, color, opacity) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: opacity, side: THREE.DoubleSide, fog: false }));
  const o = zoneOrigin[zone];
  m.position.set(x + o.x, y, z + o.z); m.rotation.y = rotY;
  scene.add(m);
  return m;
}
function lightShaft(zone, x, yTop, z, w, len) {
  // slanted additive plane following the sun direction
  const g = new THREE.PlaneGeometry(w, len);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({
    map: texShaft, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide, fog: false
  }));
  const o = zoneOrigin[zone];
  const top = new THREE.Vector3(x + o.x, yTop, z + o.z);
  const bot = top.clone().addScaledVector(SUN_DIR, -len / Math.max(SUN_DIR.y, 0.2));
  m.position.copy(top).add(bot).multiplyScalar(0.5);
  m.lookAt(bot.clone().add(new THREE.Vector3(0, 0, 1)));
  m.rotateX(Math.PI / 2 - Math.atan2(SUN_DIR.y, Math.hypot(SUN_DIR.x, SUN_DIR.z)));
  m.rotateY(Math.atan2(SUN_DIR.x, SUN_DIR.z));
  scene.add(m);
  return m;
}
function portalZ(zone, x, y, z, dest) {
  solid(zone, x - 1.8, y, z, 0.6, 4.2, 1.0);
  solid(zone, x + 1.8, y, z, 0.6, 4.2, 1.0);
  solid(zone, x, y + 3.5, z, 4.2, 0.7, 1.0);
  glowPlane(zone, x, y + 1.75, z, 3.0, 3.5, 0, 0xffe9c4, 0.5);
  portals.push({ zone: zone, x: x + zoneOrigin[zone].x, y: y, z: z + zoneOrigin[zone].z, r: 1.3, dest: dest });
}
function makeSocket(zone, x, y, z, rotY) {
  const o = zoneOrigin[zone];
  const g = new THREE.Group();
  const boxM = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, 0.16), MAT.trim);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.5),
    new THREE.MeshBasicMaterial({ color: 0xffc45e, fog: false }));
  face.position.z = 0.09;
  g.add(boxM); g.add(face);
  g.position.set(x + o.x, y, z + o.z); g.rotation.y = rotY;
  scene.add(g);
  sockets.push({ zone: zone, x: x + o.x, y: y, z: z + o.z, charge: 60, face: face });
}

/* ---------------- ZONE 1 · COURTYARD RING ---------------- */
function buildZone1() {
  const Z = 0;
  solid(Z, 0, -1, 0, 150, 1, 150, MAT.floor, { cast: false });       // ground
  // outer walls (h 8)
  solid(Z, -33, 0, -64, 62, 8, 1.2); solid(Z, 33, 0, -64, 62, 8, 1.2); // north (portal gap)
  solid(Z, 0, 3.8, -64, 6, 4.2, 1.2);                                   // north lintel
  solid(Z, 0, 0, 64, 130, 8, 1.2);                                      // south
  // east/west walls with tall slit windows (y2..6)
  for (const sx of [-64, 64]) {
    for (let i = 0; i < 5; i++) {
      const zc = -52 + i * 26;
      solid(Z, sx, 0, zc, 1.2, 8, 18);
      if (i < 4) { solid(Z, sx, 0, zc + 13, 1.2, 2, 8); solid(Z, sx, 6, zc + 13, 1.2, 2, 8); }
    }
  }
  // central block (x±14, z±12, h10)
  solid(Z, -7.75, 0, 12, 12.5, 10, 1); solid(Z, 7.75, 0, 12, 12.5, 10, 1);
  solid(Z, 0, 3, 12, 4, 7, 1);                                          // south face + door lintel
  solid(Z, -7.75, 0, -12, 12.5, 10, 1); solid(Z, 7.75, 0, -12, 12.5, 10, 1);
  solid(Z, 0, 3, -12, 4, 7, 1);                                         // north face
  solid(Z, -14, 0, 0, 1, 10, 25);                                       // west
  solid(Z, 14, 0, -7.25, 1, 10, 9.5); solid(Z, 14, 0, 7.25, 1, 10, 9.5);// east + window
  solid(Z, 14, 0, 0, 1, 2, 5); solid(Z, 14, 5, 0, 1, 5, 5);
  // roof with skylight hole (x -7.4..-4.6, z -1..1)
  solid(Z, 0, 10, -6.5, 30, 1, 11); solid(Z, 0, 10, 6.5, 30, 1, 11);
  solid(Z, -10.75, 10, 0, 6.5, 1, 2); solid(Z, 4.75, 10, 0, 18.5, 1, 2);
  lightShaft(Z, -6, 10, 0, 2.6, 9);
  // interior bench
  solid(Z, 8, 0, -8, 4, 0.6, 1.4, MAT.trim);
  // landmark drab door on south face
  const ld = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.6, 0.14), MAT.doorDrab);
  ld.position.set(8, 1.3, 12.56); scene.add(ld);
  // colonnade rows (skip west z=20 → anomaly pillar lives there)
  for (let z = -48; z <= 48; z += 8) {
    addColumn(Z, 24, 0, z, 0.45, 7);
    if (z !== 20) addColumn(Z, -24, 0, z, 0.45, 7);
  }
  solid(Z, 24, 7, 0, 1.5, 1, 104); solid(Z, -24, 7, 0, 1.5, 1, 104);    // architraves
  // north plinth + steps + portal
  solid(Z, 0, 0, -58, 40, 1.2, 12);
  addSteps(Z, 0, 0, -50, 0, -1, 3, 12, 0.4, 0.7);
  portalZ(Z, 0, 1.2, -63.5, { zone: 1, x: 2000, y: 0, z: 44, yaw: 0 });
  // corner courts
  solid(Z, 34, 0, -49, 1, 5, 30);                                       // NE tree court
  solid(Z, 38, 0, -34, 7, 5, 1); solid(Z, 54, 0, -34, 18, 5, 1);
  buildDeadTree(Z, 49, 0, -49);
  solid(Z, 34, 0, 49, 1, 5, 30);                                        // SE socket court
  solid(Z, 38, 0, 34, 7, 5, 1); solid(Z, 54, 0, 34, 18, 5, 1);
  solid(Z, 44, 0, 50, 4, 0.5, 1.2, MAT.trim); solid(Z, 54, 0, 44, 3, 0.5, 1.2, MAT.trim);
  makeSocket(Z, 63.2, 1.15, 44, -Math.PI / 2);
  solid(Z, -34, 0, -49, 1, 5, 30);                                      // NW floating-door court
  solid(Z, -38, 0, -34, 7, 5, 1); solid(Z, -54, 0, -34, 18, 5, 1);
  // SW column field + socket
  for (let ix = 0; ix < 3; ix++) for (let iz = 0; iz < 3; iz++)
    addColumn(Z, -51 + ix * 5, 0, 41 + iz * 5, 0.5, 6);
  makeSocket(Z, -40, 1.15, 63.2, Math.PI);
  // scattered motif slabs
  solid(Z, -40, 0, 8, 6, 1.1, 2, MAT.dark);
  solid(Z, 40, 0, -8, 2, 1.1, 6, MAT.dark);
  lightShaft(Z, 40, 8, 20, 3, 8);
}

function buildDeadTree(Z, x, y, z) {
  const o = zoneOrigin[Z];
  const mat = new THREE.MeshStandardMaterial({ color: 0x2c261f, roughness: 1 });
  const g = new THREE.Group();
  (function branch(p, dir, len, r, depth) {
    const end = p.clone().addScaledVector(dir, len);
    const geo = new THREE.CylinderGeometry(r * 0.55, r, len, 5);
    const m = new THREE.Mesh(geo, mat);
    m.position.copy(p).add(end).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    m.castShadow = true;
    g.add(m);
    if (depth > 0) {
      const n = depth === 3 ? 3 : 2;
      for (let i = 0; i < n; i++) {
        const nd = dir.clone()
          .add(new THREE.Vector3(R(-0.9, 0.9), R(0.1, 0.7), R(-0.9, 0.9))).normalize();
        branch(end, nd, len * R(0.5, 0.7), r * 0.55, depth - 1);
      }
    }
  })(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.08, 1, 0.04).normalize(), 2.6, 0.28, 3);
  g.position.set(x + o.x, y, z + o.z);
  scene.add(g);
  addCollider(Z, x, y, z, 0.8, 3, 0.8);
}

/* ---------------- ZONE 2 · STAIR LABYRINTH ---------------- */
function buildZone2() {
  const Z = 1;
  solid(Z, 0, -1, 9, 54, 1, 80, MAT.floor, { cast: false });
  // shell walls h16
  solid(Z, -15, 0, 48, 22, 16, 1.2); solid(Z, 15, 0, 48, 22, 16, 1.2);   // south + portal gap
  solid(Z, 0, 3.8, 48, 8, 12.2, 1.2);
  solid(Z, 0, 0, -30, 53, 16, 1.2);                                     // north
  for (const sx of [-26, 26]) {                                         // east/west with high slits
    for (let i = 0; i < 4; i++) {
      const zc = -22.5 + i * 21;
      solid(Z, sx, 0, zc, 1.2, 16, 15);
      if (i < 3) { solid(Z, sx, 0, zc + 10.5, 1.2, 10, 6); solid(Z, sx, 14, zc + 10.5, 1.2, 2, 6); }
    }
  }
  // roof y16 with two skylight holes
  solid(Z, -14, 16, 34, 24, 1, 28); solid(Z, 14, 16, 34, 24, 1, 28);
  solid(Z, 0, 16, 26, 5, 1, 12); solid(Z, 0, 16, 42, 5, 1, 12);          // hole x±2, z 32..36
  solid(Z, 9, 16, -19, 34, 1, 22); solid(Z, -21, 16, -19, 10, 1, 22);
  solid(Z, -11.5, 16, -26, 7, 1, 8); solid(Z, -11.5, 16, -13, 7, 1, 10); // hole x -15..-8, z -22..-18
  lightShaft(Z, 0, 16, 34, 3.6, 15);
  lightShaft(Z, -11.5, 16, -20, 3.2, 15);
  // entry portal (back to zone 1)
  portalZ(Z, 0, 0, 47.4, { zone: 0, x: 0, y: 1.2, z: -59, yaw: Math.PI });
  // L1 west platform y4.5 + flight from hall
  solid(Z, -17, 4.0, -0.5, 18, 0.5, 15);
  addSteps(Z, -17, 0, 12, 0, -1, 10, 3, 0.45, 0.5);
  // bridge across at y4.5
  solid(Z, 0, 4.0, 2, 16, 0.5, 3);
  addRail(Z, 0, 4.5, 0.6, 16, true); addRail(Z, 0, 4.5, 3.4, 16, true);
  // L1 east platform + flight to north gallery y9
  solid(Z, 17, 4.0, -0.5, 18, 0.5, 15);
  addSteps(Z, 17, 4.5, -8, 0, -1, 10, 3, 0.45, 0.5);
  // platform edge rails (hall side) — split with a gap at the bridge landing (z 0.5..3.5)
  addRail(Z, -8, 4.5, -3.9, 8.2, false); addRail(Z, -8, 4.5, 5.4, 3.2, false);
  addRail(Z, 8, 4.5, -3.9, 8.2, false);  addRail(Z, 8, 4.5, 5.4, 3.2, false);
  // north gallery y9 (full width) — with stairwell opening (x 15.5..18.5, z -8..-13) over the east flight
  solid(Z, -5.25, 8.5, -19, 41.5, 0.5, 22);
  solid(Z, 22.25, 8.5, -19, 7.5, 0.5, 22);
  solid(Z, 17, 8.5, -21.5, 3, 0.5, 17);
  solid(Z, -5.5, 9, -8, 41.0, 1.0, 0.18, MAT.trim, { noRay: true });
  solid(Z, 22.5, 9, -8, 7.0, 1.0, 0.18, MAT.trim, { noRay: true });
  addCollider(Z, -5.5, 9, -8, 41.0, 1.0, 0.18); addCollider(Z, 22.5, 9, -8, 7.0, 1.0, 0.18);
  // repeated doorway motif along gallery north wall (fake doors)
  for (let i = 0; i < 5; i++) {
    const x = -20 + i * 9;
    if (x === -2) continue;
    const d = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.2, 0.14), MAT.doorDrab);
    d.position.set(x + 2000, 10.6, -29.3); scene.add(d);
  }
  // top room (portal to zone 3)
  solid(Z, -3.75, 9, -20, 4.5, 4, 0.8); solid(Z, 3.75, 9, -20, 4.5, 4, 0.8);
  solid(Z, 0, 12.2, -20, 12, 0.8, 0.8);
  solid(Z, -6, 9, -25, 0.8, 4, 10.8); solid(Z, 6, 9, -25, 0.8, 4, 10.8);
  solid(Z, 0, 13, -25, 13, 0.6, 11);
  portalZ(Z, 0, 9, -28, { zone: 2, x: 4000, y: 0, z: 34, yaw: 0 });
  // east ground room (ceiling chair) — doorway gap at x=14, z 12..15
  solid(Z, 14, 0, 10, 1, 4, 4); solid(Z, 14, 0, 17.5, 1, 4, 5); solid(Z, 14, 3, 13.5, 1, 1, 3);
  solid(Z, 20, 0, 8, 13, 4, 1); solid(Z, 20, 0, 20, 13, 4, 1);
  solid(Z, 20, 4, 14, 13, 0.5, 13);
  solid(Z, 25.4, 0, 14, 1.2, 4, 12);
  // pillars in main hall (motif)
  for (const px of [-8, 8]) for (const pz of [16, 8, 0]) addColumn(Z, px, 0, pz, 0.5, 15);
  makeSocket(Z, -25.2, 1.15, 38, Math.PI / 2);
}

/* ---------------- ZONE 3 · SKY BRIDGE ---------------- */
let gate = null;
function buildZone3() {
  const Z = 2;
  // tower A
  solid(Z, 0, -2, 30, 22, 2, 22, MAT.floor, { cast: false });
  solid(Z, -3.15, 0, 41, 15.7, 1.1, 0.4); solid(Z, 9.15, 0, 41, 3.7, 1.1, 0.4); // south parapet
  solid(Z, -10.8, 0, 30, 0.4, 1.1, 22); solid(Z, 10.8, 0, 30, 0.4, 1.1, 22);
  solid(Z, -6.4, 0, 19.2, 9.2, 1.1, 0.4); solid(Z, 6.4, 0, 19.2, 9.2, 1.1, 0.4);
  portalZ(Z, 6, 0, 40.6, { zone: 1, x: 2000, y: 9, z: -26, yaw: Math.PI });
  solid(Z, -6, 0, 36, 5, 3.5, 5, MAT.dark);                              // stair housing
  const hd = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.4, 0.14), MAT.doorDrab);
  hd.position.set(4000 - 6, 1.2, 33.4); hd.rotation.y = Math.PI; scene.add(hd);
  // bridge 1 (z 19 → -13)
  solid(Z, 0, -0.6, 3, 3.6, 0.6, 34, MAT.floor);
  addRail(Z, -1.75, 0, 3, 34, false); addRail(Z, 1.75, 0, 3, 34, false);
  // tower B
  solid(Z, 0, -2, -25, 26, 2, 26, MAT.floor, { cast: false });
  solid(Z, -7.9, 0, -11.8, 10.2, 1.1, 0.4); solid(Z, 7.9, 0, -11.8, 10.2, 1.1, 0.4);   // south parapet, gap x±2.8 at bridge
  solid(Z, 0, 0, -38.2, 26, 1.1, 0.4);
  solid(Z, 13.2, 0, -25, 0.4, 1.1, 26);
  solid(Z, -13.2, 0, -32.5, 0.4, 1.1, 11.4); solid(Z, -13.2, 0, -17.6, 0.4, 1.1, 10.4); // west parapet, gap at bridge z -26.8..-23.2
  // hut on B + socket
  solid(Z, 7, 0, -33, 7, 4, 0.6); solid(Z, 7, 0, -27, 7, 4, 0.6);
  solid(Z, 3.6, 0, -30, 0.6, 4, 6.6); solid(Z, 10.4, 0, -30, 0.6, 4, 6.6);
  solid(Z, 7, 4, -30, 8, 0.5, 7.2);
  makeSocket(Z, 7, 1.1, -26.6, 0);
  // bridge 2 (x -13 → -43) at z=-25
  solid(Z, -28, -0.6, -25, 30, 0.6, 3.6, MAT.floor);
  addRail(Z, -28, 0, -23.2, 30, true); addRail(Z, -28, 0, -26.8, 30, true);
  // gate platform
  solid(Z, -52, -2, -25, 18, 2, 18, MAT.floor, { cast: false });
  solid(Z, -52, 0, -16.2, 18, 1.1, 0.4); solid(Z, -52, 0, -33.8, 18, 1.1, 0.4);
  solid(Z, -43.2, 0, -30.4, 0.4, 1.1, 7); solid(Z, -43.2, 0, -19.6, 0.4, 1.1, 7);
  // the final gate
  solid(Z, -58, 0, -21, 2, 8, 3); solid(Z, -58, 0, -29, 2, 8, 3);
  solid(Z, -58, 6, -25, 2, 2.4, 11);
  const doorMat = new THREE.MeshStandardMaterial({ map: texConcrete, roughness: 0.9 });
  const dL = new THREE.Mesh(uvScale(new THREE.BoxGeometry(0.5, 6, 2.6), 1, 2), doorMat);
  const dR = dL.clone();
  dL.position.set(4000 - 58, 3, -23.7); dR.position.set(4000 - 58, 3, -26.3);
  dL.castShadow = dR.castShadow = true;
  scene.add(dL); scene.add(dR);
  const gateCollider = { x0: 4000 - 58.4, y0: 0, z0: -26.6, x1: 4000 - 57.6, y1: 6, z1: -23.4 };
  colliders[Z].push(gateCollider);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x330a06, emissive: 0xff2010, emissiveIntensity: 1.6 }));
  lamp.position.set(4000 - 57.8, 7.2, -25); scene.add(lamp);
  const inner = glowPlane(Z, -59.5, 3, -25, 5, 6, Math.PI / 2, 0xfff3da, 0.0);
  gate = { dL: dL, dR: dR, lamp: lamp, inner: inner, open: false, anim: 0, collider: gateCollider };
  // distant tower silhouettes in the haze
  const sil = MAT.dark;
  [[150, -60, -120, 40, 160, 40], [-200, -80, 60, 60, 200, 60], [60, -50, -260, 46, 140, 46],
   [-120, -70, -220, 34, 180, 34], [240, -90, 120, 70, 230, 70], [-40, -60, 220, 50, 150, 50]]
    .forEach(s => { solid(Z, s[0], s[1], s[2], s[3], s[4], s[5], sil, { noCollide: true, noRay: true, cast: false }); });
  // void floor safety: none — falling is handled by respawn
}

/* ---------------- finalize instanced geometry ---------------- */
function finalizeInstancing() {
  for (let z = 0; z < 3; z++) {
    const mk = (mats, geo, mat, shadow) => {
      if (!mats.length) return;
      const im = new THREE.InstancedMesh(geo, mat, mats.length);
      for (let i = 0; i < mats.length; i++) im.setMatrixAt(i, mats[i]);
      im.instanceMatrix.needsUpdate = true;
      im.castShadow = shadow; im.receiveShadow = true;
      scene.add(im);
      rayMeshes[z].push(im);
    };
    mk(instCol[z], unitCyl, MAT.column, true);
    mk(instStep[z], unitBox, MAT.step, true);
    mk(instPost[z], unitBox, MAT.trim, false);
  }
}

/* ============================================================
   ANOMALIES — 8 things that are wrong
   ============================================================ */
function addAnomaly(id, name, zname, zone, group, x, y, z, update) {
  const o = zoneOrigin[zone];
  group.position.set(x + o.x, y, z + o.z);
  scene.add(group);
  anomalies.push({
    id: id, name: name, zoneName: zname, zone: zone, group: group,
    baseY: y, found: false, update: update, chimeT: R(1, 5), panner: null, seed: R(0, 100)
  });
}
// shared flicker: returns 0..1 erratic signal
function flickSignal(t, seed) {
  const s = Math.sin(t * 13 + seed) * Math.sin(t * 7.3 + seed * 2) * Math.sin(t * 2.1 + seed);
  return (Math.random() < 0.06) ? R(0, 0.3) : clamp(0.55 + s * 0.6, 0.05, 1);
}

function buildAnomalies() {
  // A1 — floating red door (zone 1, NW court)
  {
    const g = new THREE.Group();
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.6, 0.14), MAT.doorRed.clone());
    door.castShadow = true; g.add(door);
    g.userData.m = door.material;
    addAnomaly(0, 'THE UNHINGED DOOR', 'COURTYARD RING', 0, g, -46, 2.8, -46, (a, t) => {
      const f = flickSignal(t, a.seed);
      g.userData.m.emissiveIntensity = a.found ? 0 : 0.2 + f * 0.9;
      a.group.position.y = a.baseY + Math.sin(t * 0.8 + a.seed) * 0.25;
      a.group.rotation.y = Math.sin(t * 0.3) * 0.2;
      a.group.visible = a.found || f > 0.08;
    });
  }
  // A2 — vertical pool on interior west wall (zone 1 central block)
  {
    const g = new THREE.Group();
    const w = new THREE.Mesh(new THREE.PlaneGeometry(3, 2.2), MAT.water.clone());
    w.rotation.y = Math.PI / 2; g.add(w);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.5, 3.3),
      new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xff2010, emissiveIntensity: 0.5 }));
    g.add(rim);
    g.userData.w = w; g.userData.rim = rim;
    addAnomaly(1, 'WALL OF STILL WATER', 'COURTYARD RING', 0, g, -13.3, 2.6, 0, (a, t) => {
      texWater.offset.y = t * 0.05; texWater.offset.x = Math.sin(t * 0.3) * 0.05;
      const f = flickSignal(t, a.seed);
      g.userData.rim.material.emissiveIntensity = a.found ? 0 : f * 0.8;
      g.userData.w.material.emissiveIntensity = a.found ? 0.15 : 0.3 + f * 0.5;
    });
  }
  // A3 — pillar out of place (zone 1 west colonnade)
  {
    const g = new THREE.Group();
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 7, 10), MAT.column.clone());
    p.position.y = 3.5; p.castShadow = true; g.add(p);
    const seam = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.07, 10),
      new THREE.MeshStandardMaterial({ color: 0x1a0a08, emissive: 0xff2010, emissiveIntensity: 0.8 }));
    seam.position.y = 0.06; g.add(seam);
    g.userData.p = p; g.userData.seam = seam;
    addAnomaly(2, 'PILLAR OUT OF PLACE', 'COURTYARD RING', 0, g, -24, 0, 20, (a, t) => {
      const f = flickSignal(t, a.seed);
      if (!a.found) {
        a.group.position.x = zoneOrigin[0].x - 24 + (f < 0.2 ? R(-0.3, 0.3) : 0);
        a.group.position.z = -0 + 20 + (f < 0.2 ? R(-0.3, 0.3) : 0);
        a.group.rotation.y = f * 0.15;
      }
      g.userData.seam.material.emissiveIntensity = a.found ? 0 : f;
      g.userData.p.material.color.setScalar(a.found ? 1 : 0.55 + f * 0.45);
    });
  }
  // A4 — white window (zone 2 north wall)
  {
    const g = new THREE.Group();
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4),
      new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }));
    g.add(plane);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.8, 0.15), MAT.trim);
    frame.position.z = -0.08; g.add(frame);
    g.userData.p = plane;
    addAnomaly(3, 'WHITE WINDOW', 'STAIR LABYRINTH', 1, g, -11.5, 2.6, -29.3, (a, t) => {
      if (a.found) { g.userData.p.material.color.setHex(0x222222); return; }
      const f = flickSignal(t, a.seed);
      g.userData.p.material.color.setHex(f > 0.75 ? 0x0a0a0a : (f < 0.15 ? 0xff3020 : 0xffffff));
    });
  }
  // A5 — levitating steps (zone 2 main hall)
  {
    const g = new THREE.Group();
    const mats = [];
    for (let i = 0; i < 3; i++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.45, 0.9), MAT.step.clone());
      st.position.set(0, i * 0.55, -i * 0.9); st.castShadow = true;
      st.material.emissive = new THREE.Color(0xff2010);
      g.add(st); mats.push(st);
    }
    g.userData.steps = mats;
    addAnomaly(4, 'STAIRS TO NOTHING', 'STAIR LABYRINTH', 1, g, 5, 2.0, 12, (a, t) => {
      mats.forEach((st, i) => {
        st.position.y = i * 0.55 + Math.sin(t * 1.1 + i * 1.7 + a.seed) * 0.18;
        st.material.emissiveIntensity = a.found ? 0 : flickSignal(t, a.seed + i) * 0.35;
      });
    });
  }
  // A6 — ceiling chair (zone 2 east ground room)
  {
    const g = new THREE.Group();
    const cm = new THREE.MeshStandardMaterial({ color: 0x3a332b, roughness: 0.9 });
    const seatM = new THREE.MeshStandardMaterial({ color: 0x551008, emissive: 0xff2010, emissiveIntensity: 0.6, roughness: 0.7 });
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.55), seatM);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.7, 0.07), cm);
    back.position.set(0, -0.38, -0.26); // upside down: back hangs below
    g.add(seat); g.add(back);
    for (const [lx, lz] of [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.06), cm);
      leg.position.set(lx, 0.28, lz); g.add(leg); // legs point up into ceiling
    }
    g.userData.seat = seat;
    addAnomaly(5, 'CEILING CHAIR', 'STAIR LABYRINTH', 1, g, 20, 3.9, 14, (a, t) => {
      if (!a.found && Math.random() < 0.004) a.group.rotation.y += Math.PI / 2;
      a.group.position.y = 3.9 + Math.sin(t * 0.9 + a.seed) * 0.04;
      g.userData.seat.material.emissiveIntensity = a.found ? 0 : flickSignal(t, a.seed) * 0.8;
    });
  }
  // A7 — pool above the void (zone 3 beside bridge 1)
  {
    const g = new THREE.Group();
    const w = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.5, 3.4), MAT.water.clone());
    w.castShadow = true; g.add(w);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.12, 3.7),
      new THREE.MeshStandardMaterial({ color: 0x181818, emissive: 0xff2010, emissiveIntensity: 0.7 }));
    rim.position.y = -0.3; g.add(rim);
    g.userData.w = w; g.userData.rim = rim;
    addAnomaly(6, 'POOL ABOVE THE VOID', 'SKY BRIDGE', 2, g, 5.6, 1.7, 3, (a, t) => {
      a.group.position.y = a.baseY + Math.sin(t * 0.6 + a.seed) * 0.3;
      a.group.rotation.z = Math.sin(t * 0.4) * 0.03;
      g.userData.rim.material.emissiveIntensity = a.found ? 0 : flickSignal(t, a.seed);
    });
  }
  // A8 — signal lamp (zone 3 over bridge 2)
  {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6), MAT.trim);
    pole.position.y = 0.8; g.add(pole);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x2a0805, emissive: 0xff2010, emissiveIntensity: 2 }));
    head.position.y = 1.7; g.add(head);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.4, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xff4030, transparent: true, opacity: 0.10, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    cone.position.y = 0.4; g.add(cone);
    g.userData.head = head; g.userData.cone = cone;
    addAnomaly(7, 'SIGNAL LAMP', 'SKY BRIDGE', 2, g, -28, 1.6, -25, (a, t) => {
      const f = flickSignal(t, a.seed);
      a.group.rotation.z = Math.sin(t * 0.7 + a.seed) * 0.12;
      g.userData.head.material.emissiveIntensity = a.found ? 0 : 0.4 + f * 2;
      g.userData.cone.material.opacity = a.found ? 0 : f * 0.12;
    });
  }
}

/* ============================================================
   PLAYER / INPUT / COLLISION
   ============================================================ */
const P = {
  pos: new THREE.Vector3(0, 0, 56), vel: new THREE.Vector3(),
  yaw: 0, pitch: 0, grounded: false, zone: 0,
  stamina: 100, stamDelay: 0, battery: 100, reserve: 30,
  bobPhase: 0, prevBobSin: 0, fov: 71,
  dist: 0, shots: 0, found: 0, playTime: 0
};
const zoneStarts = [
  { x: 0, y: 0, z: 56, yaw: 0 },
  { x: 2000, y: 0, z: 44, yaw: 0 },
  { x: 4000, y: 0, z: 34, yaw: 0 }
];
const PR = 0.35, PH = 1.7, EYE = 1.6, STEPH = 0.55;
const keys = {};
let aiming = false, photoCD = 0, sprinting = false, moving = false;
const isTouch = ('ontouchstart' in window) && matchMedia('(hover:none)').matches;
const joy = { active: false, id: -1, x: 0, y: 0 };
const look = { id: -1, lx: 0, ly: 0 };

function overlaps(c, x, y, z) {
  return x + PR > c.x0 && x - PR < c.x1 && y + PH > c.y0 && y < c.y1 - 0.001 && z + PR > c.z0 && z - PR < c.z1;
}
function resolveAxis(axis, delta) {
  if (delta === 0) return;
  P.pos[axis] += delta;
  const list = colliders[P.zone];
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    if (!overlaps(c, P.pos.x, P.pos.y, P.pos.z)) continue;
    // try step-up (stairs)
    if (c.y1 - P.pos.y <= STEPH && c.y1 - P.pos.y > -0.01) {
      let blocked = false;
      for (let j = 0; j < list.length; j++) {
        const o = list[j];
        if (o !== c && overlaps(o, P.pos.x, c.y1 + 0.01, P.pos.z)) { blocked = true; break; }
      }
      if (!blocked) { P.pos.y = c.y1; P.vel.y = Math.max(P.vel.y, 0); P.grounded = true; continue; }
    }
    if (axis === 'y') {
      if (delta <= 0) { P.pos.y = c.y1; P.vel.y = 0; P.grounded = true; }
      else { P.pos.y = c.y0 - PH; P.vel.y = 0; }
    } else {
      window._blk = axis + ' [' + c.x0.toFixed(1) + ',' + c.y0.toFixed(1) + ',' + c.z0.toFixed(1) + ' -> ' + c.x1.toFixed(1) + ',' + c.y1.toFixed(1) + ',' + c.z1.toFixed(1) + ']';
      if (delta > 0) P.pos[axis] = (axis === 'x' ? c.x0 : c.z0) - PR - 0.001;
      else P.pos[axis] = (axis === 'x' ? c.x1 : c.z1) + PR + 0.001;
      P.vel[axis] = 0;
    }
  }
}
function groundAt(zone, x, z, refY) {
  let best = null;
  for (const c of colliders[zone]) {
    if (x > c.x0 - 0.2 && x < c.x1 + 0.2 && z > c.z0 - 0.2 && z < c.z1 + 0.2 && c.y1 <= refY)
      if (best === null || c.y1 > best) best = c.y1;
  }
  return best;
}

function updatePlayer(dt) {
  // wish direction from input
  let ix = 0, iz = 0;
  if (keys.KeyW) iz -= 1; if (keys.KeyS) iz += 1;
  if (keys.KeyA) ix -= 1; if (keys.KeyD) ix += 1;
  ix += joy.x; iz += joy.y;
  const il = Math.hypot(ix, iz);
  if (il > 1) { ix /= il; iz /= il; }
  moving = il > 0.1;
  sprinting = (keys.ShiftLeft || keys.ShiftRight || (isTouch && il > 0.92)) && moving && P.stamina > 1 && !aiming;
  // stamina
  if (sprinting) { P.stamina = Math.max(0, P.stamina - 16 * dt); P.stamDelay = 0.8; }
  else { P.stamDelay -= dt; if (P.stamDelay <= 0) P.stamina = Math.min(100, P.stamina + 14 * dt); }
  // camera-space dir
  const s = Math.sin(P.yaw), c = Math.cos(P.yaw);
  const wx = ix * c + iz * s, wz = iz * c - ix * s;
  const maxSp = aiming ? 2.6 : sprinting ? 7.2 : 4.4;
  const accel = P.grounded ? 42 : 8;
  P.vel.x += wx * accel * dt;
  P.vel.z += wz * accel * dt;
  const fr = P.grounded ? Math.exp(-(moving ? 5.5 : 11) * dt) : Math.exp(-0.3 * dt);
  P.vel.x *= fr; P.vel.z *= fr;
  const hs = Math.hypot(P.vel.x, P.vel.z);
  if (hs > maxSp) { P.vel.x *= maxSp / hs; P.vel.z *= maxSp / hs; }
  P.vel.y -= 24 * dt;
  // integrate axis-separated
  P.grounded = false;
  resolveAxis('y', P.vel.y * dt);
  resolveAxis('x', P.vel.x * dt);
  resolveAxis('z', P.vel.z * dt);
  // head bob + footsteps
  const spdN = clamp(hs / 7.2, 0, 1);
  if (P.grounded && hs > 0.5) {
    P.bobPhase += dt * (4 + hs * 1.35);
    const bs = Math.sin(P.bobPhase * 2);
    if (P.prevBobSin > 0 && bs <= 0 || P.prevBobSin < 0 && bs >= 0) AU.step(0.25 + spdN * 0.75);
    P.prevBobSin = bs;
  }
  P.dist += (P.grounded ? hs : 0) * dt;
  // fell out of the world
  if (P.pos.y < -22) {
    const st = zoneStarts[P.zone];
    P.pos.set(st.x, st.y + 0.1, st.z); P.vel.set(0, 0, 0); P.yaw = st.yaw;
    P.battery = Math.max(0, P.battery - 10);
    redV = 0.7; showMsg('THE VOID GIVES YOU BACK', true);
  }
  // camera
  const bobY = Math.sin(P.bobPhase * 2) * 0.034 * spdN;
  const bobX = Math.cos(P.bobPhase) * 0.02 * spdN;
  camera.position.set(
    P.pos.x + Math.cos(P.yaw) * bobX + R(-1, 1) * shakeV * 0.15,
    P.pos.y + EYE + bobY + R(-1, 1) * shakeV * 0.12,
    P.pos.z - Math.sin(P.yaw) * bobX);
  camera.rotation.set(P.pitch + R(-1, 1) * shakeV * 0.02, P.yaw, Math.cos(P.bobPhase) * 0.004 * spdN, 'YXZ');
  camera.rotation.z += R(-1, 1) * shakeV * 0.03;
  const targetFov = aiming ? 55 : sprinting && hs > 5 ? 78 : 71;
  P.fov = lerp(P.fov, targetFov, 1 - Math.exp(-8 * dt));
  if (Math.abs(camera.fov - P.fov) > 0.01) { camera.fov = P.fov; camera.updateProjectionMatrix(); }
  photoCD = Math.max(0, photoCD - dt);
}

/* ---------------- input events ---------------- */
let state = 'menu';
document.addEventListener('keydown', e => {
  if (e.code === 'Tab') {
    e.preventDefault();
    if (state === 'playing') openJournal();
    else if (state === 'journal') closeJournal();
    return;
  }
  keys[e.code] = true;
  if (e.code === 'KeyE' && state === 'playing') takePhoto();
});
document.addEventListener('keyup', e => { keys[e.code] = false; });
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('mousemove', e => {
  if (document.pointerLockElement && (state === 'playing')) {
    P.yaw -= e.movementX * 0.0023;
    P.pitch = clamp(P.pitch - e.movementY * 0.0023, -1.5, 1.5);
  }
});
document.addEventListener('mousedown', e => {
  if (state !== 'playing') return;
  if (!isTouch && !document.pointerLockElement) { lockPointer(); return; }
  if (e.button === 0) takePhoto();
  if (e.button === 2) aiming = true;
});
document.addEventListener('mouseup', e => { if (e.button === 2) aiming = false; });
function lockPointer() {
  if (isTouch) return;
  try { renderer.domElement.requestPointerLock(); } catch (err) { }
}
document.addEventListener('pointerlockchange', () => {
  const locked = !!document.pointerLockElement;
  if (!locked && state === 'playing') pauseGame();
  if (locked && state === 'paused') { el.pause.classList.add('hidden'); state = 'playing'; }
});

/* ---------------- touch controls ---------------- */
function setupTouch() {
  if (!isTouch) return;
  el.touchUI.classList.remove('hidden');
  el.hint.style.display = 'none';
  const base = el.joyBase, knob = el.joyKnob;
  let baseX = 0, baseY = 0;
  window.addEventListener('touchstart', e => {
    for (const t of e.changedTouches) {
      if (t.target.closest && t.target.closest('.tbtn')) continue;
      if (t.clientX < innerWidth * 0.45 && joy.id === -1) {
        joy.id = t.identifier; joy.active = true;
        baseX = t.clientX; baseY = t.clientY;
        base.style.left = (baseX - 55) + 'px'; base.style.top = (baseY - 55) + 'px';
        base.style.bottom = 'auto';
      } else if (look.id === -1) {
        look.id = t.identifier; look.lx = t.clientX; look.ly = t.clientY;
      }
    }
  }, { passive: false });
  window.addEventListener('touchmove', e => {
    if (state === 'playing') e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier === joy.id) {
        let dx = t.clientX - baseX, dy = t.clientY - baseY;
        const m = Math.hypot(dx, dy);
        if (m > 50) { dx *= 50 / m; dy *= 50 / m; }
        knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        joy.x = dx / 50; joy.y = dy / 50;
      } else if (t.identifier === look.id) {
        P.yaw -= (t.clientX - look.lx) * 0.006;
        P.pitch = clamp(P.pitch - (t.clientY - look.ly) * 0.006, -1.5, 1.5);
        look.lx = t.clientX; look.ly = t.clientY;
      }
    }
  }, { passive: false });
  window.addEventListener('touchend', e => {
    for (const t of e.changedTouches) {
      if (t.identifier === joy.id) { joy.id = -1; joy.active = false; joy.x = joy.y = 0; knob.style.transform = ''; }
      if (t.identifier === look.id) look.id = -1;
    }
  });
  el.btnPhoto.addEventListener('touchstart', e => { e.stopPropagation(); takePhoto(); });
  el.btnJournal.addEventListener('touchstart', e => {
    e.stopPropagation();
    if (state === 'playing') openJournal(); else if (state === 'journal') closeJournal();
  });
  el.btnPauseT.addEventListener('touchstart', e => { e.stopPropagation(); if (state === 'playing') pauseGame(); });
}

/* ============================================================
   DOM / HUD / DRIFTER / PHOTO / STATE / LOOP
   ============================================================ */
const el = {};
['hud','batt','battFill','battPct','battCrit','filmOk','zoneTitle','msg','vf','menu','pause','journal',
 'jgrid','jcount','gameover','victory','fader','touchUI','joyBase','joyKnob','btnPhoto','btnJournal',
 'btnPauseT','btnResume','btnRestart','btnOverRestart','btnWinRestart','stamSvg','stamArc','hint',
 'goTime','goFound','goShots','goDist','wTime','wFound','wShots','wDist','vfMetaR']
  .forEach(id => el[id] = document.getElementById(id));

let perf = 0;
let msgTimer = 0, vfTimer = 0;
function showMsg(text, red, dur) {
  el.msg.textContent = text;
  el.msg.className = red ? 'red' : '';
  el.msg.style.opacity = 1;
  msgTimer = dur || 3;
}
function showZoneTitle() {
  el.zoneTitle.innerHTML = zoneName[P.zone] + '<small>' + ['FIND WHAT IS WRONG', 'ASCEND', 'DO NOT LOOK AWAY'][P.zone] + '</small>';
  el.zoneTitle.style.opacity = 1;
  setTimeout(() => el.zoneTitle.style.opacity = 0, 3000);
}

/* ---------------- Drifter ---------------- */
const drifter = { group: null, active: false, t: 0, nextSpawn: 26, speed: 2.6, losT: 0, observed: false };
function buildDrifter() {
  const g = new THREE.Group();
  const m = new THREE.MeshBasicMaterial({ color: 0x070707 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 1.75, 8), m);
  body.position.y = 1.05; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 8, 8), m);
  head.position.y = 2.12; g.add(head);
  for (const sx of [-0.34, 0.34]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.3, 5), m);
    arm.position.set(sx, 1.15, 0); g.add(arm);
  }
  g.visible = false;
  scene.add(g);
  drifter.group = g;
}
const _ray = new THREE.Raycaster();
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _fwd = new THREE.Vector3();
function losClear(from, to, zone) {
  _v1.copy(to).sub(from);
  const d = _v1.length();
  _ray.set(from, _v1.normalize());
  _ray.far = d;
  const hits = _ray.intersectObjects(rayMeshes[zone], false);
  return !(hits.length && hits[0].distance < d - 1.0);
}
function spawnDrifter() {
  const ang = P.yaw + Math.PI + R(-1.1, 1.1);
  const d = R(26, 38);
  const x = P.pos.x - Math.sin(ang) * d, z = P.pos.z - Math.cos(ang) * d;
  const gy = groundAt(P.zone, x, z, P.pos.y + 2.5);
  if (gy === null) { drifter.nextSpawn = P.playTime + 2; return; }
  drifter.group.position.set(x, gy, z);
  drifter.group.visible = true;
  drifter.active = true; drifter.t = 0; drifter.speed = 2.6;
}
function updateDrifter(dt) {
  if (!drifter.active) {
    if (P.playTime > drifter.nextSpawn && state === 'playing') spawnDrifter();
    AU.ready && (AU.rumbleGain.gain.value *= 0.9);
    return;
  }
  drifter.t += dt;
  const g = drifter.group;
  _v1.copy(P.pos).sub(g.position); _v1.y = 0;
  const d = _v1.length();
  // observed? (in view cone + line of sight), checked at ~9Hz
  drifter.losT -= dt;
  if (drifter.losT <= 0) {
    drifter.losT = 0.11;
    _fwd.set(-Math.sin(P.yaw), 0, -Math.cos(P.yaw));
    _v2.copy(_v1).normalize();
    const inCone = _fwd.dot(_v2) > 0.42;
    drifter.observed = d < 60 && inCone && losClear(camera.position, g.position.clone().setY(g.position.y + 1.4), P.zone);
  }
  if (!drifter.observed) {
    drifter.speed = Math.min(4.6, drifter.speed + dt * 0.25);
    _v1.normalize();
    g.position.x += _v1.x * drifter.speed * dt;
    g.position.z += _v1.z * drifter.speed * dt;
    const gy = groundAt(P.zone, g.position.x, g.position.z, P.pos.y + 2.5);
    if (gy !== null) g.position.y = lerp(g.position.y, gy, 0.2);
    g.position.y += Math.sin(perf * 7) * 0.01;
    if (AU.ready) AU.rumbleGain.gain.value = clamp(0.30 * (1 - d / 55), 0, 0.3);
  } else if (AU.ready) {
    AU.rumbleGain.gain.value *= 0.85;
  }
  g.visible = Math.random() > 0.06;
  g.lookAt(P.pos.x, g.position.y, P.pos.z);
  // touch → scare
  if (d < 1.7) {
    AU.scare();
    redV = 1; shakeV = 1;
    P.battery = Math.max(0, P.battery - 30);
    const st = zoneStarts[P.zone];
    P.pos.set(st.x, st.y + 0.1, st.z); P.vel.set(0, 0, 0); P.yaw = st.yaw;
    drifter.active = false; g.visible = false;
    drifter.nextSpawn = P.playTime + R(38, 65);
    showMsg('IT TOUCHED YOU', true, 3);
    return;
  }
  if (d > 85 || drifter.t > 80) {
    drifter.active = false; g.visible = false;
    drifter.nextSpawn = P.playTime + R(26, 48);
  }
}

/* ---------------- photo / journal ---------------- */
const thumbs = {};
function captureThumb() {
  const c = document.createElement('canvas'); c.width = 320; c.height = 200;
  c.getContext('2d').drawImage(renderer.domElement, 0, 0, 320, 200);
  return c.toDataURL('image/jpeg', 0.62);
}
function takePhoto() {
  if (state !== 'playing' || photoCD > 0) return;
  if (P.battery <= 0) { showMsg('NO POWER', true, 1.5); return; }
  photoCD = 0.8;
  P.battery = Math.max(0, P.battery - 1.5);
  P.shots++;
  const thumb = captureThumb();      // before the flash frame renders
  AU.shutter();
  flashV = 1; vfTimer = 0.4; el.vf.classList.add('on');
  let best = null, bestD = 1e9;
  const cp = camera.position;
  for (const a of anomalies) {
    if (a.found || a.zone !== P.zone) continue;
    _v1.copy(a.group.position).project(camera);
    if (_v1.z > 1 || _v1.z < -1) continue;
    if (Math.abs(_v1.x) > 0.55 || Math.abs(_v1.y) > 0.55) continue;
    const d = cp.distanceTo(a.group.position);
    if (d > 30) continue;
    if (!losClear(cp, a.group.position, P.zone)) continue;
    if (d < bestD) { best = a; bestD = d; }
  }
  if (best) {
    best.found = true;
    thumbs[best.id] = thumb;
    P.found++;
    P.battery = Math.min(100, P.battery + 15);
    showMsg('ANOMALY LOGGED — ' + P.found + '/8', false, 2.5);
    if (P.found >= 8) unlockGate();
  }
  updateHUD();
}
function unlockGate() {
  gate.open = true;
  gate.lamp.material.emissiveIntensity = 0;
  AU.unlockDrone();
  showMsg('SOMETHING DEEP OPENS — THE SKY BRIDGE GATE', false, 5);
}
function openJournal() {
  state = 'journal';
  document.exitPointerLock && document.exitPointerLock();
  el.jcount.textContent = P.found;
  el.jgrid.innerHTML = '';
  anomalies.forEach((a, i) => {
    const d = document.createElement('div');
    if (a.found) {
      d.className = 'polaroid';
      d.style.transform = 'rotate(' + ((i * 37 % 5) - 2) + 'deg)';
      d.innerHTML = '<img src="' + (thumbs[a.id] || '') + '"><div class="cap">' +
        String(a.id + 1).padStart(2, '0') + ' · ' + a.name + '<i>' + a.zoneName + '</i></div>';
    } else {
      d.className = 'polaroid locked';
      d.style.transform = 'rotate(' + ((i * 53 % 5) - 2) + 'deg)';
      d.innerHTML = '<div class="ph">?</div><div class="cap">' +
        String(a.id + 1).padStart(2, '0') + ' · UNLOGGED<i>???</i></div>';
    }
    el.jgrid.appendChild(d);
  });
  el.journal.classList.remove('hidden');
  AU.ui();
}
function closeJournal() {
  el.journal.classList.add('hidden');
  state = 'playing';
  lockPointer();
  AU.ui();
}

/* ---------------- game state ---------------- */
function startGame() {
  AU.init();
  if (AU.ctx && AU.ctx.state === 'suspended') AU.ctx.resume();
  el.menu.classList.add('hidden');
  el.hud.classList.add('on');
  state = 'playing';
  lockPointer();
  showZoneTitle();
  showMsg('FIND 8 ANOMALIES', false, 4);
}
function pauseGame() {
  if (state !== 'playing') return;
  state = 'paused';
  el.pause.classList.remove('hidden');
}
function endGame(win) {
  state = win ? 'win' : 'over';
  document.exitPointerLock && document.exitPointerLock();
  const s = win
    ? { t: el.wTime, f: el.wFound, s: el.wShots, d: el.wDist }
    : { t: el.goTime, f: el.goFound, s: el.goShots, d: el.goDist };
  s.t.textContent = fmtTime(P.playTime);
  s.f.textContent = P.found + '/8';
  s.s.textContent = P.shots;
  s.d.textContent = Math.round(P.dist) + 'm';
  (win ? el.victory : el.gameover).classList.remove('hidden');
}
el.menu.addEventListener('click', startGame);
el.btnResume.addEventListener('click', () => { el.pause.classList.add('hidden'); state = 'playing'; lockPointer(); });
el.btnRestart.addEventListener('click', () => location.reload());
el.btnOverRestart.addEventListener('click', () => location.reload());
el.btnWinRestart.addEventListener('click', () => location.reload());

function teleport(dest) {
  el.fader.style.opacity = 1;
  setTimeout(() => {
    P.zone = dest.zone;
    P.pos.set(dest.x, dest.y + 0.05, dest.z);
    P.vel.set(0, 0, 0);
    P.yaw = dest.yaw;
    showZoneTitle();
    setTimeout(() => el.fader.style.opacity = 0, 120);
  }, 300);
}

/* ---------------- per-frame world update ---------------- */
function updateWorld(dt) {
  // anomalies
  for (const a of anomalies) {
    a.update(a, perf, dt);
    if (!a.found && state === 'playing' && a.zone === P.zone) {
      const d = camera.position.distanceTo(a.group.position);
      a.chimeT -= dt;
      if (d < 24 && a.chimeT <= 0 && AU.ready) {
        a.chimeT = R(2.5, 5);
        if (!a.panner) a.panner = AU.makePanner(a.group.position.x, a.group.position.y, a.group.position.z);
        AU.chime(a.panner, d);
      }
    }
  }
  // battery
  if (state === 'playing') {
    P.battery = Math.max(0, P.battery - 0.115 * dt);
    if (P.battery <= 0) {
      P.reserve -= dt;
      if (P.reserve <= 0) { endGame(false); return; }
    } else P.reserve = 30;
    // sockets
    let nearSocket = false;
    for (const sk of sockets) {
      if (sk.zone !== P.zone || sk.charge <= 0) continue;
      const d = Math.hypot(P.pos.x - sk.x, P.pos.z - sk.z);
      if (d < 2.6 && Math.abs(P.pos.y - sk.y) < 3 && P.battery < 100) {
        const give = Math.min(16 * dt, sk.charge, 100 - P.battery);
        P.battery += give; sk.charge -= give;
        sk.face.material.color.setScalar(0.3 + 0.7 * (sk.charge / 60));
        if (!nearSocket) { nearSocket = true; if (!sk.pinged) { sk.pinged = true; AU.recharge(); showMsg('CHARGING', false, 1.2); } }
      }
      if (d >= 2.6) sk.pinged = false;
    }
    if (AU.ready) {
      let hd = 1e9;
      for (const sk of sockets) if (sk.zone === P.zone && sk.charge > 0)
        hd = Math.min(hd, Math.hypot(P.pos.x - sk.x, P.pos.z - sk.z));
      AU.humGain.gain.value = hd < 8 ? clamp(0.09 * (1 - hd / 8), 0, 0.09) : 0;
    }
    // portals
    for (const p of portals) {
      if (p.zone !== P.zone) continue;
      if (Math.abs(P.pos.x - p.x) < p.r && Math.abs(P.pos.z - p.z) < p.r && Math.abs(P.pos.y - p.y) < 2.5) {
        teleport(p.dest); break;
      }
    }
    // gate + victory
    if (gate.open && gate.anim < 1) {
      gate.anim = Math.min(1, gate.anim + dt / 3);
      gate.dL.position.z = -23.7 + gate.anim * 2.3;
      gate.dR.position.z = -26.3 - gate.anim * 2.3;
      gate.inner.material.opacity = gate.anim * 0.9;
      if (gate.anim > 0.5) { gate.collider.y0 = 999; gate.collider.y1 = 1000; }
    }
    if (gate.open && P.zone === 2 && P.pos.x < 4000 - 58.5 &&
        P.pos.z > -26.5 && P.pos.z < -23.5) { endGame(true); return; }
    P.playTime += dt;
  }
  updateDrifter(dt);
}

/* ---------------- HUD ---------------- */
function updateHUD() {
  el.battFill.style.width = P.battery + '%';
  el.battPct.textContent = Math.round(P.battery) + '%';
  el.batt.className = P.battery < 25 ? 'low' : '';
  el.battCrit.className = P.battery <= 0 ? 'on' : '';
  el.filmOk.textContent = P.found;
  el.stamArc.style.strokeDashoffset = 119.4 * (1 - P.stamina / 100);
  el.stamSvg.style.opacity = P.stamina < 99 ? 1 : 0;
}

/* ---------------- main loop ---------------- */
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  window._fr = (window._fr || 0) + 1;
  const dt = clamp((now - last) / 1000, 0.0001, 0.05);
  last = now;
  perf += dt;

  if (state === 'playing') {
    updatePlayer(dt);
    updateWorld(dt);
    // audio listener
    _fwd.set(-Math.sin(P.yaw) * Math.cos(P.pitch), Math.sin(P.pitch), -Math.cos(P.yaw) * Math.cos(P.pitch));
    AU.update(dt, camera.position, _fwd, P.battery, P.zone);
    updateHUD();
  } else if (state === 'journal' || state === 'paused') {
    for (const a of anomalies) a.update(a, perf, dt);
  }

  // msg / viewfinder timers
  if (msgTimer > 0) { msgTimer -= dt; if (msgTimer <= 0) el.msg.style.opacity = 0; }
  if (vfTimer > 0) { vfTimer -= dt; if (vfTimer <= 0 && !aiming) el.vf.classList.remove('on'); }
  if (aiming && state === 'playing') el.vf.classList.add('on');
  else if (vfTimer <= 0) el.vf.classList.remove('on');

  // post uniforms
  flashV *= Math.exp(-7 * dt);
  redV *= Math.exp(-2.2 * dt);
  shakeV *= Math.exp(-3.5 * dt);
  let dark = 0;
  if (P.battery <= 0) dark = 0.88;
  else if (P.battery < 20) dark = (20 - P.battery) / 20 * 0.35;
  postMat.uniforms.uTime.value = perf;
  postMat.uniforms.uFlash.value = flashV * 0.85;
  postMat.uniforms.uDark.value = dark;
  postMat.uniforms.uRed.value = Math.max(redV, P.battery <= 0 ? 0.25 + Math.sin(perf * 4) * 0.1 : 0);

  // environment follows player
  sun.position.set(P.pos.x + SUN_DIR.x * 120, P.pos.y + SUN_DIR.y * 120, P.pos.z + SUN_DIR.z * 120);
  sun.target.position.copy(P.pos);
  sun.target.updateMatrixWorld();
  sky.position.copy(camera.position);
  updateDust(dt, P.pos.x, P.pos.y, P.pos.z);

  renderer.setRenderTarget(rt);
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  renderer.render(postScene, postCam);
}

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  rt.setSize(innerWidth * RT_SCALE, innerHeight * RT_SCALE);
});

/* ---------------- init ---------------- */
buildZone1();
buildZone2();
buildZone3();
finalizeInstancing();
buildAnomalies();
buildDrifter();
setupTouch();
camera.rotation.order = 'YXZ';
updateHUD();
requestAnimationFrame(frame);
// test hook: skip menu (no audio/pointer lock) for automated checks
if (location.search.indexOf('autostart') !== -1) {
  el.menu.classList.add('hidden');
  el.hud.classList.add('on');
  state = 'playing';
}
const _qp = new URLSearchParams(location.search);
if (_qp.has('tp')) {
  const v = _qp.get('tp').split(',').map(Number);
  P.zone = v[0]; P.pos.set(v[1], v[2], v[3]); P.yaw = v[4] || 0; P.pitch = v[5] || 0;
}
if (_qp.has('shot')) setTimeout(() => { try { takePhoto(); } catch (err) { } }, 900);
if (_qp.has('journal')) setTimeout(() => { if (state === 'playing') openJournal(); }, 1600);
if (_qp.has('unlock')) setTimeout(() => { anomalies.forEach(a => a.found = true); P.found = 8; unlockGate(); }, 600);
if (_qp.has('drift')) drifter.nextSpawn = 0;
if (_qp.has('walk')) {
  keys.KeyW = true;
  setInterval(() => {
    document.title = 'WALK z' + P.zone + ' x=' + P.pos.x.toFixed(1) + ' y=' + P.pos.y.toFixed(1) + ' z=' + P.pos.z.toFixed(1) + ' vx=' + P.vel.x.toFixed(2) + ' vz=' + P.vel.z.toFixed(2) + ' fr=' + (window._fr || 0) + (window._blk ? ' BLK ' + window._blk : '');
  }, 400);
}
// deterministic route test: run N seconds of movement synchronously (no rAF)
if (_qp.has('sim')) setTimeout(() => {
  keys.KeyW = true;
  const n = Math.floor(parseFloat(_qp.get('sim')) * 60);
  try { for (let i = 0; i < n; i++) updatePlayer(1 / 60); } catch (err) { document.title = 'SIMERR ' + err.message; return; }
  document.title = 'SIM z' + P.zone + ' x=' + P.pos.x.toFixed(1) + ' y=' + P.pos.y.toFixed(1) + ' z=' + P.pos.z.toFixed(1) + (window._blk ? ' BLK ' + window._blk : '');
}, 500);
