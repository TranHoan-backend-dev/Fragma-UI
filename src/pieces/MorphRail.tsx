import { useState } from "react"
import {
  PanelsTopLeft,
  ChartNoAxesColumn,
  UsersRound,
  FolderClosed,
  Settings2,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react"

export default function MorphRail({ onChange }: { onChange?: (section: string) => void } = {}) {
  const [tab, select] = useState(1),
    [compact, fold] = useState(false)
  const labels = ["Overview", "Insights", "People", "Projects", "Settings"]
  const symbols = [PanelsTopLeft, ChartNoAxesColumn, UsersRound, FolderClosed, Settings2]
  const Active = symbols[tab]
  return (
    <div className="fg-morphrail">
      <nav aria-label="Project rail" data-compact={compact}>
        <div className="bridge" style={{ translate: "0 " + tab * 100 + "%" }} />
        <div className="track">
          <Active />
        </div>
        <button
          type="button"
          className="toggle"
          onClick={() => fold(!compact)}
          aria-label="Fold workspace rail"
          aria-expanded={!compact}
        >
          {compact ? <PanelLeftOpen /> : <PanelLeftClose />}
          <strong>Halo</strong>
        </button>
        {symbols.map((Icon, i) => (
          <button
            type="button"
            key={labels[i]}
            aria-label={labels[i]}
            title={labels[i]}
            aria-pressed={tab === i}
            onClick={() => {
              select(i)
              onChange?.(labels[i])
            }}
          >
            <Icon />
            <span>{labels[i]}</span>
          </button>
        ))}
        <div className="owner">
          <i>F</i>
          <span>Fragma</span>
        </div>
      </nav>
      <style>{`
.fg-morphrail{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:radial-gradient(ellipse at 30% 30%,#7147b7,#211033 67%);
&:before{content:"";position:absolute;inset:-15%;background:radial-gradient(circle at 24% 29%,#d9a7ff90 7%,transparent 13%),radial-gradient(circle at 80% 63%,#ac64fe77 6%,transparent 13%),radial-gradient(circle at 85% 20%,#ffbc9c80 4%,transparent 12%),radial-gradient(circle at 18% 82%,#ff839364 6%,transparent 14%);filter:blur(8px);animation:railDrift calc(10s / var(--fg-rate,1)) ease-in-out infinite alternate}
& nav{position:relative;isolation:isolate;display:grid;grid-template-rows:repeat(7,1fr);border-radius:var(--round);--h:min(12cqh,12cqw,54px);--round:calc(.46*var(--h));--bar:calc(var(--h)*.94);height:calc(7*var(--h));width:calc(var(--h)*6.4);padding:0 var(--bar) 0 calc(.21*var(--h));background:linear-gradient(135deg,#f2e2ff48,#20123e94 73%);box-shadow:inset 1px 1px 1px #ffffff89,0 18px 38px #1d052f9e;backdrop-filter:blur(17px);font-size:clamp(10px,calc(var(--h)*.41),19px);transition:width calc(.45s / var(--fg-rate,1))}
& .track{position:absolute;top:0;right:0;height:100%;width:var(--bar);border-radius:4px var(--round) var(--round) 4px;background:#fbf8ff;color:#7843bc;display:flex;justify-content:center;padding-top:calc(var(--h)*.3)}
& svg,& .owner i{width:calc(var(--h)*.49);height:calc(var(--h)*.49);flex:none}
& .bridge{position:absolute;left:calc(var(--h)*.21);right:calc(var(--bar) - 1px);top:var(--h);height:var(--h);border-radius:var(--round) 0 0 var(--round);background:#fbf8ff;transition:translate calc(.48s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.25,1.12,.38,1))}
& .bridge:before,& .bridge:after{content:"";position:absolute;width:var(--round);height:var(--round);right:0;bottom:calc(100% - 1px);background:radial-gradient(circle at 0 0,transparent 68%,#fbf8ff 71%)}
& .bridge:after{top:calc(100% - 1px);scale:1 -1}
& button,& .owner{position:relative;justify-content:flex-start;display:flex;align-items:center;gap:calc(var(--h)*.36);border-radius:var(--round) 0 0 var(--round);padding-left:calc(var(--h)*.36);overflow:hidden;white-space:nowrap;transition:color .33s}
& button[aria-pressed=true]{color:#502487}
& .toggle strong{letter-spacing:-.04em;font-size:1.2em}
& .owner i{border-radius:50%;background:#d4ff7f;color:#210f43;display:grid;place-items:center;font:800 .78em system-ui}
& [data-compact=true]{width:calc(2.35*var(--h))}
& [data-compact=true] :is(strong,span){visibility:hidden}

}
@keyframes railDrift{to{transform:translate(6%,4%) rotate(-12deg)}}
@media(prefers-reduced-motion:reduce){.fg-morphrail *,.fg-morphrail *::before,.fg-morphrail *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
