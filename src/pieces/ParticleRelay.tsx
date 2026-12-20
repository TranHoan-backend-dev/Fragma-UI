import { useState, useRef, useEffect } from "react"
import { Play, Pause } from "lucide-react"

function useFrames(
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void,
  paused: boolean,
  speed: number,
) {
  const ref = useRef<HTMLCanvasElement>(null)
  const latest = useRef(draw)
  const time = useRef(0)
  const wake = useRef(() => {})
  useEffect(() => {
    latest.current = draw
    wake.current()
  }, [draw])
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!
    const reduce = matchMedia("(prefers-reduced-motion:reduce)")
    let frame = 0,
      last = 0,
      visible = false
    function tick(now: number) {
      if (!visible || document.hidden || paused) return
      if (!reduce.matches) frame = requestAnimationFrame(tick)
      if (last && now - last < 31) return
      if (last && !reduce.matches) time.current += Math.min(0.07, (now - last) / 1000) * speed
      last = now
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      latest.current(ctx, canvas.width, canvas.height, time.current)
      ctx.restore()
    }
    function refresh() {
      cancelAnimationFrame(frame)
      last = 0
      tick(performance.now())
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      refresh()
    })
    const resize = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      const scale = Math.min(2, 1280 / Math.max(width, height, 1))
      canvas.width = Math.max(1, Math.round(width * scale))
      canvas.height = Math.max(1, Math.round(height * scale))
      refresh()
    })
    wake.current = refresh
    observer.observe(canvas)
    resize.observe(canvas)
    reduce.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      reduce.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [paused, speed])
  return ref
}
export default function ParticleRelay({
  paused = false,
  speed = 1,
}: { paused?: boolean; speed?: number } = {}) {
  const [stage, select] = useState(0),
    [auto, cycle] = useState(false)
  useEffect(() => {
    if (!auto || paused) return
    const timer = setTimeout(() => {
      if (stage === 3) cycle(false)
      else select(stage + 1)
    }, 2350 / speed)
    return () => clearTimeout(timer)
  }, [auto, stage, speed, paused])
  const points = useRef(new Float32Array(840 * 2))
  const state = useRef({ t: -1 })
  const labels = ["Gather", "Scan", "Reason", "Ready"]
  const ref = useFrames(
    (ctx, w, h, t) => {
      const { cos, sin, PI, sqrt } = Math
      const m = state.current

      const dt = m.t < 0 ? 0 : t - m.t
      const smooth =
        m.t < 0 || (dt === 0 && matchMedia("(prefers-reduced-motion:reduce)").matches)
          ? 1
          : 1 - Math.exp(-Math.min(dt, 0.08) * 6)
      m.t = t
      const s = Math.min(w / 340, h / 186)
      ctx.translate(w / 2, h / 2)
      ctx.scale(s, s)
      ctx.globalCompositeOperation = "lighter"
      const rgb = ["151,183,255", "116,230,231", "223,162,255", "165,255,182"][stage]
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 110)
      glow.addColorStop(0, "rgba(" + rgb + ",.13)")
      glow.addColorStop(1, "rgba(" + rgb + ",0)")
      ctx.fillStyle = glow
      ctx.fillRect(-110, -110, 220, 220)
      ctx.fillStyle = "rgb(" + rgb + ")"
      for (let i = 0; i < 840; i++) {
        const u = i / 840,
          a = i * 2.399963 + t * 0.6
        let x = 0,
          y = 0,
          z = 0
        if (stage === 0) {
          const v = 2 * u - 1,
            r = sqrt(1 - v * v) * (64 + 6 * sin(t * 2 + 9 * v))
          const angle = a + sin(3 * v + t)
          x = r * cos(angle)
          y = v * 65
          z = sin(angle) * 0.95
        } else if (stage === 1) {
          x = ((i % 42) - 20.5) * 4.9
          const wave = cos(x * 0.04 + t * 2.6)
          y = (Math.floor(i / 42) - 9.5) * (2 + 3 * (wave + 1))
          z = 1 - 1.8 * Math.abs(x / 101 - sin(t * 2))
        } else if (stage === 2) {
          const b = u * PI * 2 + t * 0.4
          const r = 55 + 19 * cos(3 * b + t * 1.5)
          x = r * cos(2 * b) + sin(a) * 5
          y = r * sin(2 * b) * 0.87 + cos(a) * 5
          z = sin(3 * b + t * 1.5)
        } else {
          if (i < 500) {
            const v = i / 500
            x = v < 0.4 ? -38 + v * 70 : -10 + (v - 0.4) * 83
            y = v < 0.4 ? 0 + v * 67 : 26.8 - (v - 0.4) * 98
            x += sin(a) * 5
            y += cos(a) * 5
            z = 0.65
          } else {
            x = (64 + sin(a) * 2) * sin(u * 31.416 + t * 0.28)
            y = (64 + sin(a) * 2) * cos(u * 31.416 + t * 0.28)
            z = cos(u * 25 + t)
          }
        }
        const k = i * 2
        const p = points.current
        p[k] += (x - p[k]) * smooth
        p[k + 1] += (y - p[k + 1]) * smooth
        const radius = 1.41 + 0.65 * z + 0.38 * cos(i + t * 2)
        ctx.globalAlpha = Math.max(0.12, 0.6 + 0.36 * z)
        ctx.fillRect(p[k], p[k + 1], radius, radius)
        if (i % 7 === 0) {
          ctx.globalAlpha = 0.09
          ctx.fillRect(p[k] - 1.5, p[k + 1] - 1.5, 5, 5)
        }
      }
    },
    paused,
    speed,
  )
  return (
    <div className="fg-particlerelay">
      <canvas ref={ref} aria-hidden="true" />
      <nav aria-label="Particle stages">
        {labels.map((name, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={stage === i}
            onClick={() => {
              cycle(false)
              select(i)
            }}
          >
            {name}
          </button>
        ))}
        <button
          type="button"
          aria-label={auto ? "Pause sequence" : "Run sequence"}
          onClick={() => {
            if (!auto) select(0)
            cycle(!auto)
          }}
        >
          {auto ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </nav>
      <style>{`
.fg-particlerelay{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:radial-gradient(ellipse at center,#121522,#050609 73%);
& canvas{width:100%;height:75%;position:absolute;top:0;pointer-events:none}
& nav{display:flex;position:absolute;bottom:8%;background:#12121b;border-radius:50px;box-shadow:inset 0 1px 1px #fff2;gap:2px;padding:4px}
& button{height:clamp(30px,11cqh,48px);border-radius:40px;padding:0 clamp(6px,2.55cqw,21px);font-size:clamp(10px,3cqw,16px);color:#bbbcc5;transition:color .24s,background calc(.35s / var(--fg-rate,1))}
& button[aria-pressed=true]{background:#eef3ff;color:#101117}
& button:last-child{border-left:1px solid #fff2}

}

@media(prefers-reduced-motion:reduce){.fg-particlerelay *,.fg-particlerelay *::before,.fg-particlerelay *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
