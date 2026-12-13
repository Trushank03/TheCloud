import { useSyncExternalStore } from "react";

/**
 * Monsoon: a fully synthesized rain soundscape (Web Audio) + shared state
 * for the visual rain / lightning. No audio files required.
 */
export type Intensity = 0 | 1 | 2 | 3;
export const INTENSITY_LABEL = ["Clear", "Drizzle", "Monsoon", "Downpour"] as const;

interface State {
  sound: boolean;
  intensity: Intensity;
  ducked: boolean;
}

let state: State = { sound: false, intensity: 1, ducked: false };
const listeners = new Set<() => void>();
const thunderListeners = new Set<() => void>();

function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
  applyAudio();
  scheduleLightning();
}

export function useMonsoon() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
  );
}
export const getMonsoon = () => state;

export function onLightning(cb: () => void) {
  thunderListeners.add(cb);
  return () => {
    thunderListeners.delete(cb);
  };
}

/* ---------------- audio graph ---------------- */
let ctx: AudioContext | null = null;
let master: GainNode;
let body: GainNode;
let bodyFilter: BiquadFilterNode;
let hiss: GainNode;
let rumble: GainNode;
let wet: GainNode;
let reverb: ConvolverNode;
let brownBuf: AudioBuffer;
let dripTimer: number | undefined;
let suspendTimer: number | undefined;

const BODY = [0, 0.3, 0.52, 0.8];
const HISS = [0, 0.05, 0.09, 0.15];
const RUMBLE = [0, 0.18, 0.3, 0.45];
const CUTOFF = [1500, 3800, 5200, 7000];
const DRIP_MS = [0, 900, 450, 220];
const VOLUME = 0.55;

function makeNoise(c: AudioContext, kind: "pink" | "brown" | "white", seconds = 8) {
  const len = c.sampleRate * seconds;
  const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === "white") d[i] = w;
      else if (kind === "pink") {
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
        b6 = w * 0.115926;
      } else {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      }
    }
    // crossfade the loop seam
    const f = Math.floor(c.sampleRate * 0.4);
    for (let i = 0; i < f; i++) {
      const t = i / f;
      d[i] = d[i] * t + d[len - f + i] * (1 - t);
    }
  }
  return buf;
}

function loop(c: AudioContext, buf: AudioBuffer) {
  const s = c.createBufferSource();
  s.buffer = buf;
  s.loop = true;
  s.loopStart = 0.4;
  s.loopEnd = buf.duration - 0.4;
  s.start(0, Math.random() * 4);
  return s;
}

function ensureAudio() {
  if (ctx) return;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  const c = ctx;
  master = c.createGain();
  master.gain.value = 0;
  master.connect(c.destination);

  // soft room reverb
  const irLen = c.sampleRate * 2.8;
  const ir = c.createBuffer(2, irLen, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < irLen; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / irLen, 3.2);
  }
  reverb = c.createConvolver();
  reverb.buffer = ir;
  wet = c.createGain();
  wet.gain.value = 0.55;
  reverb.connect(wet);
  wet.connect(master);

  const pink = makeNoise(c, "pink");
  const white = makeNoise(c, "white", 4);
  brownBuf = makeNoise(c, "brown", 10);

  // rain body
  body = c.createGain();
  body.gain.value = 0;
  bodyFilter = c.createBiquadFilter();
  bodyFilter.type = "lowpass";
  bodyFilter.frequency.value = 3800;
  const bodyHp = c.createBiquadFilter();
  bodyHp.type = "highpass";
  bodyHp.frequency.value = 260;
  loop(c, pink).connect(bodyHp);
  bodyHp.connect(bodyFilter);
  bodyFilter.connect(body);
  body.connect(master);
  body.connect(reverb);

  // slow gusts
  const lfo = c.createOscillator();
  const lfoGain = c.createGain();
  lfo.frequency.value = 0.07;
  lfoGain.gain.value = 0.06;
  lfo.connect(lfoGain);
  lfoGain.connect(body.gain);
  lfo.start();

  // leaf-patter hiss
  hiss = c.createGain();
  hiss.gain.value = 0;
  const hissHp = c.createBiquadFilter();
  hissHp.type = "highpass";
  hissHp.frequency.value = 4200;
  loop(c, white).connect(hissHp);
  hissHp.connect(hiss);
  hiss.connect(master);

  // distant low rumble
  rumble = c.createGain();
  rumble.gain.value = 0;
  const rumbleLp = c.createBiquadFilter();
  rumbleLp.type = "lowpass";
  rumbleLp.frequency.value = 170;
  loop(c, brownBuf).connect(rumbleLp);
  rumbleLp.connect(rumble);
  rumble.connect(master);
}

