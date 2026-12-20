import { useState, useRef, useEffect, type CSSProperties } from "react"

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
export const voiceModes = [
  "Listening",
  "Thinking",
  "Speaking",
  "Recording",
  "Connecting",
  "Transcribing",
  "Filtering",
  "Sending",
] as const
type VoiceMode = (typeof voiceModes)[number]
const colors = [
  "#ff9138",
  "#bd6dff",
  "#4acfff",
  "#ff164d",
  "#ff59ac",
  "#ffb428",
  "#af8aff",
  "#39c8ff",
]

function paint(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  index: number,
  gain: number,
) {
  const tone = colors[index],
    tau = Math.PI * 2,
    { cos, sin, pow } = Math
  const scale = Math.min(w / 210, h / 122)
  ctx.translate(w / 2, h / 2)
  ctx.scale(scale, scale)
  ctx.lineCap = "round"
  ctx.globalCompositeOperation = "lighter"
  const mix = (a: string, b: string) => {
    const g = ctx.createLinearGradient(-75, 0, 75, 0)
    g.addColorStop(0, a)
    g.addColorStop(0.52, tone)
    g.addColorStop(1, b)
    return g
  }
  function light(x: number, y: number, r: number, alpha: number, color = tone) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, color)
    g.addColorStop(0.32, color + "66")
    g.addColorStop(1, color + "00")
    ctx.globalAlpha = alpha
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  function bar(
    x: number,
    y: number,
    a: number,
    b: number,
    thickness: number,
    color: string,
    alpha = 1,
  ) {
    ctx.beginPath()
    ctx.strokeStyle = color
    ctx.lineWidth = thickness
    ctx.globalAlpha = alpha
    ctx.moveTo(x, y)
    ctx.lineTo(a, b)
    ctx.stroke()
  }
  function orb(x: number, y: number, r: number, color: string, alpha = 1) {
    ctx.globalAlpha = alpha
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, tau)
    ctx.fill()
  }
  function weave(
    lines: number,
    steps: number,
    fn: (u: number, z: number) => [number, number],
    gradient: CanvasGradient,
  ) {
    ctx.strokeStyle = gradient
    for (let k = 0; k <= lines; k++) {
      const z = k / lines
      ctx.beginPath()
      for (let j = 0; j <= steps; j++) {
        const [x, y] = fn(j / steps, z)
        if (j === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.lineWidth = k === 0 || k === lines ? 1.35 : 0.76
      ctx.globalAlpha = k === 0 || k === lines ? 0.95 : 0.28
      ctx.stroke()
    }
  }
  light(0, 0, 76, 0.17)
  if (index === 0) {
    for (let i = -21; i <= 21; i++) {
      const x = i * 4.3,
        u = i / 21
      const a = (0.65 + 0.35 * cos(t * 4 + i * 0.24)) * (0.73 + 0.27 * cos(t * 2.6 - i * 0.4))
      const v = 0.7 + pow(cos(u * 1.52), 2.3) * gain * (12 + 39 * a)
      bar(x, -v, x, v, 3.2, tone, 0.92)
      bar(x, -v * 0.72, x, v * 0.72, 1.6, "#ffe7b1", 0.88)
      light(x, 0, v * 0.8, 0.12)
    }
  } else if (index === 1) {
    weave(
      32,
      104,
      (u, z) => {
        const a = u * tau + z * 0.59 + t * 0.73
        const r =
          39 + gain * (7 * sin(3 * a - t * 2 + z * 1.8) + 4 * cos(5 * a + t * 1.4)) + 9 * (z - 0.5)
        return [r * 1.37 * cos(a), r * 0.92 * sin(a) + 11 * sin(2 * a + t + z * 2.6)]
      },
      mix("#483aff", "#ff65cf"),
    )
    light(40 * cos(t), 34 * sin(t), 30, 0.44, "#ff9ffc")
  } else if (index === 2) {
    weave(
      22,
      90,
      (u, z) => {
        const env = sin(u * Math.PI)
        return [
          (u - 0.5) * 189,
          env * gain * (27 * sin(u * 13 - t * 3 + z * 3.6) + 13 * cos(6 * u + t + z * 2)),
        ]
      },
      mix("#1768ff", "#9c5dff"),
    )
    light(30 * cos(t), 9 * sin(t * 3), 36, 0.29)
  } else if (index === 3) {
    for (let i = 0; i < 88; i++) {
      const a = (i * tau) / 88,
        r = 34 + gain * (4 + 4 * sin(a * 6 + t * 4) + 3 * sin(3 * a - t * 5))
      bar(cos(a) * 32, sin(a) * 32, cos(a) * r, sin(a) * r, 1.2, tone, 0.75)
    }
    for (const sign of [-1, 1])
      for (let i = 0; i < 12; i++) {
        const v = (12 - i) * (0.4 + 0.45 * cos(i * 0.53 - t * 4))
        bar(sign * (48 + i * 3.8), -v, sign * (48 + i * 3.8), v + 0.4, 2, tone, 0.75)
      }
    light(0, 0, 47, 0.7 + 0.15 * cos(t * 4))
    const g = ctx.createRadialGradient(-6, -13, 0, 0, 0, 26)
    g.addColorStop(0, "#ffc2e4")
    g.addColorStop(0.46, "#ff144f")
    g.addColorStop(0.93, "#a1002e")
    g.addColorStop(1, "#ff9da8")
    ctx.globalCompositeOperation = "source-over"
    ctx.globalAlpha = 1
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(0, 0, 26, 0, tau)
    ctx.fill()
  } else if (index === 4) {
    const loop = (a: number, z: number): [number, number] => [
      (64 + 13 * z) * sin(a),
      sin(2 * a) * gain * (26 + 10 * z) + 11 * cos(t + z * 3 + a) * sin(a),
    ]
    weave(26, 118, (u, z) => loop(u * tau, z), mix("#ff2465", "#9d39ff"))
    for (const d of [0, Math.PI]) {
      const [x, y] = loop(t * 1.6 + d, 0.52)
      light(x, y, 22, 0.95)
      orb(x, y, 2.1, "#ffcefc")
    }
  } else if (index === 5) {
    for (let x = -7; x <= 7; x++)
      for (let y = -8; y <= 8; y++) {
        const f = (0.76 + 0.22 * sin(t * 4 + x * 0.67)) * gain * (1 - Math.abs(x) / 8)
        if (Math.abs(y) < f * 10 + 0.1)
          orb(-53 + x * 5, y * 5, 1.95, "#ffd859", 1 - Math.abs(y) * 0.085)
      }
    bar(-5, -39, -5, 39, 1.7, "#ffde76")
    light(-5, 34 * sin(t * 2.7), 25, 0.8)
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 2; j++) {
        const y = i * 12 - 30,
          x = j * 40 + 9
        bar(
          x,
          y,
          x + 18 + 12 * sin(37 * i + 55 * j),
          y,
          6,
          tone,
          0.56 + 0.39 * cos(1.3 * i + j - 4 * t),
        )
      }
  } else if (index === 6) {
    for (let j = 0; j < 144; j++) {
      const f = (j * 0.618 + t * 0.61) % 1
      orb(
        -94 + f * 82,
        (39 - 21 * f) * sin(17 * j + t),
        0.35 + (j % 4) * 0.22,
        tone,
        0.3 + 0.42 * f,
      )
    }
    for (let k = 0; k < 8; k++) {
      ctx.globalAlpha = 0.56
      ctx.lineWidth = 0.8
      ctx.strokeStyle = tone
      ctx.beginPath()
      ctx.ellipse(-28 + k * 4, 0, 4 + k * 0.67, 10 + 4.5 * k, 0, 0, tau)
      ctx.stroke()
    }
    weave(
      9,
      55,
      (u, z) => [u * 91 + 1, sin(u * 12 - t * 4 + z * 0.36) * sin(Math.PI * u) * gain * 33],
      mix("#6844ff", "#ffcbff"),
    )
  } else {
    const y = 6 * sin(t * 2.7)
    for (let i = 0; i < 5; i++) {
      const x = -85 + ((i * 0.39 + t * 0.95) % 1) * 49
      bar(x - 14, 11 * i - 20 + y, x + 12, 11 * i - 20 + y, 1.3, tone, 0.57)
      light(x + 12, 11 * i - 20 + y, 7, 0.7)
    }
    ctx.globalCompositeOperation = "source-over"
    ctx.globalAlpha = 1
    ctx.translate(12, y)
    ctx.rotate(0.09 * sin(t * 2))
    function fold(p: number[], color: string) {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(p[0], p[1])
      ctx.lineTo(p[2], p[3])
      ctx.lineTo(p[4], p[5])
      ctx.fill()
    }
    fold([-53, -9, 52, -43, -12, 10], "#aefaff")
    fold([-12, 10, 52, -43, -10, 40], "#4488ff")
    fold([-10, 40, -3, 14, 14, 21], "#576af8")
    fold([-4, 15, 52, -43, 25, 40], "#6dd7ff")
    light(38, -28, 50, 0.56, "#cefcff")
  }
}
type SignalProps = { paused?: boolean; speed?: number; amplitude?: number }
export function VoiceGlyph({
  mode,
  paused = false,
  speed,
  amplitude = 1,
}: SignalProps & { mode: VoiceMode }) {
  const ref = useFrames(
    (ctx, w, h, t) =>
      paint(ctx, w, h, t, voiceModes.indexOf(mode), Math.min(1.2, Math.max(0, amplitude))),
    paused,
    speed ?? 1,
  )
  return (
    <canvas
      aria-hidden="true"
      ref={ref}
      style={{ display: "block", width: "100%", height: "100%", pointerEvents: "none" }}
    />
  )
}
export default function VoiceAtlas({
  paused = false,
  speed = 1,
  amplitude = 1,
  onSelect,
}: SignalProps & { onSelect?: (mode: VoiceMode | null) => void } = {}) {
  const [focus, select] = useState<VoiceMode | null>(null)
  return (
    <div className="fg-voiceatlas">
      <section data-focus={!!focus}>
        {voiceModes.map((mode, i) =>
          focus && mode !== focus ? null : (
            <button
              type="button"
              key={mode}
              aria-pressed={mode === focus}
              style={{ "--signal": colors[i] } as CSSProperties}
              onClick={() => {
                const next = focus ? null : mode
                select(next)
                onSelect?.(next)
              }}
            >
              <VoiceGlyph mode={mode} paused={paused} speed={speed} amplitude={amplitude} />
              <span>{mode}</span>
            </button>
          ),
        )}
      </section>
      <style>{`
.fg-voiceatlas{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:radial-gradient(ellipse at 50% 110%,#1e1c2d,#08090c 75%);
& section{width:min(92cqw,1150px);height:min(79cqh,740px);display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr);gap:min(2cqw,1.8cqh)}
& button{position:relative;min-height:0;min-width:0;border-radius:clamp(10px,3.2cqmin,28px);overflow:hidden;flex-direction:column;
background:linear-gradient(158deg,#ffffff14,transparent 41%),radial-gradient(ellipse at 50% 118%,color-mix(in srgb,var(--signal) 16%,transparent),transparent 55%),linear-gradient(#121219,#0b0b12);box-shadow:inset 0 1px 1px #ffffff57,inset -1px -1px 1px #ffffff26,0 5px 15px #0006;
transition:scale calc(.33s / var(--fg-rate,1)),box-shadow .3s}
& button:hover,& button[aria-pressed=true]{box-shadow:inset 0 1px 1px #ffffff57,inset 0 -1px 2px var(--signal),0 6px 19px #0008}
& button:active{scale:.95}
& button:after{content:"";position:absolute;height:1px;width:35%;bottom:0;background:linear-gradient(90deg,transparent,var(--signal),transparent);box-shadow:0 0 8px var(--signal)}
& canvas{flex:1;min-height:0}
& span{font-size:clamp(9px,3.8cqmin,17px);display:block;padding-bottom:min(3.2cqh,15px);letter-spacing:-.02em}
@container (aspect-ratio < 1.18){& section{grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(4,1fr);height:86cqh}
& span{padding-bottom:1.2cqh}}
& section[data-focus=true]{grid-template-columns:1fr;grid-template-rows:1fr;width:min(85cqw,920px)}
& [data-focus=true] span{font-size:clamp(15px,5cqmin,28px);padding-bottom:6cqh}

}

@media(prefers-reduced-motion:reduce){.fg-voiceatlas *,.fg-voiceatlas *::before,.fg-voiceatlas *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
