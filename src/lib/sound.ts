export type SoundName = "tap" | "start" | "success" | "wrong" | "finish";

let audioContext: AudioContext | null = null;

function tone(context: AudioContext, frequency: number, start: number, duration: number, volume = 0.045) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
}

export function playSound(name: SoundName, enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;

  try {
    audioContext ??= new AudioContext();
    if (audioContext.state === "suspended") void audioContext.resume();
    const now = audioContext.currentTime;

    if (name === "tap") tone(audioContext, 260, now, 0.045, 0.025);
    if (name === "start") {
      tone(audioContext, 330, now, 0.08);
      tone(audioContext, 440, now + 0.08, 0.1);
    }
    if (name === "success") {
      tone(audioContext, 440, now, 0.09);
      tone(audioContext, 660, now + 0.08, 0.14);
    }
    if (name === "wrong") {
      tone(audioContext, 170, now, 0.15);
      tone(audioContext, 120, now + 0.1, 0.18);
    }
    if (name === "finish") {
      tone(audioContext, 392, now, 0.12);
      tone(audioContext, 523, now + 0.11, 0.12);
      tone(audioContext, 659, now + 0.22, 0.22);
    }
  } catch {
    // Sound is optional; browsers without Web Audio still get the full game.
  }
}
