import { useEffect, useRef, useState } from "react"
import { Play, Pause, SkipForward, SkipBack, Volume2, AudioLines } from "lucide-react"
import { Optic } from "../fx/Optic"
function sand(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const img = ctx.createImageData(w, h)
  const data = img.data
  let seed = 321
  const stones = [
    [0.78, 0.59, 0.22, 0.208],
    [0.04, 0.3, 0.129, 0.103],
    [0.21, 0.08, 0.049, 0.047],
  ]
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w,
        v = y / h
      seed = (1664525 * seed + 1013904223) >>> 0
      const grit = seed / 4294967296 - 0.5
      let light = 1,
        rock = 0,
        distance = 20
      for (const [cx, cy, a, b] of stones) {
        const px = (u - cx) / a,
          py = (v - cy) / b
        const q = px + 0.16 * py
        const radius = Math.sqrt(q * q + py * py)
        const edge = radius - 1
        const d = edge * b
        distance = Math.min(distance, d)
        light *=
          1 -
          0.91 * Math.exp(-Math.max(0, d) * 24) * (0.6 + 0.4 * Math.min(1, q * 0.78 + py * 0.38))
        if (edge <= 0) {
          const z = Math.sqrt(1 - radius * radius)
          const diffuse = Math.max(0, z * 0.47 - q * 0.71 - py * 0.55)
          const gloss = Math.exp(-15 * ((q + 0.65) ** 2 + (py + 0.35) ** 2))
          rock = 14 + 55 * diffuse + 63 * gloss + grit * (14 + 30 * diffuse)
        }
      }
      const blend = Math.exp(-Math.max(0, distance) * 4)
      const phase = (v + 0.07 * Math.sin(4 * u + v) + 0.21 * u) * 169
      const ring = distance * 190
      const angle = 0.5 + 0.5 * Math.tanh((distance - 0.155 + 0.025 * Math.sin(u * 16)) * 24)
      const ridges = Math.sin(ring) * (1 - angle) + Math.sin(phase) * angle
      const beam = 0.75 + 0.25 * Math.sin(u * 6.7 - 1 + v)
      let l = (176 + 52 * ridges + grit * 48 - 38 * blend) * light * beam
      if (rock) l = rock
      const i = (x + w * y) * 4
      data[i] = l * 1.09
      data[i + 1] = l * 1.01
      data[i + 2] = l * 0.9
      data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
}
export default function RakedSound({
  paused = false,
  bend,
}: { paused?: boolean; bend?: number } = {}) {
  const view = useRef<HTMLCanvasElement>(null)
  const [playing, play] = useState(false),
    [track, pick] = useState(0),
    [volume, adjust] = useState(42)
  const audio = useRef<AudioContext | null>(null)
  const output = useRef<GainNode | null>(null)
  const names = ["Raked lines", "Quiet rain", "Tidal pool"]
  const live = playing && !paused
  useEffect(() => {
    const el = view.current!
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        sand(el.getContext("2d")!, el.width, el.height)
        io.disconnect()
      }
    })
    io.observe(el)
    return () => {
      io.disconnect()
      void audio.current?.close()
    }
  }, [])
  useEffect(() => {
    const ctx = audio.current
    if (!ctx || !live) return
    const bus = ctx.createGain()
    output.current = bus
    bus.gain.value = 0
    bus.connect(ctx.destination)
    const notes = [
      [0, 7, 14, 19, 15, 10, 14, 7],
      [3, 10, 15, 22, 17, 19, 10, 5],
      [-2, 5, 10, 17, 12, 14, 5, 12],
    ][track]
    let step = 0,
      at = ctx.currentTime + 0.02
    function pump() {
      if (!ctx) return
      at = Math.max(at, ctx.currentTime)
      while (at < ctx.currentTime + 0.35) {
        const hz = 174.61 * 2 ** (notes[step % 8] / 12)
        for (const interval of [1, 1.005, 2.003]) {
          const voice = ctx.createOscillator(),
            amp = ctx.createGain()
          voice.frequency.value = hz * interval
          voice.connect(amp).connect(bus)
          const gain = interval > 2 ? 0.012 : 0.054
          amp.gain.setValueAtTime(0, at)
          amp.gain.linearRampToValueAtTime(gain, at + 0.09)
          amp.gain.exponentialRampToValueAtTime(0.0001, at + 4)
          voice.start(at)
          voice.stop(at + 4.1)
        }
        step++
        at += [0.88, 0.63, 1.08][track]
      }
    }
    pump()
    const timer = setInterval(pump, 165)
    return () => {
      clearInterval(timer)
      bus.gain.setTargetAtTime(0, ctx.currentTime, 0.025)
      output.current = null
      window.setTimeout(() => bus.disconnect(), 190)
    }
  }, [live, track])
  useEffect(() => {
    const ctx = audio.current
    if (ctx) output.current?.gain.setTargetAtTime(volume / 100, ctx.currentTime, 0.02)
  }, [volume, track, live])
  function toggle() {
    if (!playing) {
      audio.current ??= new AudioContext()
      void audio.current.resume()
    }
    play(!playing)
  }
  return (
    <div className="fg-rakedsound">
      <canvas ref={view} width={900} height={600} aria-hidden="true" />
      <section data-live={live}>
        <Optic power={bend} tint="#17171d65" blur={2} />
        <div className="deck">
          <b>
            <AudioLines size={15} /> {live ? "Playing" : "Ambient"}
          </b>
          <strong aria-live="polite">{names[track]}</strong>
          <nav aria-label="Sound garden">
            <button
              type="button"
              aria-label="Previous soundscape"
              onClick={() => pick((track + 2) % 3)}
            >
              <SkipBack size={16} fill="currentColor" />
            </button>
            <button
              type="button"
              aria-label={playing ? "Pause soundscape" : "Play soundscape"}
              onClick={toggle}
            >
              {playing ? (
                <Pause size={20} fill="currentColor" />
              ) : (
                <Play size={20} fill="currentColor" />
              )}
            </button>
            <button
              type="button"
              aria-label="Next soundscape"
              onClick={() => pick((track + 1) % 3)}
            >
              <SkipForward size={16} fill="currentColor" />
            </button>
          </nav>
          <label>
            <Volume2 size={16} />
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              aria-label="Garden volume"
              onChange={(e) => adjust(Number(e.target.value))}
            />
          </label>
        </div>
        <aside aria-hidden="true">
          {[0, 1, 2].map((n) => (
            <i key={n} style={{ animationDelay: -n * 1.4 + "s" }} />
          ))}
          <span>0{track + 1} / 03</span>
        </aside>
      </section>
      <style>{`
.fg-rakedsound{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:#57534d;
& canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
& section{display:flex;isolation:isolate;position:relative;width:min(78cqw,122cqh,674px);height:min(47cqw,78cqh,403px);border-radius:min(6cqw,31px);box-shadow:0 20px 60px #2315095e;overflow:hidden}
& .deck{flex:0 0 59%;display:flex;align-items:center;flex-direction:column;justify-content:space-evenly;background:linear-gradient(90deg,#0e0b09e8,#1815129a 60%,transparent);text-shadow:0 1px 3px #0008}
& b,& label,& nav{display:flex;align-items:center;gap:6px}
& b,& aside{font:500 clamp(9px,2.65cqw,15px) monospace;text-transform:uppercase;letter-spacing:.11em;color:#ffddad}
& strong{font:italic clamp(22px,6.6cqw,49px) Georgia;letter-spacing:-.05em}
& button{width:clamp(30px,9cqw,54px);height:clamp(36px,10cqw,60px);border-radius:100%}
& button:nth-child(2){width:clamp(38px,11cqw,64px);height:auto;aspect-ratio:1;background:#fffcf5;color:#191814}
& label{width:70%;margin-bottom:4%}
& input{accent-color:#ffe3b5;cursor:pointer;width:100%;min-width:0}
& aside{position:relative;display:grid;place-items:center;flex:1}
& aside span{position:absolute;bottom:10%;text-shadow:1px 1px 4px #191814;color:white}
& aside i{position:absolute;width:75%;aspect-ratio:1;border:1px solid #fff8;border-radius:50%;opacity:0}
& [data-live=true] aside i{animation:rakePulse calc(4.2s / var(--fg-rate,1)) ease-out infinite}

}
@keyframes rakePulse{0%{scale:.1;opacity:0}28%{opacity:.95}100%{scale:1.95;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-rakedsound *,.fg-rakedsound *::before,.fg-rakedsound *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
