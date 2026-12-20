"use client";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiX, FiRotateCcw, FiPlay } from "react-icons/fi";
import "./arcade.css";

const storageKey = "nz:arcade:personal-best";
function seconds(ms: number) {
  return (ms / 1000).toFixed(2) + "s";
}

function Mascot() {
  return (
    <svg
      aria-hidden="true"
      className="mascot"
      viewBox="0 0 78 32"
      shapeRendering="crispEdges"
    >
      <path fill="rgb(var(--signal) / 0.32)" d="M0 30h74v1H0z" />
      <g fill="var(--accent)">
        <path d="M9 8h3v5h3v2h3v-3h3V5h2v2h2v2h6V7h2V5h2v14h-2v2h-6v2h6v-2h5v3h-3v2h-7v2h3v2H15v-2h-2v-7h2v-3h-4v-2H9z" />
        <path fill="var(--ink)" d="M21 11h14v7H21z" />
        <path fill="#f6f9ff" d="M24 13h2v3h-2zm7 0h2v3h-2z" />
        <path
          fill="color-mix(in srgb, var(--accent) 55%, var(--ink))"
          d="M17 19h4v2h-4zm0 5h4v2h-4z"
        />
      </g>
      <g className="toss">
        <path fill="#f1f6ff" d="M49 17h6v2h2v6h-2v2h-6v-2h-2v-6h2z" />
        <path
          fill="color-mix(in srgb, var(--accent) 77%, var(--ink))"
          d="M55 21h2v4h-2v2h-6v-2h4v-2h2z"
        />
      </g>
      <path
        fill="var(--accent)"
        d="M47 6h1v2h2v1h-2v2h-1V9h-2V8h2zM6 22h2v2H6zM64 12h2v2h-2z"
      />
    </svg>
  );
}

export default function Arcade({ close }: { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [mode, setMode] = useState<"menu" | "loading" | "playing" | "error">(
    "menu",
  );
  const [finish, setFinish] = useState<{ ms: number; glass: number } | null>(
    null,
  );
  const [best, setBest] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(storageKey)) || 0;
    } catch {
      return 0;
    }
  });
  const offline = location.protocol === "file:";
  const url = offline ? "./Nezar-Arcade.html" : "/arcade/index.html";
  useEffect(() => {
    const box = ref.current!;
    if (!box.open) box.showModal();
    const message = (event: MessageEvent) => {
      if (!frame.current || event.source !== frame.current.contentWindow)
        return;
      // Local files may be represented by an opaque origin in the browser.
      if (
        event.origin !== location.origin &&
        !(offline && event.origin === "null")
      )
        return;
      const data = event.data;
      if (data?.type === "bouncegame:ready") {
        setMode("playing");
        frame.current.focus();
      } else if (data?.type === "bouncegame:exit") box.close();
      else if (data?.type === "bouncegame:restart") setFinish(null);
      else if (
        data?.type === "bouncegame:complete" &&
        Number.isFinite(data.elapsedMs) &&
        data.elapsedMs > 0
      ) {
        const ms = data.elapsedMs;
        setFinish({ ms, glass: Number(data.glassBroken) || 0 });
        if (!best || ms < best) {
          setBest(ms);
          try {
            localStorage.setItem(storageKey, String(ms));
          } catch {}
        }
      }
    };
    window.addEventListener("message", message);
    return () => window.removeEventListener("message", message);
  }, [best, offline]);
  useEffect(() => {
    if (mode !== "loading") return;
    const id = window.setTimeout(() => setMode("error"), 30000);
    return () => clearTimeout(id);
  }, [mode]);
  function restart() {
    frame.current?.contentWindow?.postMessage(
      { type: "bouncegame:restart" },
      offline ? "*" : location.origin,
    );
    setFinish(null);
    frame.current?.focus();
  }
  const playing = mode === "playing";
  return (
    <dialog
      ref={ref}
      className={"arcadeBox " + (mode === "menu" ? "cabinet" : "arena " + mode)}
      aria-label="BounceGame arcade"
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="machine">
        <div className="coinLine">
          <span>
            <b aria-hidden="true">✦</b> Nezar’s arcade
          </span>
          {playing && (
            <button
              onClick={restart}
              title="Restart game"
              aria-label="Restart game"
            >
              <FiRotateCcw />
            </button>
          )}
          <button
            onClick={() => ref.current?.close()}
            aria-label="Close arcade"
            title="Exit game (Esc)"
          >
            <FiX />
          </button>
        </div>
        <div className="gameShelf">
          {mode === "menu" ? (
            <div className="marquee">
              <Mascot />
              <h2>
                Bounce<span>Game</span>
              </h2>
              <p>The cat says you can’t score in five seconds.</p>
              <div className="gameInstructions">
                Dodge the obstacles. Break the glass. Reach the goal.
              </div>
              <button className="startGame" onClick={() => setMode("loading")}>
                <FiPlay fill="currentColor" />
                Play game
              </button>
              <small>
                {best
                  ? "Your best · " + seconds(best)
                  : "3D game · Loads on play"}
              </small>
            </div>
          ) : (
            <>
              {mode !== "error" && (
                <iframe
                  ref={frame}
                  title="BounceGame 3D football"
                  src={url + "?embed=1"}
                  onError={() => setMode("error")}
                  allow="fullscreen"
                />
              )}
              {!playing && (
                <div className="gameStatus" role="status">
                  <Mascot />
                  {mode === "error" ? (
                    <>
                      <strong>The game couldn’t start</strong>
                      <p>
                        {offline
                          ? "Keep Nezar-Arcade.html and Nezar.html in the same folder. Make sure WebGL is enabled in your browser."
                          : "Check that WebGL is enabled in your browser."}
                      </p>
                      <button
                        className="startGame"
                        onClick={() => setMode("loading")}
                      >
                        Try again
                      </button>
                      <a href={url} target="_blank" rel="noreferrer">
                        Open separately <FiArrowUpRight />
                      </a>
                    </>
                  ) : (
                    <>
                      <strong>Warming up the stadium…</strong>
                      <small>Loading 3D models and physics</small>
                    </>
                  )}
                </div>
              )}
              {finish && (
                <div className="gameStatus" role="status">
                  <strong>
                    {finish.ms <= 5000 ? "You beat the cat!" : "Goal!"}
                  </strong>
                  <p>
                    {seconds(finish.ms)} · {finish.glass}{" "}
                    {finish.glass === 1 ? "pane" : "panes"} broken
                  </p>
                  <small>Personal best · {seconds(best)}</small>
                  <button className="startGame" onClick={restart}>
                    <FiRotateCcw />
                    Play again
                  </button>
                </div>
              )}
            </>
          )}
        </div>
        <div className="controlStrip">
          <span>
            <kbd>WASD</kbd> or <kbd>↑ ← ↓ →</kbd> Move
          </span>
          <span>
            <kbd>Space</kbd> Jump
          </span>
          <span>
            <kbd>Esc</kbd> Exit
          </span>
          <span className="touchHint">
            Move with the joystick. Tap Jump to clear obstacles.
          </span>
        </div>
      </div>
    </dialog>
  );
}
