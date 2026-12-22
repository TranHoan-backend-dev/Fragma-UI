import { Box, House, ChartPie, Mail, SlidersHorizontal } from "lucide-react"
import { useDemoSelection } from "../../shared/navigation/useDemoSelection"

export default function IconRail({ onChange }: { onChange?: (value: string) => void } = {}) {
  const labels = ["Home", "Analytics", "Messages", "Settings"]
  const { index: tab, select } = useDemoSelection(labels, 0, onChange)
  return (
    <div className="fg-iconrail">
      <aside>
        <Box />
        {[House, ChartPie, Mail, SlidersHorizontal].map((Icon, i) => (
          <button
            key={i}
            aria-label={labels[i]}
            aria-pressed={tab === i}
            onClick={() => select(i)}
          >
            <Icon size={18} />
            <span>{labels[i]}</span>
          </button>
        ))}
      </aside>
      <style>{`
.fg-iconrail {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & aside { display:grid; justify-items:center; gap:5px; border-radius:18px; padding:12px; color:white; background:#191b23 }
  & aside>svg { margin-bottom:6px }
  & button { width:34px; height:34px; display:grid; place-items:center; border-radius:10px; position:relative; color:#a6a7b2 }
  & [aria-pressed=true] { background:var(--fg-accent,#ff7040); color:#fff }
  & span { position:absolute; left:52px; padding:6px 12px; background:#191b23; color:white; border-radius:10px; font-size:12px; opacity:0; transition:calc(.2s / var(--fg-rate,1)); pointer-events:none }
  & button:is(:hover,:focus-visible,[aria-pressed=true]) span { opacity:1 }
  & aside:has(button:hover) button:not(:hover) span { opacity:0 }
}
@media(prefers-reduced-motion:reduce){ .fg-iconrail * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
