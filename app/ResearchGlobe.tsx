"use client";

import { useEffect, useRef } from "react";
import { land } from "./land";

const rad = Math.PI / 180;
const tau = Math.PI * 2;
const radius = 354;
const { sin, cos } = Math;
const tilt = 6 * rad;
const palettes = {
  theme0: {
    ocean: ["#0c0e12dd", "#121e37d4", "#244e9aae"],
    land: ["#e1ebffda", "#8bb4ffb4", "#628cd688"],
    grid: "#94baff40",
    rim: "#adcaffbd",
    glow: "#467fff",
    line: "#84adff",
    core: "#f8fbff",
  },
  theme1: {
    ocean: ["#0c1212dd", "#0c302ed4", "#106452ae"],
    land: ["#c7ffdbda", "#63e9b7b4", "#32968488"],
    grid: "#6becb440",
    rim: "#79ffccbd",
    glow: "#42ffab",
    line: "#76ffb2",
    core: "#f1fff6",
  },
  theme2: {
    ocean: ["#0c0e12dd", "#1c2028d4", "#575e6dae"],
    land: ["#f6f8ffda", "#ccd3dfb4", "#838d9f88"],
    grid: "#d4dde940",
    rim: "#ecf1ffbd",
    glow: "#bbc6d9",
    line: "#f8fbff",
    core: "#ffffff",
  },
};

function makePaint(c: CanvasRenderingContext2D, theme: keyof typeof palettes) {
  const palette = palettes[theme];
  const ocean = c.createRadialGradient(0, 0, 0, 0, 0, 394);
  ocean.addColorStop(0, palette.ocean[0]);
  ocean.addColorStop(0.8, palette.ocean[1]);
  ocean.addColorStop(0.885, palette.ocean[2]);
  ocean.addColorStop(0.9, palette.glow + "4d");
  ocean.addColorStop(0.91, palette.glow + "22");
  ocean.addColorStop(1, palette.glow + "00");
  const ink = c.createLinearGradient(-180, -300, 110, 320);
  ink.addColorStop(0, palette.land[0]);
  ink.addColorStop(0.55, palette.land[1]);
  ink.addColorStop(1, palette.land[2]);
  const light = c.createRadialGradient(0, 0, 0, 0, 0, 4);
  light.addColorStop(0, palette.glow + "cf");
  light.addColorStop(1, palette.glow + "00");
  return { theme, palette, ocean, ink, light };
}
const origin = point(34.46, 31.5);
const routes = [
  { end: point(-63.57, 44.65), lift: 154 },
  { end: point(6.63, 46.52), lift: 70 },
  { end: point(-0.19, 5.6), lift: 55 },
  { end: point(77.2, 28.61), lift: 115 },
  { end: point(103.82, 1.35), lift: 70 },
];

function point(lon: number, lat: number) {
  const ring = cos(lat * rad);
  return {
    x: ring * sin(lon * rad),
    y: sin(lat * rad),
    z: ring * cos(lon * rad),
  };
}

// Sample the coastlines once. Keep the physical spacing of the dots even
// as each ring of latitude shrinks towards the poles.
function makeEarth() {
  const mask = document.createElement("canvas");
  mask.width = 720;
  mask.height = 360;
  const brush = mask.getContext("2d")!;
  brush.setTransform(2, 0, 0, -2, 360, 180);
  brush.fill(new Path2D(land), "evenodd");
  const pixels = brush.getImageData(0, 0, 720, 360).data;
  const points = [];
  for (let lat = -56; lat < 84; lat += 1) {
    const step = 1 / cos(lat * rad);
    for (let lon = -88; lon < 122; lon += step) {
      const i = (90 - lat) * 2 * 720 + Math.round((lon + 180) * 2);
      if (pixels[i * 4 + 3] > 96) points.push(point(lon, lat));
    }
  }
  const grid = [];
  for (let lon = -75; lon <= 120; lon += 15)
    grid.push(Array.from({ length: 91 }, (_, i) => point(lon, i * 2 - 90)));
  for (let lat = -75; lat <= 75; lat += 15)
    grid.push(Array.from({ length: 111 }, (_, i) => point(i * 2 - 90, lat)));
  return { points, grid };
}

