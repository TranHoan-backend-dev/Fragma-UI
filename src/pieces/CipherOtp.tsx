import { useState } from "react"
import { ShieldCheck, RefreshCw, ArrowRight, Check } from "lucide-react"

export default function CipherOtp() {
  const [code, write] = useState(""),
    [expected, issue] = useState("482615"),
    [error, warn] = useState(false),
    [done, finish] = useState(false)
  function reset() {
    write("")
    issue(expected === "482615" ? "731209" : "482615")
    warn(false)
    finish(false)
  }
  return (
    <div className="fg-cipherotp">
      <div className="scene">
        <div className="box stack">
          <div className="spread">
            <b className="row">
              <ShieldCheck /> Relay ID
            </b>
            <small className="tiny">DEMO / {expected}</small>
          </div>
          {done ? (
            <>
              <strong className="heading" role="status">
                <Check /> Code accepted
              </strong>
              <button className="primary" type="button" onClick={reset}>
                Restart
              </button>
            </>
          ) : (
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault()
                warn(code !== expected)
                finish(code === expected)
              }}
            >
              <strong className="heading">Verify it’s you</strong>
              <span>Use the sample code above.</span>
              <label className="digits">
                {Array.from({ length: 6 }, (_, i) => (
                  <b aria-hidden="true" data-next={i === code.length} key={i}>
                    {code[i] || "·"}
                  </b>
                ))}
                <input
                  autoComplete="off"
                  aria-label="Six digit demo code"
                  type="text"
                  inputMode="numeric"
                  value={code}
                  aria-invalid={error}
                  onChange={(e) => {
                    write(e.target.value.replace(/\D/g, "").slice(0, 6))
                    warn(false)
                  }}
                />
              </label>
              <div className="spread">
                <span role="status">{error ? "Incorrect code" : code.length + " of 6"}</span>
                <button type="button" onClick={reset}>
                  <RefreshCw />
                  Resend code
                </button>
              </div>
              <button className="primary" type="submit">
                Verify <ArrowRight />
              </button>
            </form>
          )}
        </div>
      </div>
      <style>{`
.fg-cipherotp {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.1cqw,4.45cqh,24px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
  & button,& input,& textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;padding:0;background:none;min-width:0}
  & button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.48em;transition:background calc(.22s / var(--fg-rate,1)),transform calc(.22s / var(--fg-rate,1))}
  & button:hover{filter:brightness(1.1)}
  & button:active{transform:scale(.96)}
  & button:disabled{opacity:.55;cursor:default}
  & :focus-visible{outline:2px solid #669dff;outline-offset:2px}
  & svg.lucide{width:1.28em;height:1.28em;flex:none}
  & .row{display:flex;align-items:center;gap:.6em}
  & .spread{display:flex;align-items:center;justify-content:space-between;gap:.6em}
  & .tiny{font:600 .74em/1.25 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
& .box{position:relative;width:27.5em;padding:1.45em;border-radius:1.4em;box-shadow:0 1.2em 3em #12153022}
& .stack{display:grid;gap:.8em}
& .heading{font-size:1.85em;letter-spacing:-.06em;font-weight:650;line-height:1.1}
& .field{white-space:nowrap;display:flex;align-items:center;gap:.6em;border-radius:.7em;border:1px solid #88889b55;padding:.65em .85em}
& .field:focus-within{box-shadow:0 0 0 2px #8096ff}
& .field input{flex:1;width:0;outline:none}
& .field button{flex:none}
& textarea{width:100%;outline:none}
& input::placeholder,& textarea::placeholder{color:inherit;opacity:.65}
& .primary{padding:.75em 1em;border-radius:.75em;background:var(--ink);color:var(--paper);font-weight:650}
& small{font-size:.81em}
& [role=status]{font-size:.86em}

& .scene{background:radial-gradient(#739fff55 1px,transparent 1px) 0 0/.9em .9em,#081634;color:#182951;--ink:var(--fg-accent,#2353ff);--paper:white}
& .box{width:24.7em;background:#f4f7ff;gap:.95em;border-radius:1em;border-top:.35em solid #6f99ff}
& .digits{display:flex;position:relative;gap:.4em;padding:.55em 0}
& .digits input{position:absolute;inset:0;opacity:0;width:100%;cursor:text}
& .digits b{flex:1;text-align:center;font:600 1.55em/2.25 monospace;background:white;border:1px solid #bccbe4;border-radius:.37em;transition:.22s}
& .digits b:nth-child(3){margin-right:.34em}
& .digits b[data-next=true],& .digits:focus-within b:last-of-type{border-color:var(--ink)}
& .digits:focus-within{outline:2px solid #669dff;border-radius:.6em}
& .digits:has([aria-invalid=true]) b{border-color:#d94042}
& .tiny,& .spread button{color:#1646dd}
& form>span{color:#63749b;margin-top:-.5em}
& .spread button{font-size:.89em}

}
@container (max-aspect-ratio:1/1){.fg-cipherotp .scene{font-size:min(3.76cqw,4.45cqh,24px)}}
@media(prefers-reduced-motion:reduce){.fg-cipherotp *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
