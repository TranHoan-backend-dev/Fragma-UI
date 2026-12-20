import { useState, type CSSProperties } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react"

export default function FolioStack() {
  const [open, choose] = useState(1)
  const [print, show] = useState(-1)
  const names = ["Terrain", "Afterglow", "Pacific"]
  const tones = ["#cbdfc9", "#ffc8b3", "#b7cefc"]
  const photos = [
    "/images/1470770841072-f978cf4d019e.webp",
    "/images/1464822759023-fed622ff2c3b.webp",
    "/images/1500534314209-a25ddb2bd429.webp",
    "/images/1470252649378-9c29740c9fa8.webp",
    "/images/1507525428034-b723cf961d3e.webp",
  ]
  function photo(i: number, k: number) {
    return photos[(i * 2 + k) % photos.length]
  }
  return (
    <div className="fg-foliostack">
      <section inert={print >= 0}>
        {names.map((name, i) => (
          <div
            key={name}
            className="sleeve"
            data-open={open === i}
            style={{ "--paper": tones[i] } as CSSProperties}
          >
            <button
              type="button"
              className="cover"
              aria-label={name + " folder"}
              aria-expanded={open === i}
              onClick={() => choose(i === open ? -1 : i)}
            >
              <b>{name}</b>
              <small>03 prints</small>
              <ArrowUpRight size={16} />
            </button>
            {[0, 1, 2].map((k) => (
              <button
                type="button"
                key={k}
                aria-label={name + " print " + (k + 1)}
                disabled={open !== i}
                className="print"
                style={{ "--i": k } as CSSProperties}
                onClick={() => show(k)}
              >
                <img src={photo(i, k)} alt="" />
              </button>
            ))}
          </div>
        ))}
      </section>
      {print >= 0 && (
        <div
          className="table"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation()
              e.preventDefault()
              show(-1)
            }
            if (e.key === "ArrowRight") show((print + 1) % 3)
            if (e.key === "ArrowLeft") show((print + 2) % 3)
          }}
        >
          <button
            type="button"
            autoFocus
            aria-label="Previous photograph"
            onClick={() => show((print + 2) % 3)}
          >
            <ChevronLeft />
          </button>
          <button
            className="full"
            aria-label="Close photograph"
            type="button"
            onClick={() => show(-1)}
          >
            <img key={print} src={photo(open, print)} alt={names[open]} />
            <X size={16} />
          </button>
          <button type="button" aria-label="Next photograph" onClick={() => show((print + 1) % 3)}>
            <ChevronRight />
          </button>
        </div>
      )}
      <style>{`
.fg-foliostack{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:radial-gradient(ellipse at 40% 5%,#fff,#f4f2ec 55%,#e6e4dd);color:#22212a;
& section{width:min(89cqw,151cqh,995px);display:flex;gap:5%;align-items:center;translate:0 10%;perspective:1000px}
& .sleeve{position:relative;width:30%;aspect-ratio:1.24;isolation:isolate;perspective:540px;border-radius:10%;background:linear-gradient(160deg,#fffa,transparent),var(--paper);box-shadow:0 11px 13px -5px #27170835,0 3px 4px #28120813;container-type:inline-size}
& .sleeve:before{content:"";position:absolute;bottom:90%;left:0;height:23%;width:49%;border-radius:7cqw 8cqw 0 0;background:var(--paper)}
& .cover{position:absolute;z-index:4;inset:22% 0 0;display:flex;align-items:flex-start;justify-content:end;flex-direction:column;text-align:left;padding:9%;border-radius:9cqw;transform-origin:bottom;
background:linear-gradient(160deg,#fffa,#ffffff47 41%,var(--paper) 92%);backdrop-filter:blur(6px) saturate(135%);box-shadow:inset 0 1px 1px white,inset 1px 0 2px white,inset 0 -1px 2px #fff9,0 3px 5px #31241415;transition:transform calc(.55s / var(--fg-rate,1))}
& .cover b{font-size:clamp(10px,11cqw,29px);letter-spacing:-.06em}
& .cover small{font-size:clamp(8px,7cqw,15px);opacity:.75}
& .cover svg{position:absolute;right:6%;bottom:14%;width:18%;height:auto;transition:rotate .45s}
& .print{position:absolute;width:86%;height:82%;top:calc(-6% + var(--i)*6%);left:7%;overflow:hidden;border:2px solid #ffffffb0;border-radius:6cqw;box-shadow:0 3px 9px #2219192b;transform-origin:bottom;transition:transform calc(.65s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,1.32,.34,1));transition-delay:calc(var(--i)*47ms)}
& img{width:100%;height:100%;object-fit:cover;pointer-events:none}
& :is([data-open=true],.sleeve:hover) .cover{transform:rotateX(-26deg) translateY(10%)}
& [data-open=true] .cover svg{rotate:-90deg}
& :is([data-open=true],.sleeve:hover) .print{transform:translateY(calc(-41% - var(--i)*4%)) rotate(calc((var(--i) - 1) * 18deg))}
& [data-open=true] .print:is(:hover,:focus-visible){z-index:3;transform:translateY(-67%) rotate(calc((var(--i) - 1) * 12deg))}
& .table{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:2%;background:#e9e6dfee;backdrop-filter:blur(8px)}
& .table button{width:12%;min-height:40px}
& .table .full{position:relative;width:min(63%,100cqh);height:min(44cqw,70cqh);overflow:hidden;border:5px solid white;border-radius:6px;box-shadow:0 10px 21px #33291630}
& .full svg{position:absolute;right:8px;top:8px;background:#fffb;border-radius:10px}
& .full img{animation:folioIn calc(.4s / var(--fg-rate,1)) ease-out}

}
@keyframes folioIn{from{opacity:.5;scale:1.15}}
@media(prefers-reduced-motion:reduce){.fg-foliostack *,.fg-foliostack *::before,.fg-foliostack *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
