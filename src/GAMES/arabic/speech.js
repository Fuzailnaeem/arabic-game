export const speechSupported = () => {
  if (typeof window === "undefined") return false;
  return "speechSynthesis" in window || "Audio" in window;
};

// ---------- Native Voice Cache ----------
let cachedVoices = [];
let voicesReady = false;
let voicesReadyPromise = null;

export function warmVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return Promise.resolve([]);
  }

  if (voicesReadyPromise) return voicesReadyPromise;

  const synth = window.speechSynthesis;

  voicesReadyPromise = new Promise((resolve) => {
    const tryResolve = () => {
      const voices = synth.getVoices();
      if (voices && voices.length > 0) {
        cachedVoices = voices;
        voicesReady = true;
        resolve(voices);
        return true;
      }
      return false;
    };

    if (tryResolve()) return;

    const onChange = () => {
      if (tryResolve()) {
        synth.onvoiceschanged = null;
        synth.removeEventListener?.("voiceschanged", onChange);
      }
    };

    synth.onvoiceschanged = onChange;
    synth.addEventListener?.("voiceschanged", onChange);

    let attempts = 0;
    const poll = setInterval(() => {
      attempts++;
      if (tryResolve() || attempts > 20) {
        clearInterval(poll);
        if (attempts > 20 && !voicesReady) {
          voicesReady = true;
          resolve(cachedVoices);
        }
      }
    }, 150);
  });

  return voicesReadyPromise;
}

if (typeof window !== "undefined") {
  setTimeout(() => warmVoices(), 0);
}

// ---------- Voice lookup ----------
function getVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  if (voicesReady && cachedVoices.length > 0) return cachedVoices;
  const v = window.speechSynthesis.getVoices() || [];
  if (v.length > 0) cachedVoices = v;
  return v;
}

export function getArabicVoice() {
  const voices = getVoices();
  if (!voices.length) return null;

  const lower = (v) => (v.lang || "").toLowerCase();

  return (
    voices.find((v) => lower(v) === "ar-sa") ||
    voices.find((v) => lower(v).startsWith("ar")) ||
    null
  );
}

export function hasArabicVoice() {
  return !!getArabicVoice();
}

// ---------- Pre-generated audio manifest ----------
// public/audio/manifest.json  ->  { "عربي text": "abc123.mp3", ... }
let manifest = null;
let manifestPromise = null;

function loadManifest() {
  if (!manifestPromise) {
    manifestPromise = fetch("/audio/manifest.json")
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => ({}))
      .then((m) => {
        manifest = m || {};
        return manifest;
      });
  }
  return manifestPromise;
}

if (typeof window !== "undefined") {
  loadManifest();
}

// ---------- Audio state ----------
let currentAudio = null;
let currentAudioResolve = null;

function playFile(file, rate) {
  return new Promise((resolve) => {
    const audio = new Audio(`/audio/${file}`);
    audio.playbackRate = Math.min(2, Math.max(0.5, rate));
    audio.preservesPitch = true;

    currentAudio = audio;
    currentAudioResolve = resolve;

    const finish = (result) => {
      if (currentAudio === audio) {
        currentAudio = null;
        currentAudioResolve = null;
      }
      resolve(result);
    };

    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);
    audio.play().catch((err) => {
      if (err?.name !== "AbortError") {
        console.error("[speak] Audio play failed:", err);
      }
      finish(false);
    });
  });
}

function speakNative(cleanText, rate) {
  if (!hasArabicVoice() || !("speechSynthesis" in window)) {
    return Promise.resolve(false);
  }

  const synth = window.speechSynthesis;
  try { synth.cancel(); } catch (_) {}

  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(cleanText);
    const voice = getArabicVoice();

    u.voice = voice;
    u.lang = voice.lang;
    u.rate = Math.min(2, Math.max(0.1, rate));
    u.pitch = 1;
    u.volume = 1;

    u.onend = () => resolve(true);
    u.onerror = (e) => {
      if (e.error !== "interrupted" && e.error !== "canceled") {
        console.error("[speak] Native error:", e.error);
      }
      resolve(false);
    };

    synth.speak(u);
  });
}

// ---------- Speak ----------
export async function speak(text, rate = 0.8) {
  if (!text || !String(text).trim()) return false;

  const cleanText = String(text).trim();

  // Pehle jo bhi chal raha hai usse roko
  stopSpeaking();

  await loadManifest();

  // STRATEGY 1: Pre-generated file (sabke liye same awaaz)
  const file = manifest?.[cleanText];
  if (file) {
    const ok = await playFile(file, rate);
    if (ok) return true;
  }

  // STRATEGY 2: Native voice (agar file nahi mili ya fail hui)
  return speakNative(cleanText, rate);
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (_) {}
    currentAudio = null;
  }
  if (currentAudioResolve) {
    const r = currentAudioResolve;
    currentAudioResolve = null;
    r(false);
  }
}