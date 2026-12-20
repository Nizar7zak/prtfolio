"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  FiCode,
  FiCamera,
  FiArrowDown,
  FiMapPin,
  FiDownload,
  FiPause,
  FiPlay,
} from "react-icons/fi";
import { asset } from "./content";

// An inline first frame keeps the portrait visible during SSR, hydration and image decoding.
const firstFrame = `









                                        ......
                                      .:-=****=--+:
                                    ...:=+*xxxox*xo*=-:.
                                   ...:-=+*xxoo######x*+-:..
                                   ..:-==+*xoo##%%%%%%#o*+-..
                                 ....:-=+*xxoo####%%%%%%#x*=..
                               ..:...:-=+*xxooo#####%%%##oox.
                               :=-...:-=+xooooo#o##%%%%##oox:
                              .-*-..    ..=xo####%%@@%%###oo-
                              .=*=:  .:=-. .+o####x*xooo##oo=.
                              .=*+. ...=*x=..*o#ox=:-=++*oox-
                           .. .=+:.     .*+. =o%o*++xoox=+x*:
                             ..++... .:.=x=  -x#o+:..=**x*x+.
                              .+=.:=-:-=++.  -o#o*+-.++=xox=
                          ..  .+=.-+*++++-  .=o#oox*xxxxoox=-:
                          ..  .+=.-=++**+.  .*ooo##oo####oxoo+
                           .  .++.:==+**.  .:*#%#########o*##=
                           .  .=-..:-+*=     :xox#%######o*o#:
                           .. .:....:=**=.  .=*xxo##%%%##xxox.
                             ..-.  .:::-.   :-.-*o#%%##oo*x#*
                              .:.         ..-..=-+o#o#oox+o#:
                              ..     ...  ..-==++=-=*oox+*#-
                              ..    .:=-...-+**+++-.-***=-:
                                    ..--:..::=*xoox::=*+:
                              .:     .:=-::. .=xooo=-==-.
                              .+.     .=**+==*o##o+-::..
                              .=:      .--=+*xox*=:...
                               =.        ..::--::.                    .
                               -.                   .                  .
                                                 .-*.
                                             ..-=xo*
                                         ..=+*xxooo=
                                   .:-=====+**xxoox
                                   .-+****++*xxooo.
                                     -*xx***xxxox.
                                      =xxx**xxo*.
                                       =ox****-
                                        +ox=.
                                        -x:
                                        :*
                                         :




                                            :
                                            .








                                            ..`;

// Keep the finished portrait static. The transient light layer only draws the
// characters intersected by the wave, then sleeps until the next interaction.
const width = 960;
const letters = "nezar.build(01) => { const nz = [0, 1]; } ";
// Silver highlights and neutral greys fading into the same ink as the cover.
const tones = Array.from({ length: 256 }, (_, level) => {
  const t = level / 255;
  const r = Math.round(12 + 235 * t);
  const g = Math.round(14 + 235 * t);
  const b = Math.round(18 + 234 * t);
  return `rgb(${r} ${g} ${b})`;
});

function typeset(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = canvas.height = width;
  const source = document.createElement("canvas");
  source.width = 160;
  source.height = 120;
  const sampler = source.getContext("2d");
  if (!sampler) return;
  sampler.imageSmoothingQuality = "high";
  sampler.drawImage(image, 0, 0, source.width, source.height);
  const { data } = sampler.getImageData(0, 0, source.width, source.height);
  const values = new Uint8Array(source.width * source.height);
  ctx.fillStyle = "#0c0e12";
  ctx.fillRect(0, 0, width, width);
  ctx.font = "bold 9px monospace";
  ctx.textBaseline = "middle";
  const glyphs = " .:-+=ox*#%@$";
  for (let row = 0; row < 120; row++) {
    for (let col = 0; col < 160; col++) {
      const p = 4 * (row * 160 + col);
      const y =
        (data[p] * 0.34 + data[p + 1] * 0.53 + data[p + 2] * 0.13) / 255;
      const seed = (row * 31 + col * 19 + col * row * 7) % 137;
      const value = Math.min(1, Math.pow(Math.max(0, y - 0.025), 0.76) * 1.32);
      values[p / 4] = Math.round(value * 255);
      if (value < 0.04 && seed % 3 !== 0) continue;
      const char =
        seed % 9 < 3
          ? letters[(row * 7 + col) % letters.length]
          : glyphs[
              Math.min(glyphs.length - 1, Math.floor(value * glyphs.length))
            ];
      ctx.fillStyle = tones[values[p / 4]];
      ctx.fillText(char, 6 * col, 8 * row + 4);
    }
  }
  return values;
}

