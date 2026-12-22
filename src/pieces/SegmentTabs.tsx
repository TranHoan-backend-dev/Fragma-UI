import { useId } from "react"
import { useDemoSelection } from "./components/navigation/useDemoSelection"

export default function SegmentTabs({ onChange }: { onChange?: (value: string) => void } = {}) {
  const group = useId()
  const names = ["Day", "Week", "Month"]
  const { index: tab, select } = useDemoSelection(names, 0, onChange)
  return (
    <div className="fg-segmenttabs">
      <div role="radiogroup" aria-label="Time range">
        <i style={{ transform: "translateX(" + tab * 100 + "%)" }} />
        {names.map((name, i) => (
          <label key={name}>
            <input
              type="radio"
              name={group}
              value={name}
              checked={i === tab}
              onChange={() => select(i)}
            />
            {name}
          </label>
        ))}
      </div>
      <style>{`
.fg-segmenttabs {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & [role=radiogroup] { display:flex; padding:5px; position:relative; color:#514837; background:var(--fg-accent,#e1d9c9); border-radius:14px }
  & label { width:84px; height:36px; position:relative; display:grid; place-items:center }
  & input { position:absolute; inset:0; width:100%; height:100%; opacity:0; margin:0; cursor:pointer }
  & label:has(:focus-visible) { outline:2px solid currentColor; border-radius:10px }
  & i { position:absolute; width:84px; height:36px; background:white; border-radius:10px; transition:calc(.26s / var(--fg-rate,1)); box-shadow:0 2px 5px #47311722 }
}
@media(prefers-reduced-motion:reduce){ .fg-segmenttabs * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
