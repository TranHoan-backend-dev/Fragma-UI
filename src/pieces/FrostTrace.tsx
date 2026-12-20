import { useState, useEffect, useRef } from "react"
import { Snowflake, Sun, Cloud } from "lucide-react"

const temps = [-5, -5, -6, -7, -8, -8, -7, -5, -3, 0, 3, 5, 7, 9, 10, 9, 7, 5, 3, 2, 0, -1, -3, -4]
export default function FrostTrace() {
  const [hour, set] = useState(7),
    [imperial, toggle] = useState(false)
  const ref = useRef<HTMLCanvasElement>(null)
  const temp = temps[hour],
    ice = Math.min(1, Math.max(0, (3 - temp) / 10))
  const x = (hour / 23) * 300,
    y = 38 - temp * 2.7
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext("2d")!
    let seed = 459
    function rand() {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    function branch(x: number, y: number, angle: number, len: number, depth: number) {
      const dx = Math.cos(angle) * len,
        dy = Math.sin(angle) * len
      ctx.lineWidth = 0.5 + depth * 0.42
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + dx, y + dy)
      ctx.stroke()
      if (depth > 0)
        for (let n = 1; n < 5; n++) {
          const f = n * 0.19
          for (const sign of [-1, 1])
            if (rand() > 0.21)
              branch(
                x + dx * f,
                y + dy * f,
                angle + sign * (0.64 + 0.18 * rand()),
                len * (1 - f) * 0.59,
                depth - 1,
              )
        }
    }
    ctx.clearRect(0, 0, el.width, el.height)
    for (let i = 0; i < 77; i++) {
      const side = i % 3
      ctx.strokeStyle = "rgba(210,241,255," + (0.17 + 0.54 * rand()) + ")"
      branch(
        side === 0 ? rand() * 640 : side === 1 ? 0 : 640,
        side === 0 ? 0 : rand() * 685,
        [1.57, 0, 3.14][side] + rand() - 0.5,
        32 + rand() * 107,
        2,
      )
    }
    ctx.fillStyle = "#effdffb0"
    for (let i = 0; i < 1500; i++) {
      const x = rand() * 640,
        y = rand() * 685
      if (Math.min(x, y, 640 - x) < 150 * rand()) ctx.fillRect(x, y, rand() * 3, rand() * 3)
    }
  }, [])
  return (
    <div className="fg-frosttrace">
      <div
        className="horizon"
        style={{ filter: "brightness(" + (0.58 + 0.29 * (1 - ice)) + ")" }}
      />
      <section>
        <canvas
          ref={ref}
          width={640}
          height={700}
          style={{ opacity: ice, scale: 1 + (1 - ice) * 0.38 }}
          aria-hidden="true"
        />
        <header>
          Finse <span>NO &nbsp; 60°N</span>
        </header>
        <button
          type="button"
          aria-label="Change temperature unit"
          onClick={() => toggle(!imperial)}
        >
          {imperial ? Math.round(temp * 1.8 + 32) : temp}°<small>{imperial ? "F" : "C"}</small>
          {temp < 0 ? <Snowflake /> : temp < 5 ? <Cloud /> : <Sun />}
        </button>
        <div>
          {temp < 0 ? "Frost forming" : temp < 5 ? "Thawing" : "Clear sky"}
          <b>{String(hour).padStart(2, "0")}:00</b>
        </div>
        <label>
          <svg viewBox="0 0 300 76" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 38H300" fill="none" stroke="#ffffff65" strokeDasharray="4 5" />
            <polyline
              points={temps.map((v, i) => (i / 23) * 300 + "," + (38 - v * 2.7)).join(" ")}
              fill="none"
              stroke="#edffff"
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            <path d={"M" + x + " 0V76"} stroke="#ffffffa9" />
            <circle cx={x} cy={y} r={6} fill="#fff" />
          </svg>
          <input
            type="range"
            aria-label="Forecast hour"
            aria-valuetext={hour + ":00"}
            min={0}
            max={23}
            value={hour}
            onChange={(e) => set(Number(e.target.value))}
          />
        </label>
      </section>
      <style>{`
.fg-frosttrace{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:#253445;
& .horizon{position:absolute;inset:0;background:linear-gradient(#15266560,#3391b228),url("/images/1464822759023-fed622ff2c3b.webp") center/cover;transition:filter .55s}
& section{position:relative;isolation:isolate;overflow:hidden;width:min(68cqw,88cqh,430px);height:min(83cqh,80cqw,474px);display:flex;flex-direction:column;justify-content:space-between;border-radius:min(6cqmin,32px);padding:min(6cqmin,38px);background:linear-gradient(#8ebcfa37,#14294b51 36%,#010917d9 100%);backdrop-filter:blur(4px);box-shadow:inset 1px 1px 1px #fff9,inset -1px -1px 1px #fff4,0 13px 44px #08121d80;text-shadow:0 1px 7px #0009}
& canvas{z-index:-1;position:absolute;inset:0;width:100%;height:100%;transition:opacity calc(.8s / var(--fg-rate,1)),scale calc(1s / var(--fg-rate,1))}
& header,& section>div{display:flex;align-items:center;justify-content:space-between;font-size:clamp(11px,4.9cqmin,21px);font-weight:570}
& span,& b{font:normal clamp(9px,4cqmin,16px) monospace}
& button{justify-content:flex-start;font-size:min(22cqmin,116px);font-weight:550;letter-spacing:-.075em;line-height:1;text-shadow:inherit}
& small{font-size:.38em;align-self:flex-start;padding-top:.3em}
& button svg{margin-left:auto;width:min(12cqmin,60px);height:auto;stroke-width:1.25}
& label{position:relative;display:block;flex:none;height:27%}
& label svg,& input{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
& circle{filter:drop-shadow(0 0 4px white)}
& input{margin:0;opacity:0;cursor:ew-resize}
& label:focus-within{outline:1px dashed white;outline-offset:4px}

}

@media(prefers-reduced-motion:reduce){.fg-frosttrace *,.fg-frosttrace *::before,.fg-frosttrace *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
