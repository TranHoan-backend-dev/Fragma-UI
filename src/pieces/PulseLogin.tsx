import { useState, useEffect } from "react"
import { Fingerprint, Check, RotateCcw, Play } from "lucide-react"

export default function PulseLogin({ speed = 1 }: { speed?: number } = {}) {
  const [mode, set] = useState<"idle" | "hold" | "play" | "done">("idle")
  const active = mode === "hold" || mode === "play"
  const done = mode === "done"
  useEffect(() => {
    if (!active) return
    const id = setTimeout(() => set("done"), 1450 / speed)
    return () => clearTimeout(id)
  }, [active, speed])
  function release() {
    set((m) => (m === "hold" ? "idle" : m))
  }

  return (
    <div className="fg-pulselogin">
      <div className="scene">
        <div
          className="console"
          data-mode={mode}
          data-active={active}
          style={{ "--duration": 1450 / speed + "ms" } as React.CSSProperties}
        >
          <div className="tiny row">
            <Fingerprint />
            Pulse ID · Simulation
          </div>
          <button
            className="reader"
            aria-label="Hold to sign in"
            aria-disabled={done || mode === "play"}
            onPointerDown={(e) => {
              if (mode !== "idle" || e.button !== 0) return
              e.currentTarget.setPointerCapture(e.pointerId)
              set("hold")
            }}
            onPointerUp={release}
            onLostPointerCapture={release}
            onPointerCancel={release}
            onContextMenu={(e) => e.preventDefault()}
            onBlur={release}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault()
                if (!e.repeat && mode === "idle") set("hold")
              }
            }}
            onKeyUp={(e) => {
              if (e.key === " " || e.key === "Enter") release()
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            >
              <circle cx="100" cy="100" r="96" opacity=".2" />
              <circle
                className="meter"
                cx="100"
                cy="100"
                r="96"
                pathLength="1"
                transform="rotate(-90 100 100)"
              />
              <g className="print" transform="rotate(23)">
                {Array.from({ length: 10 }, (_, i) => (
                  <path
                    key={i}
                    d={`M${46 + i * 5.6} ${115 + i * 6 - i * i * 0.46} Q${46 + i * 5.6} 115 ${46 + i * 5.6} 88 a${54 - i * 5.6} ${54 - i * 5.6} 0 0 1 ${108 - i * 11.2} 0 q0 ${14 + i * 2.5} 10 ${29 + i * 4.3}`}
                    strokeDasharray={i % 3 === 0 ? "46 6 200" : "128 7 120"}
                  />
                ))}
              </g>
            </svg>
            <i />
            {done && <Check />}
          </button>
          <b role="status">
            {done ? "Signed in" : active ? "Reading pattern…" : "Hold to sign in"}
          </b>
          <button className="replay" onClick={() => set(mode === "idle" ? "play" : "idle")}>
            {done ? (
              <>
                <RotateCcw />
                Sign out
              </>
            ) : active ? (
              "Cancel"
            ) : (
              <>
                <Play />
                Play scan
              </>
            )}
          </button>
        </div>
      </div>
      <style>{`
.fg-pulselogin {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.15cqw,4.6cqh,28px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
  & button,& input,& textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;padding:0;background:none;min-width:0}
  & button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.48em;transition:background calc(.22s / var(--fg-rate,1)),transform calc(.22s / var(--fg-rate,1))}
  & button:hover{filter:brightness(1.1)}
  & button:active{transform:scale(.96)}
  & button:disabled{opacity:.55;cursor:default}
  & :focus-visible{outline:2px solid #669dff;outline-offset:2px}
  & svg.lucide{width:1.28em;height:1.28em;flex:none}
  & .row{display:flex;align-items:center;gap:.6em}
  & .spread{display:flex;align-items:center;justify-content:space-between;gap:.6em}
  & .tiny{font:600 .74em/1.25 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}

color:#76ffe4;background:radial-gradient(ellipse at 50% 41%,#114141,#061419 55%,#02070a);
& .scene{background:radial-gradient(#8fffe526 .05em,transparent .06em) center / 1em 1em}
& .console{display:grid;justify-items:center;gap:.7em}
& .reader{font-size:1em;position:relative;touch-action:none;user-select:none;overflow:hidden;width:13em;height:13em;border-radius:50%;box-shadow:0 0 3em #03ffd025,inset 0 0 3em #00f9ff26;background:#082624}
& .reader svg{width:100%;height:100%;filter:drop-shadow(0 0 .22em #18ffb9)}
& .reader .lucide{position:absolute;width:5em;height:5em}
& .meter{stroke-dasharray:1;stroke-dashoffset:1;stroke:#fff}
& [data-active=true] .meter{animation:fgPulseRead var(--duration) linear forwards}
& .reader i{position:absolute;width:100%;height:.2em;background:white;box-shadow:0 0 .5em .15em #26ffcf,0 0 2em .6em #2affef;top:-2em}
& [data-active=true] i{animation:fgPulseBeam var(--duration) ease-in-out}
& .print{transform-origin:center;transition:scale calc(.45s / var(--fg-rate,1)),opacity .3s}
& [data-mode=done] .print{scale:.1;opacity:0}
& [data-mode=done] .meter{stroke-dashoffset:0}
& b{font-size:1.35em;letter-spacing:-.04em;color:white}
& .replay{font-size:.85em;padding:.7em 1.2em;border:1px solid #4eddbc65;border-radius:2em;background:#082624}

}
@media(prefers-reduced-motion:reduce){.fg-pulselogin *{animation:none!important;transition:none!important}}
@keyframes fgPulseRead{to{stroke-dashoffset:0}}
@keyframes fgPulseBeam{50%{top:100%}100%{top:0}}`}</style>
    </div>
  )
}
