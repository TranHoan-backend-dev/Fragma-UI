import { useState } from "react"

export default function SegmentTabs({ onChange }: { onChange?: (value: string) => void } = {}) {
  const [tab, set] = useState(0)
  return (
    <div className="fg-segmenttabs">
      <nav aria-label="Time range">
        <i style={{ transform: "translateX(" + tab * 100 + "%)" }} />
        {["Day", "Week", "Month"].map((name, i) => (
          <button
            key={name}
            aria-pressed={i === tab}
            onClick={() => {
              set(i)
              onChange?.(name)
            }}
          >
            {name}
          </button>
        ))}
      </nav>
      <style>{`
.fg-segmenttabs {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & nav { display:flex; padding:5px; position:relative; color:#514837; background:var(--fg-accent,#e1d9c9); border-radius:14px }
  & button { width:84px; height:36px; position:relative }
  & i { position:absolute; width:84px; height:36px; background:white; border-radius:10px; transition:calc(.26s / var(--fg-rate,1)); box-shadow:0 2px 5px #47311722 }
}
@media(prefers-reduced-motion:reduce){ .fg-segmenttabs * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