export default function ResearchGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const workspace = canvas.closest(".workspace");
    const readTheme = () =>
      workspace?.classList.contains("theme1")
        ? "theme1"
        : workspace?.classList.contains("theme2")
          ? "theme2"
          : "theme0";
    let paint = makePaint(ctx, readTheme());
    let still = workspace?.classList.contains("still");
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let earth: ReturnType<typeof makeEarth> | undefined;
    let frame = 0,
      visible = false,
      elapsed = 0,
      last = 0;
    const circle = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, tau);
    };
    function draw(c: CanvasRenderingContext2D) {
      earth ??= makeEarth();
      const { palette, ocean, ink, light } = paint;
      const angle = (17 + 4 * sin(elapsed * 0.18)) * rad;
      const a = cos(angle),
        b = sin(angle);
      const u = cos(tilt),
        v = sin(tilt);
      function project(p: ReturnType<typeof point>) {
        const front = p.x * b + p.z * a;
        return {
          x: radius * (p.x * a - p.z * b),
          y: radius * (v * front - u * p.y),
          depth: u * front + v * p.y,
        };
      }
      c.resetTransform();
      c.clearRect(0, 0, canvas.width, canvas.height);
      const scale = canvas.width / 800;
      c.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
      c.rotate(-8 * rad);

      c.fillStyle = ocean;
      c.fillRect(-400, -400, 800, 800);
      circle(0, 0, radius);
      c.lineWidth = 1.4;
      c.strokeStyle = palette.rim;
      c.stroke();

      c.beginPath();
      for (const line of earth.grid) {
        let connected = false;
        for (const p of line) {
          const { x, y, depth } = project(p);
          if (depth > 0) {
            if (connected) c.lineTo(x, y);
            else c.moveTo(x, y);
          }
          connected = depth > 0;
        }
      }
      c.lineWidth = 0.85;
      c.strokeStyle = palette.grid;
      c.stroke();

      c.fillStyle = ink;
      c.beginPath();
      for (const p of earth.points) {
        const { x, y, depth } = project(p);
        if (depth < 0) continue;
        const r = 0.82 + depth;
        c.moveTo(x + r, y);
        c.arc(x, y, r, 0, tau);
      }
      c.fill();

      const start = project(origin);
      function beacon(x: number, y: number, r: number) {
        c.save();
        c.translate(x, y);
        c.scale(r, r);
        c.fillStyle = light;
        c.fillRect(-4, -4, 8, 8);
        circle(0, 0, 1);
        c.fillStyle = palette.core;
        c.fill();
        c.restore();
      }
      routes.forEach(({ end, lift }, i) => {
        const to = project(end);
        const mx = (start.x + to.x) / 2;
        const my = (start.y + to.y) / 2 - lift;
        c.beginPath();
        c.moveTo(start.x, start.y);
        c.quadraticCurveTo(mx, my, to.x, to.y);
        c.strokeStyle = palette.glow + "30";
        c.lineWidth = 6;
        c.stroke();
        c.strokeStyle = palette.line + "e6";
        c.lineWidth = 1.7;
        c.stroke();
        const t = (elapsed / (4.2 + i * 0.46) + 0.38 + i * 0.61) % 1;
        const k = 1 - t;
        beacon(to.x, to.y, 4.2);
        beacon(
          k * k * start.x + 2 * k * t * mx + t * t * to.x,
          k * k * start.y + 2 * k * t * my + t * t * to.y,
          3,
        );
      });
      const pulse = (elapsed * 0.43) % 1;
      c.strokeStyle = palette.line;
      c.lineWidth = 1.7;
      circle(start.x, start.y, 12);
      c.stroke();
      c.globalAlpha = 1 - pulse;
      circle(start.x, start.y, 14 + pulse * 19);
      c.stroke();
      c.globalAlpha = 1;
      beacon(start.x, start.y, 7.4);
    }

    const animate = (time: number) => {
      if (time - last >= 1000 / 24) {
        elapsed += Math.min(time - last, 100) / 1000;
        last = time;
        draw(ctx);
      }
      frame = requestAnimationFrame(animate);
    };
    const refresh = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const size = Math.min(
        1800,
        Math.round(canvas.clientWidth * Math.max(1.5, devicePixelRatio)),
      );
      if (!size) return;
      if (size !== canvas.width) canvas.width = canvas.height = size;
      draw(ctx);
      if (media.matches || still) return;
      last = performance.now();
      frame = requestAnimationFrame(animate);
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const resize = new ResizeObserver(refresh);
    const motion = new MutationObserver(() => {
      const theme = readTheme();
      const nextStill = workspace?.classList.contains("still");
      if (theme === paint.theme && still === nextStill) return;
      if (theme !== paint.theme) paint = makePaint(ctx, theme);
      still = nextStill;
      refresh();
    });
    intersection.observe(canvas);
    resize.observe(canvas);
    if (workspace) motion.observe(workspace, { attributeFilter: ["class"] });
    media.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      cancelAnimationFrame(frame);
      motion.disconnect();
      intersection.disconnect();
      resize.disconnect();
      media.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      width={800}
      height={800}
      style={{ display: "block", width: "100%", height: "auto" }}
    />
  );
}
