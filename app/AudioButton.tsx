"use client";

import { useEffect, useState } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";

// One bar per row. The first chord note is the bass, the melody uses beat offsets.
const score = [
  {
    chord: [44, 51, 55, 58, 60],
    melody: [
      [0.7, 75],
      [1.5, 72],
      [2.6, 70],
    ],
  },
  {
    chord: [43, 50, 53, 58, 62],
    melody: [
      [0.5, 69],
      [2, 70],
    ],
  },
  {
    chord: [41, 48, 51, 56, 60],
    melody: [
      [0, 67],
      [1.6, 68],
      [2.5, 72],
    ],
  },
  {
    chord: [43, 50, 55, 58, 63],
    melody: [
      [0.6, 65],
      [1, 67],
      [2.6, 70],
    ],
  },
  {
    chord: [44, 51, 55, 58, 60],
    melody: [
      [0, 72],
      [1.6, 75],
      [2.6, 77],
      [3, 75],
    ],
  },
  {
    chord: [48, 55, 58, 62, 63],
    melody: [
      [0.5, 74],
      [2, 70],
    ],
  },
  {
    chord: [46, 53, 56, 60, 62],
    melody: [
      [0, 67],
      [1.6, 65],
      [2.6, 62],
    ],
  },
  {
    chord: [39, 50, 53, 55, 58],
    melody: [
      [0.6, 67],
      [1.5, 63],
    ],
  },
];

const beat = 60 / 68;

function play(ctx: AudioContext) {
  const volume = ctx.createGain();
  volume.gain.value = 0.42;
  volume.connect(ctx.destination);

  const keys = ctx.createGain();
  keys.connect(volume);
  const echo = ctx.createDelay();
  const tone = ctx.createBiquadFilter();
  const feedback = ctx.createGain();
  echo.delayTime.value = beat * 0.75;
  tone.frequency.value = 1250;
  feedback.gain.value = 0.23;
  keys.connect(echo).connect(tone).connect(feedback).connect(volume);
  feedback.connect(echo);

  function note(midi: number, time: number, velocity: number, pan: number) {
    const frequency = 440 * 2 ** ((midi - 69) / 12);
    const stereo = ctx.createStereoPanner();
    stereo.pan.value = pan;
    stereo.connect(keys);

    // The bell-like overtones fade first, leaving a soft, sustained fundamental.
    function partial(ratio: number, level: number, decay: number) {
      const osc = ctx.createOscillator();
      const envelope = ctx.createGain();
      osc.frequency.value = frequency * ratio;
      envelope.gain.setValueAtTime(0, time);
      envelope.gain.linearRampToValueAtTime(velocity * level, time + 0.025);
      envelope.gain.setTargetAtTime(0, time + 0.06, decay);
      osc.connect(envelope).connect(stereo);
      osc.start(time);
      osc.stop(time + 0.08 + decay * 7);
    }

    partial(1, 1, midi < 64 ? 1.25 : 0.72);
    partial(2.003, 0.18, 0.46);
    partial(3.012, 0.1, 0.18);
  }

  let bar = 0;
  let next = ctx.currentTime + 0.04;
  function schedule() {
    if (document.hidden || next > ctx.currentTime + 0.6) return;
    next = Math.max(next, ctx.currentTime + 0.02);
    const { chord, melody } = score[bar];
    chord.forEach((pitch, i) => {
      note(pitch, next + i * 0.053, i === 0 ? 0.095 : 0.052, (i - 2) * 0.09);
    });
    melody.forEach(([offset, pitch], i) => {
      note(pitch, next + offset * beat, i === 0 ? 0.089 : 0.075, 0.16);
    });
    next += beat * 4;
    bar = (bar + 1) % score.length;
  }

  schedule();
  const timer = window.setInterval(schedule, 250);
  return () => {
    window.clearInterval(timer);
    volume.gain.setTargetAtTime(0, ctx.currentTime, 0.012);
    window.setTimeout(() => void ctx.close(), 80);
  };
}

export default function AudioButton() {
  const [audio, setAudio] = useState<AudioContext | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    if (!audio) return;
    const ctx = audio;
    const stop = play(ctx);
    let disposed = false;
    function sync() {
      const change = document.hidden ? ctx.suspend() : ctx.resume();
      change.catch(() => {
        if (!disposed) setAudio(null);
      });
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      document.removeEventListener("visibilitychange", sync);
      stop();
    };
  }, [audio]);

  function toggle() {
    try {
      setAudio(audio ? null : new AudioContext());
    } catch {
      setUnavailable(true);
    }
  }

  const label = unavailable
    ? "Audio unavailable"
    : audio
      ? "Pause ambient sound"
      : "Play ambient sound";

  return (
    <button
      type="button"
      className="audio"
      title={label}
      aria-label={label}
      aria-pressed={!!audio}
      disabled={unavailable}
      onClick={toggle}
    >
      {audio ? <FiVolume2 /> : <FiVolumeX />}
    </button>
  );
}