type Pulse = (x: number, y: number) => void;

function illuminate(
  canvas: HTMLCanvasElement,
  values: Uint8Array,
  cascade: boolean,
  pointer: { current: Pulse | null },
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = canvas.height = width;
  ctx.font = "bold 9px monospace";
  ctx.textBaseline = "middle";
  const start = performance.now();
  const readAccent = () =>
    getComputedStyle(canvas).getPropertyValue("--accent").trim() || "#84adff";
  let accent = readAccent();
  let x = 0,
    y = 0,
    touch = -Infinity;
  let frame = 0,
    last = -Infinity;

  function paint(now: number) {
    frame = 0;
    const elapsed = now - start;
    const age = now - touch;
    const falling = cascade && elapsed < 1530;
    const wave = age < 620;
    if (falling || wave) frame = requestAnimationFrame(paint);
    if (frame && now - last < 25) return;
    last = now;
    ctx!.clearRect(0, 0, width, width);
    if (!frame) return;
    function flash(col: number, row: number, power: number) {
      const index = row * 160 + col;
      const light = values[index] / 255;
      const seed = (row * 17 + col * 31 + row * col) % 89;
      if (light < 0.24 && seed % 3 !== 0) return;
      ctx!.globalAlpha = Math.min(1, power * (0.55 + light));
      ctx!.fillStyle =
        seed % 9 === 0 ? "#f7f9fc" : power > 0.8 ? "#dce1eb" : accent;
      if (power > 0.78 && seed % 4 === 0) {
        ctx!.fillStyle = accent;
        ctx!.fillRect(col * 6, row * 8, 5, 7);
        return;
      }
      ctx!.fillText(
        letters[(seed + Math.floor(now / 80)) % letters.length],
        col * 6,
        row * 8 + 4,
      );
    }
    if (falling) {
      for (let col = 0; col < 160; col++) {
        const delay = 2 * col + ((col * 71 + col * col) % 220);
        const head = Math.floor((elapsed - delay) / 7);
        for (
          let row = Math.max(0, head - 18);
          row <= Math.min(119, head);
          row++
        ) {
          flash(col, row, (1 - (head - row) / 19) ** 2);
        }
      }
    }
    if (wave) {
      const progress = Math.max(0, age / 620);
      const radius = 16 + 134 * (1 - (1 - progress) ** 2);
      const reach = radius + 30;
      const right = Math.min(159, (x + reach) / 6);
      const bottom = Math.min(119, (y + reach) / 8);
      for (
        let col = Math.max(0, Math.floor((x - reach) / 6));
        col <= right;
        col++
      ) {
        for (
          let row = Math.max(0, Math.floor((y - reach) / 8));
          row <= bottom;
          row++
        ) {
          const distance = Math.hypot(col * 6 - x, row * 8 - y);
          const strength = 1 - Math.abs(distance - radius) / 30;
          if (strength > 0) flash(col, row, strength * (1 - progress ** 2));
        }
      }
    }
  }
  pointer.current = (px, py) => {
    x = px;
    y = py;
    touch = performance.now();
    if (!frame) frame = requestAnimationFrame(paint);
  };
  const workspace = canvas.closest(".workspace");
  const theme = new MutationObserver(() => {
    const next = readAccent();
    if (next === accent) return;
    accent = next;
    pointer.current?.(width * 0.53, width * 0.35);
  });
  if (workspace) theme.observe(workspace, { attributeFilter: ["class"] });
  if (cascade) frame = requestAnimationFrame(paint);
  return () => {
    theme.disconnect();
    cancelAnimationFrame(frame);
    pointer.current = null;
    ctx.clearRect(0, 0, width, width);
  };
}

