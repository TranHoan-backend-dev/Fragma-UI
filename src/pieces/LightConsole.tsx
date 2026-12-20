import { useState, useRef, useEffect, type CSSProperties } from "react"
import {
  Layers,
  Power,
  Sunrise,
  BookOpen,
  Moon,
  Lightbulb,
  LampCeiling,
  LampWallDown,
  Fan,
  LampDesk,
  Sun,
  SunDim,
  Bookmark,
  RotateCcw,
} from "lucide-react"

type Look = { levels: number[]; k: number }
const rooms = ["Studio", "Loft", "Library"]
const fixtures = ["Amber lamp", "Pendant", "Wall wash", "Cool lamp", "Desk light"]
const colors = [24, 43, 256, 214, 276]
const looks: Look[] = [
  { levels: [48, 72, 34, 84, 25], k: 3400 },
  { levels: [82, 43, 28, 47, 76], k: 5100 },
  { levels: [13, 8, 16, 6, 38], k: 2450 },
]
export default function LightConsole({
  onChange,
  onSave,
  speed = 1,
  paused = false,
}: {
  speed?: number
  paused?: boolean
  onChange?: (look: Look) => void
  onSave?: (room: string, look: Look) => void
} = {}) {
  const [room, setRoom] = useState(0)
  const [scenes, change] = useState([looks[0], looks[1], looks[2]])
  const [saved, store] = useState<Record<number, Look>>({})
  const [enabled, power] = useState(true)
  const [preset, select] = useState(0)
  const scene = scenes[room]
  const memory = saved[room]
  // Each channel trails a scene change slightly, including its visible readout.
  const [display, render] = useState(scene)
  const current = useRef(scene)
  const direct = useRef(false)
  useEffect(() => {
    const from = current.current
    const to = enabled ? scene : { ...scene, levels: [0, 0, 0, 0, 0] }
    const duration =
      paused || matchMedia("(prefers-reduced-motion:reduce)").matches
        ? 0
        : (direct.current ? 64 : 820) / speed
    direct.current = false
    const start = performance.now()
    let frame = 0
    function update(now: number) {
      const progress = duration ? Math.max(0, Math.min(1, (now - start) / duration)) : 1
      function mix(a: number, b: number, i: number) {
        const t = Math.max(0, (progress - i * 0.028) / (1 - i * 0.028))
        return a + (b - a) * (1 - (1 - t) ** 3)
      }
      current.current =
        progress < 1
          ? { k: mix(from.k, to.k, 0), levels: from.levels.map((v, i) => mix(v, to.levels[i], i)) }
          : to
      render(current.current)
      if (progress < 1) frame = requestAnimationFrame(update)
    }
    update(start)
    return () => cancelAnimationFrame(frame)
  }, [enabled, scene, speed, paused])
  const warmth = (display.k - 2200) / 4800
  function apply(next: Look, mode = -1) {
    direct.current = mode === -1 && next !== memory
    power(true)
    change(scenes.map((s, i) => (room === i ? next : s)))
    select(mode)
    onChange?.(next)
  }
  function save() {
    store({ ...saved, [room]: scene })
    onSave?.(rooms[room], scene)
  }

  return (
    <div className="fg-lightconsole">
      <section data-on={enabled}>
        <header>
          <button
            type="button"
            aria-label={"Change room, " + rooms[room]}
            onClick={() => {
              const i = (room + 1) % rooms.length
              setRoom(i)
              power(true)
              select(looks.indexOf(scenes[i]))
              onChange?.(scenes[i])
            }}
          >
            <Layers />
            {rooms[room]}
            <span>⌄</span>
          </button>
          <button
            type="button"
            aria-pressed={enabled}
            aria-label="All lamps"
            onClick={() => {
              power(!enabled)
              onChange?.(enabled ? { ...scene, levels: [0, 0, 0, 0, 0] } : scene)
            }}
          >
            <Power />
            All lights
            <i />
          </button>
          <button
            type="button"
            aria-label="Recall look"
            title="Recall saved look"
            disabled={!memory}
            onClick={() => apply(memory)}
          >
            <RotateCcw />
          </button>
        </header>
        <div className="bank">
          <nav aria-label="Light presets">
            {[Sunrise, BookOpen, Moon].map((Icon, i) => (
              <button
                type="button"
                key={i}
                aria-pressed={i === preset && enabled}
                onClick={() => apply(looks[i], i)}
              >
                <Icon />
                {["Dawn", "Read", "Night"][i]}
              </button>
            ))}
          </nav>
          {[Lightbulb, LampCeiling, LampWallDown, Fan, LampDesk].map((Icon, i) => {
            const v = enabled ? scene.levels[i] : 0
            const hue = colors[i] + (warmth - 0.5) * (i < 2 ? -22 : 34)
            return (
              <label
                className="lightBar"
                key={i}
                style={
                  {
                    "--tone": "hsl(" + hue + " 100% " + [63, 80, 78, 72, 72][i] + "%)",
                    "--v": display.levels[i] + "%",
                    "--flux": display.levels[i] / 100,
                  } as CSSProperties
                }
              >
                <Icon />
                <i />
                <div />
                <strong>{Math.round(display.levels[i])}%</strong>
                <input
                  type="range"
                  min="0"
                  max="100"
                  aria-label={fixtures[i]}
                  aria-valuetext={v + "%"}
                  value={v}
                  onChange={(e) =>
                    apply({
                      ...scene,
                      levels: scene.levels.map((l, n) => (n === i ? Number(e.target.value) : l)),
                    })
                  }
                />
              </label>
            )
          })}
        </div>
        <footer>
          <label>
            <SunDim />
            <div>
              <i />
              <b
                style={{ left: warmth * 100 + "%", top: Math.pow(warmth * 2 - 1, 2) * 65 + "%" }}
              />
              <small>{Math.round(display.k / 10) * 10} K</small>
            </div>
            <Sun />
            <input
              aria-label="Light temperature"
              aria-valuetext={scene.k + " kelvin"}
              type="range"
              min="2200"
              max="7000"
              step="50"
              value={scene.k}
              onChange={(e) => apply({ ...scene, k: Number(e.target.value) })}
            />
          </label>
          <button type="button" onClick={save} aria-label="Save look">
            <Bookmark fill={scene === memory ? "currentColor" : "none"} />
            {scene === memory ? "Saved" : "Save look"}
          </button>
        </footer>
      </section>
      <style>{`
.fg-lightconsole{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:radial-gradient(ellipse at 50% 85%,#100e1b,#040409 77%);color:#fdfaff;
& section{width:min(91cqw,135cqh,800px);height:min(81cqh,57cqw,497px);display:grid;grid-template-rows:16% 58% 17%;align-content:space-between;container-type:size;font-size:clamp(10px,2.85cqw,20px)}
& header,& footer,& .bank{display:grid;gap:2.6%;grid-template-columns:1fr 1fr 13%}
& footer{grid-template-columns:1.84fr 1fr}
& button,& label{position:relative;isolation:isolate;overflow:hidden;gap:1.8cqw;min-width:0;color:inherit;background:linear-gradient(155deg,#272930aa,#101016 49%,#1c1929);border-radius:6cqw;box-shadow:inset 0 .9px 1px #eaf8ff91,inset -1px -1px 1px #c5baff63,inset 1px 1px 4px #fff1,inset 0 -3px 9px #a7b8ff0e,0 4px 11px #000c;transition:box-shadow .36s,scale .24s}
& button:active{scale:.93}
& button:disabled{opacity:.58}
& svg{width:clamp(12px,4cqw,30px);height:auto;stroke-width:1.65;flex-shrink:0}
& header span{margin-left:4cqw}
& header i{position:relative;background:#454452;width:9cqw;height:5.2cqw;border-radius:5cqw;box-shadow:inset 0 0 4px #fff7}
& header i:before{content:"";position:absolute;top:8%;left:5%;height:84%;aspect-ratio:1;border-radius:50%;background:linear-gradient(white,#e3daff);box-shadow:0 0 9px #fff9;transition:left .27s}
& [data-on=true] header i{background:linear-gradient(100deg,#64427a,#b6c9ff)}
& [data-on=true] header i:before{left:47%}
& .bank{grid-template-columns:1.05fr repeat(5,1fr);gap:2.1%}
& nav{display:grid;grid-template-rows:repeat(3,1fr);gap:5%}
& nav button{flex-direction:column;gap:1px;border-radius:3cqw;font-size:max(9px,2.52cqw)}
& nav button[aria-pressed=true]{background:radial-gradient(ellipse at 0 115%,#f949cb 0%,transparent 50%),linear-gradient(140deg,#7455cf,#29253e 67%);box-shadow:inset 0 1px 2px white,inset 1px -1px 3px #f6c2ff,0 0 13px #8256ff55}
& .lightBar{border-radius:3.6cqw;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:2.8cqw 0;background:radial-gradient(ellipse at 50% 90%,#282738,transparent),linear-gradient(135deg,#23272d,#0c0c14 52%)}
& .lightBar svg{filter:drop-shadow(0 0 5px var(--tone));width:4.5cqw;z-index:1}
& .lightBar strong{font-size:max(10px,3cqw);font-weight:600;z-index:1;text-shadow:0 1px 5px #000a;font-variant-numeric:tabular-nums}
& .lightBar i{position:absolute;inset:18% -18% auto;height:calc(84% - var(--v)*.76);background:linear-gradient(transparent,var(--tone));opacity:calc(var(--flux)*.9);clip-path:polygon(46% 0,54% 0,100% 100%,0 100%);filter:blur(3px);mask-image:radial-gradient(ellipse 53% 107% at 50% 98%,#000 5%,transparent 99%)}
& .lightBar div{position:absolute;bottom:0;height:calc(var(--v)*.76);width:100%;opacity:clamp(0,var(--flux)*16,1);border-radius:2.5cqw 2.5cqw 0 0;background:radial-gradient(ellipse 76% 26% at 50% 0,#ffffffe8,transparent 86%),linear-gradient(180deg,var(--tone),color-mix(in srgb,var(--tone) 53%,#1b1828) 44%,color-mix(in srgb,var(--tone) 21%,#201a25));box-shadow:inset 0 1px 1px white,inset 0 -1px 5px #fff4,0 -2px 15px color-mix(in srgb,var(--tone) 68%,transparent)}
& .lightBar div:before{content:"";position:absolute;inset:-1px 32% auto;height:2px;border-radius:5px;background:white;box-shadow:0 0 5px 2px white,0 0 14px 6px var(--tone)}
& .lightBar :is(i,div){transition:box-shadow .16s}
& .lightBar:active :is(i,div){transition-duration:.09s}
& input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;z-index:2;cursor:pointer;touch-action:none}
& .lightBar input{writing-mode:vertical-lr;direction:rtl;cursor:ns-resize;top:23%;height:77%}
& label:focus-within{outline:2px solid #a2cbff;outline-offset:2px}
& footer label{display:flex;align-items:center;padding:0 3%;gap:2cqw}
& footer label>div{position:relative;height:44%;flex:1;text-align:center}
& footer i{position:absolute;inset:0;mask:radial-gradient(ellipse 63% 245% at 50% 256%,transparent 99%,black 100% 103%,transparent 104%);background:linear-gradient(90deg,#ff854d,#fff2bd,#a4daff,#9f72ff)}
& footer label>div{filter:drop-shadow(0 0 5px #ffbb8860)}
& footer b{position:absolute;translate:-50% -20%;height:1.9cqw;aspect-ratio:1;border-radius:100%;background:white;box-shadow:0 0 5px 1px white,0 0 10px 4px #ffbe76;transition:box-shadow .2s}
& footer label:active b{transition:none}
& footer small{position:relative;top:63%;font-size:max(9px,2.35cqw)}
& footer input{left:12%;width:76%}

}

@media(prefers-reduced-motion:reduce){.fg-lightconsole *,.fg-lightconsole *::before,.fg-lightconsole *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
