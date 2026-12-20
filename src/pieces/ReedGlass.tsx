import { useEffect, useRef, useState } from "react"

const prints = [
  "/images/1470252649378-9c29740c9fa8.webp",
  "/images/1470770841072-f978cf4d019e.webp",
  "/images/1507525428034-b723cf961d3e.webp",
]
const titles = ["Solstice", "Forest", "Azure"]
export default function ReedGlass({
  paused = false,
  speed = 1,
}: { paused?: boolean; speed?: number } = {}) {
  const [photo, select] = useState(0)
  const pointer = useRef<number | null>(null),
    center = useRef(0.56)
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!
    const pane = document.createElement("canvas"),
      art = pane.getContext("2d")!
    let frame = 0,
      last = 0,
      visible = false,
      ready = false
    const reduced = matchMedia("(prefers-reduced-motion:reduce)")
    const img = new Image()
    function paint(now: number) {
      frame = 0
      if (!visible || !ready || paused || document.hidden) return
      const still = reduced.matches
      if (!still) frame = requestAnimationFrame(paint)
      if (last && now - last < 32) return
      const dt = last ? Math.min(0.068, (now - last) / 1000) : 0
      last = now
      const target =
        pointer.current ?? (still ? 0.5 : 0.52 + 0.23 * Math.sin(now * 0.00076 * speed))
      center.current += (target - center.current) * (still ? 1 : 1 - Math.exp(-10 * dt))
      const w = canvas.width,
        h = canvas.height
      const pitch = Math.max(12, Math.round(w / 31))
      ctx.drawImage(pane, 0, 0)
      // Reconstruct a row of convex cylindrical lenses, leaving a clear aperture under the pointer.
      for (let x = 0; x < w; x += pitch) {
        const gap = Math.abs((x + pitch * 0.5) / w - center.current)
        const blend = Math.min(1, Math.max(0, (gap - 0.11) / 0.2))
        const power = blend * blend * (3 - 2 * blend)
        if (power < 0.002) continue
        const height = h * (1 + 0.047 * power)
        for (let j = 0; j < pitch; j += 2) {
          const s = (2 * (j + 1)) / pitch - 1
          const sx = Math.max(0, Math.min(w - 2, x + j - pitch * 0.43 * s * Math.abs(s) * power))
          ctx.drawImage(pane, sx, 0, 2, h, x + j, (h - height) * 0.5, 2, height)
        }
        const g = ctx.createLinearGradient(x, 0, x + pitch, 0)
        g.addColorStop(0, "#0b0c14a6")
        g.addColorStop(0.19, "#0e0b1638")
        g.addColorStop(0.7, "#ffffff06")
        g.addColorStop(0.91, "#fff4")
        g.addColorStop(1, "#fff9")
        ctx.globalAlpha = power
        ctx.fillStyle = g
        ctx.fillRect(x, 0, pitch, h)
        ctx.globalAlpha = 1
      }
    }
    function resize() {
      if (!visible || !img.naturalWidth) return
      const scale = Math.min(2, 1100 / Math.max(1, canvas.clientWidth, canvas.clientHeight))
      const w = (canvas.width = pane.width = Math.max(1, Math.round(canvas.clientWidth * scale)))
      const h = (canvas.height = pane.height = Math.max(1, Math.round(canvas.clientHeight * scale)))
      const zoom = Math.max(w / img.width, h / img.height)
      art.drawImage(
        img,
        (w - img.width * zoom) / 2,
        (h - img.height * zoom) / 2,
        img.width * zoom,
        img.height * zoom,
      )
      art.fillStyle = "#09172150"
      art.fillRect(0, 0, w, h)
      art.font = "italic " + Math.min(0.3 * w, 0.54 * h) + "px Georgia"
      art.textAlign = "center"
      art.textBaseline = "middle"
      art.fillStyle = "#fff9ed"
      art.fillText(titles[photo], w * 0.5, h * 0.485, w * 0.88)
      ready = true
      refresh()
    }
    function refresh() {
      cancelAnimationFrame(frame)
      last = 0
      paint(performance.now())
    }
    img.onload = resize
    img.src = prints[photo]
    const ro = new ResizeObserver(resize)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) resize()
      else cancelAnimationFrame(frame)
    })
    io.observe(canvas)
    ro.observe(canvas)
    canvas.addEventListener("reveal", refresh)
    document.addEventListener("visibilitychange", refresh)
    reduced.addEventListener("change", refresh)
    return () => {
      img.onload = null
      cancelAnimationFrame(frame)
      io.disconnect()
      ro.disconnect()
      canvas.removeEventListener("reveal", refresh)
      document.removeEventListener("visibilitychange", refresh)
      reduced.removeEventListener("change", refresh)
    }
  }, [photo, paused, speed])
  function point(pos: number | null) {
    pointer.current = pos
    if (matchMedia("(prefers-reduced-motion:reduce)").matches)
      ref.current?.dispatchEvent(new Event("reveal"))
  }
  const start = useRef(0),
    moved = useRef(false)

  return (
    <div className="fg-reedglass">
      <button
        type="button"
        aria-label={"Next fluted print, " + titles[photo]}
        onPointerDown={(e) => {
          start.current = e.clientX
          moved.current = false
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          if (e.buttons && Math.abs(e.clientX - start.current) > 6) moved.current = true
          point(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)))
        }}
        onPointerLeave={() => point(null)}
        onClick={(e) => {
          if (!e.detail || !moved.current) select((photo + 1) % 3)
        }}
      >
        <canvas ref={ref} aria-hidden="true" />
        <span>FRAGMA &nbsp; / &nbsp; OPTICAL PRINTS</span>
        <b>0{photo + 1} &nbsp; — &nbsp; 03</b>
      </button>
      <style>{`
.fg-reedglass{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:#181824;
& button,& canvas{position:absolute;inset:0;width:100%;height:100%}
& button{overflow:hidden;touch-action:pan-y;cursor:ew-resize}
& button:focus-visible{outline-offset:-4px}
& span,& b{position:absolute;bottom:9%;font:500 clamp(8px,2.65cqw,16px) monospace;text-shadow:0 1px 4px #0008;letter-spacing:.1em}
& span{left:7%}
& b{right:7%}

}

@media(prefers-reduced-motion:reduce){.fg-reedglass *,.fg-reedglass *::before,.fg-reedglass *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
