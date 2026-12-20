import { useState } from "react"
import { Observatory, type SkyFrame } from "../fx/Observatory"
import { Aperture, Scan } from "lucide-react"
function paint({ c, t, mix: m, x, y, random: r, glow }: SkyFrame) {
  for (let i = 0; i < 530; i++) {
    const a = r() * 920 - 460,
      b = r() * 660 - 330,
      k = r() ** 5
    c.fillStyle = "rgba(228,239,255," + (0.2 + k * (0.56 + 0.24 * Math.cos(i + t * 2))) + ")"
    c.fillRect(a + x * k * 6, b + y * k * 5, 0.6 + k * 1.6, 0.6 + k * 1.6)
    if (i % 51 === 0) {
      c.fillRect(a - 3, b, 7, 0.6)
      c.fillRect(a, b - 3, 0.6, 7)
      glow(a, b, 9, "#89bdff55")
    }
  }

  c.rotate(-0.22 + m * 0.39 + x * 0.25)
  c.globalCompositeOperation = "lighter"
  glow(0, 0, 218, "#d83b1260")
  c.save()
  c.scale(1, 0.17)
  glow(0, 0, 420, "#ff793ea0")
  c.restore()
  for (let j = 0; j < 2; j++) {
    if (j === 1) {
      c.globalCompositeOperation = "source-over"
      c.fillStyle = "#050208"
      c.beginPath()
      c.arc(0, 0, 78 + m * 9, 0, 7)
      c.fill()
      c.globalCompositeOperation = "lighter"
      c.shadowColor = "#ff5b12"
      c.shadowBlur = 14
      for (let i = 0; i < 5; i++) {
        c.beginPath()
        c.arc(0, 0, 78 + m * 9 + i * 0.82, 0, 7)
        c.strokeStyle = i === 0 ? "#fff7d6" : "#ff7a2040"
        c.lineWidth = 1.5
        c.stroke()
      }
      c.shadowBlur = 0
    }
    for (let i = 0; i < 180; i++) {
      const q = r() ** 2,
        R = 92 + q * 278,
        h = (0.13 + y * 0.075 + 0.07 * m) * R
      c.lineWidth = r() * 1.85 + 0.25
      c.strokeStyle = i % 5 === 0 ? "#ffeeab3d" : i % 2 === 1 ? "#ff461427" : "#ffac4826"
      c.beginPath()
      for (let n = 0; n <= 96; n++) {
        const a = (n * Math.PI) / 96,
          X = R * Math.cos(a),
          s = Math.sin(a)
        const warp = Math.exp(-((X / 95) ** 2)) * (82 + q * 31 + m * 14)
        const Y = j === 0 ? -h * s - warp * s : h * s - 9 - m * 8
        c.lineTo(X, Y + (r() - 0.5) * 1.25 + Math.sin(8 * a + q * 70 + t * 2) * 1.3)
      }
      c.stroke()
    }
    for (let i = 0; i < 1600; i++) {
      const q = r(),
        R = 95 + q * 260,
        a = (r() * Math.PI + t * (0.42 - 0.33 * q)) % Math.PI
      const X = R * Math.cos(a),
        Y = R * (0.13 + y * 0.075 + 0.07 * m) * Math.sin(a)
      c.fillStyle = i % 5 === 0 ? "#ffdf9d88" : "#ff651c50"
      c.fillRect(
        X,
        j === 0 ? -Y - 92 * Math.exp(-((X / 95) ** 2)) * Math.sin(a) : Y - 11 - m * 8,
        r() * 4,
        0.9,
      )
    }
  }
  glow(-92, 0, 64, "#ff9c557f")
}
export default function EventHorizon({
  paused,
  speed,
}: { paused?: boolean; speed?: number } = {}) {
  const [active, toggle] = useState(false)
  return (
    <div className="fg-eventhorizon">
      <div className="scene">
        <Observatory draw={paint} active={active} speed={speed} paused={paused} />
        <div className="hud">
          <div className="row tiny">
            <Aperture />
            Observatory　/　01
          </div>
          <div className="spread">
            <div>
              <small className="tiny">GRAVITY STUDY</small>
              <br />
              <strong>Event horizon</strong>
            </div>
            <button
              className="pill"
              aria-pressed={active}
              onClick={() => toggle(!active)}
              type="button"
            >
              <Scan />
              {active ? "Release" : "Lens shift"}
            </button>
          </div>
        </div>
      </div>
      <style>{`
.fg-eventhorizon {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.1cqw,4.6cqh,24px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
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

 & .scene{background:#05060e;color:white;overflow:hidden}
 & .hud{position:absolute;inset:1.45em;pointer-events:none;display:flex;flex-direction:column;justify-content:space-between}
 & .hud button{pointer-events:auto}
 & .pill{padding:.68em 1.02em;border:1px solid #ffffff4d;background:#ffffff12;border-radius:2em;backdrop-filter:blur(12px);font-size:.88em}
 & .hud strong{font-size:1.6em;font-weight:550;letter-spacing:-.055em}
 & .tiny{color:#ffd4ae}& strong{font-family:Georgia,serif;font-style:italic}
}
@media(prefers-reduced-motion:reduce){.fg-eventhorizon *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