function drip() {
  if (!ctx || !state.sound || state.intensity === 0) return;
  const c = ctx;
  const t = c.currentTime;
  const o = c.createOscillator();
  const g = c.createGain();
  const f = 900 + Math.random() * 1700;
  o.type = "sine";
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f * 1.9, t + 0.06);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.05 + Math.random() * 0.05, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
  const pan = c.createStereoPanner();
  pan.pan.value = Math.random() * 2 - 1;
  o.connect(g);
  g.connect(pan);
  pan.connect(master);
  pan.connect(reverb);
  o.start(t);
  o.stop(t + 0.15);
}

function startDrips() {
  stopDrips();
  const tick = () => {
    drip();
    const base = DRIP_MS[state.intensity] || 1200;
    dripTimer = window.setTimeout(tick, base * (0.4 + Math.random() * 1.4));
  };
  tick();
}
function stopDrips() {
  if (dripTimer) window.clearTimeout(dripTimer);
  dripTimer = undefined;
}

function rumbleThunder() {
  if (!ctx || !state.sound) return;
  const c = ctx;
  const t = c.currentTime;
  const src = c.createBufferSource();
  src.buffer = brownBuf;
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(520, t);
  lp.frequency.exponentialRampToValueAtTime(70, t + 5);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(1.1, t + 0.5);
  g.gain.setValueAtTime(1.1, t + 0.9);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 6.5);
  src.connect(lp);
  lp.connect(g);
  g.connect(master);
  g.connect(reverb);
  src.start(t, Math.random() * 6);
  src.stop(t + 7);
}

function applyAudio() {
  const { sound, intensity, ducked } = state;
  if (sound) {
    ensureAudio();
    if (!ctx) return;
    if (suspendTimer) window.clearTimeout(suspendTimer);
    void ctx.resume();
    const t = ctx.currentTime;
    const vol = VOLUME * (ducked ? 0.22 : 1);
    master.gain.setTargetAtTime(vol, t, 0.9);
    body.gain.setTargetAtTime(BODY[intensity], t, 1.2);
    hiss.gain.setTargetAtTime(HISS[intensity], t, 1.2);
    rumble.gain.setTargetAtTime(RUMBLE[intensity], t, 1.2);
    bodyFilter.frequency.setTargetAtTime(CUTOFF[intensity], t, 1.2);
    if (dripTimer === undefined) startDrips();
  } else if (ctx) {
    const t = ctx.currentTime;
    master.gain.setTargetAtTime(0, t, 0.45);
    stopDrips();
    const c = ctx;
    suspendTimer = window.setTimeout(() => {
      if (!state.sound) void c.suspend();
    }, 2500);
  }
}

/* ---------------- lightning ---------------- */
let lightningTimer: number | undefined;
function scheduleLightning() {
  if (state.intensity < 2) {
    if (lightningTimer) window.clearTimeout(lightningTimer);
    lightningTimer = undefined;
    return;
  }
  if (lightningTimer) return;
  const next = () => {
    const wait = (state.intensity === 3 ? 14000 : 28000) + Math.random() * 28000;
    lightningTimer = window.setTimeout(() => {
      lightningTimer = undefined;
      if (state.intensity >= 2 && !document.hidden) strike();
      if (state.intensity >= 2) next();
    }, wait);
  };
  next();
}

export function strike() {
  thunderListeners.forEach((l) => l());
  window.setTimeout(rumbleThunder, 700 + Math.random() * 900);
}

/* ---------------- public controls ---------------- */
export function setSound(on: boolean) {
  const patch: Partial<State> = { sound: on };
  if (on && state.intensity === 0) patch.intensity = 1;
  set(patch);
}
export function toggleSound() {
  setSound(!state.sound);
}
export function setIntensity(i: Intensity) {
  set({ intensity: i });
}
export function duck(on: boolean) {
  set({ ducked: on });
}
export function initMonsoon() {
  scheduleLightning();
}
