"use client";

/**
 * Casino sounds synthesised with the Web Audio API: no audio files to download,
 * and nothing plays unless the visitor switched sounds on.
 */

type Note = { freq: number; at: number; duration: number; type?: OscillatorType; gain?: number };

let context: AudioContext | null = null;

function play(notes: Note[]) {
  if (typeof window === "undefined") return;
  try {
    context ??= new AudioContext();
    const ctx = context;
    const now = ctx.currentTime;
    for (const note of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = note.type ?? "triangle";
      osc.frequency.value = note.freq;
      const start = now + note.at;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(note.gain ?? 0.12, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + note.duration);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + note.duration + 0.02);
    }
  } catch {
    // Audio unavailable: the game is fully usable without sound.
  }
}

export const sounds = {
  /** Two chips clinking on the felt. */
  chip: () =>
    play([
      { freq: 2400, at: 0, duration: 0.05, type: "square", gain: 0.05 },
      { freq: 3100, at: 0.06, duration: 0.05, type: "square", gain: 0.04 },
    ]),
  /** A card being dealt. */
  deal: () => play([{ freq: 520, at: 0, duration: 0.08, type: "sawtooth", gain: 0.03 }]),
  win: () =>
    play([
      { freq: 660, at: 0, duration: 0.12 },
      { freq: 880, at: 0.1, duration: 0.18 },
    ]),
  lose: () =>
    play([
      { freq: 330, at: 0, duration: 0.15 },
      { freq: 247, at: 0.12, duration: 0.25 },
    ]),
  /** Slot-machine style arpeggio. */
  jackpot: () =>
    play(
      [523, 659, 784, 1047, 1319, 1568].map((freq, i) => ({ freq, at: i * 0.08, duration: 0.2 }))
    ),
};