export default function Cover({
  projects,
  paused,
  pause,
}: {
  projects: () => void;
  paused: boolean;
  pause: () => void;
}) {
  const [code, setCode] = useState(true);
  const [values, setValues] = useState<Uint8Array>();
  const portrait = useRef<HTMLImageElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const light = useRef<HTMLCanvasElement>(null);
  const pulse = useRef<Pulse | null>(null);
  const played = useRef(false);
  useEffect(() => {
    const image = portrait.current!;
    const layer = overlay.current!;
    const draw = () => {
      setValues(typeset(layer, image));
    };
    if (image.complete && image.naturalWidth) draw();
    else image.addEventListener("load", draw);
    return () => image.removeEventListener("load", draw);
  }, []);
  useEffect(() => {
    if (!values || paused || !code) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const update = () => {
      stop?.();
      if (!media.matches && light.current) {
        stop = illuminate(light.current, values, !played.current, pulse);
      }
      played.current = true;
    };
    update();
    media.addEventListener("change", update);
    return () => {
      stop?.();
      media.removeEventListener("change", update);
    };
  }, [values, code, paused]);
  function look(e: PointerEvent<HTMLElement>) {
    if (paused || window.matchMedia("(prefers-reduced-motion:reduce)").matches)
      return;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    if (code) pulse.current?.(x * width, y * width);
    else if (e.pointerType === "mouse") {
      target.style.setProperty("--look-x", x * 100 + "%");
      target.style.setProperty("--look-y", y * 100 + "%");
    }
  }
  return (
    <section
      id="home"
      tabIndex={-1}
      className={"home scene cover" + (code ? " inCode" : "")}
    >
      <div className="coverFrame">
        <div
          className="plate"
          onPointerDown={look}
          onPointerMove={look}
          onPointerLeave={(e) => {
            e.currentTarget.style.removeProperty("--look-x");
            e.currentTarget.style.removeProperty("--look-y");
          }}
        >
          {!values && (
            <pre className="portraitProof" aria-hidden="true">
              {firstFrame}
            </pre>
          )}
          <canvas className="typePortrait" ref={overlay} aria-hidden="true" />
          <canvas className="glyphLight" ref={light} aria-hidden="true" />
          <div className="platePhoto" style={{ opacity: code ? 0 : 1 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={portrait}
              src={asset("/profile.jpg")}
              alt="Nezar Zakout wearing a black shirt"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
      <div className="intro">
        <div className="tag">
          <span />
          Open to work
        </div>
        <h1>
          Nezar <br />
          Zakout<span>.</span>
        </h1>
        <p>
          AI Engineer <span>at</span> Bayzat
        </p>
        <div className="homeLocation">
          <FiMapPin aria-hidden="true" />
          <span>
            <span className="city">Ismailia, </span>Egypt
          </span>
          <span aria-hidden="true">·</span>
          <span>Planning to return to Switzerland</span>
        </div>
        <div className="buttons">
          <button className="primary" onClick={projects}>
            View projects <FiArrowDown />
          </button>
          <a href={asset("/cv.pdf")} download="Nezar_Zakout_CV.pdf">
            Download CV <FiDownload />
          </a>
        </div>
      </div>
      <button
        className="motion"
        title={paused ? "Resume animation" : "Pause animation"}
        aria-label={paused ? "Resume animation" : "Pause animation"}
        onClick={pause}
      >
        {paused ? <FiPlay /> : <FiPause />}
      </button>
      <button
        className="portraitMode"
        disabled={!values}
        onClick={() => setCode((current) => !current)}
        aria-label={code ? "Show photograph" : "Show ASCII portrait"}
      >
        {code ? <FiCamera /> : <FiCode />}
        {code ? "Photo" : "ASCII"}
      </button>
    </section>
  );
}
