import { useState, useEffect, useRef } from "react"
import { createRoot } from "react-dom/client"
import {
  Bookmark,
  LayoutGrid,
  Moon,
  Sun,
  Search,
  X,
  CodeXml,
  Check,
  Copy,
  Monitor,
  Smartphone,
  Languages,
  Expand,
  ArrowLeft,
  Eye,
  Sparkles,
  RotateCcw,
} from "lucide-react"
import "@fontsource-variable/inter"
import { categories, pieces, type Piece } from "./catalog"
import rustTabs from "../rust/src/lib.rs?raw"
import "./style.css"

function useStored<T>(key: string, initial: T) {
  const [value, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null") ?? initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* In private mode the current session still works. */
    }
  }, [key, value])
  return [value, set] as const
}

function Stage({
  piece,
  wide = false,
  paused = false,
}: {
  piece: Piece
  wide?: boolean
  paused?: boolean
}) {
  const [event, report] = useState("")
  const canvas = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = canvas.current!
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      node.style.setProperty(
        "--scale",
        String(Math.min(wide ? 1.18 : 1, width / 350, height / 244)),
      )
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [wide])
  useEffect(() => {
    if (!event) return
    const timer = setTimeout(() => report(""), 1800)
    return () => clearTimeout(timer)
  }, [event])
  const props =
    piece.id === "SearchHeader" ? { onSearch: (q: string) => report("Search · " + q) } : {}
  return (
    <div
      ref={canvas}
      className={"stage " + piece.background}
      onClick={(e) => {
        const link = (e.target as Element).closest("a")
        if (link) {
          e.preventDefault()
          report(link.getAttribute("href") || "")
        }
      }}
    >
      <div className="demo">
        <piece.View {...props} paused={paused} />
      </div>
      {event && <output>{event}</output>}
    </div>
  )
}

type Language = "en" | "vi"
function Detail({
  piece,
  lang,
  close,
  initial,
  saved,
  toggle,
}: {
  piece: Piece
  lang: Language
  close: () => void
  initial: number
  saved: boolean
  toggle: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [tab, setTab] = useState(initial)
  const [phone, setPhone] = useState(false)
  const [reset, restart] = useState(0)
  const [copied, confirm] = useState(false)
  const code = useRef<HTMLPreElement>(null)
  const vi = lang === "vi"
  const tabs = vi ? ["Xem thử", "React", "Prompt AI"] : ["Preview", "React", "AI prompt"]
  if (piece.id === "SegmentTabs") tabs.push("Rust")
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => confirm(false), 1700)
    return () => clearTimeout(timer)
  }, [copied])
  const content =
    tab === 3
      ? rustTabs
      : tab === 1
        ? piece.source
        : (vi
            ? "Tích hợp mẫu " +
              piece.name +
              " vào dự án hiện tại. Dùng dữ liệu, biểu tượng và hệ thống màu sẵn có của dự án. Kiểm tra bàn phím, cảm ứng và chế độ giảm chuyển động. Yêu cầu chi tiết bằng tiếng Anh bên dưới.\n\n"
            : "") +
          "Integrate a " +
          piece.name +
          " component into my existing project. " +
          piece.behavior +
          "\n\nUse this React + TypeScript reference to match dimensions, motion, visual states and spacing. Adapt it to the current framework, reuse existing icons and theme tokens, and keep styles scoped. Replace demo values with app data. Respect reduced motion and keyboard focus. Test touch at 360px and pointer input at desktop width.\n\n" +
          piece.source
  async function copy() {
    try {
      await navigator.clipboard.writeText(content)
      confirm(true)
    } catch {
      window.getSelection()?.selectAllChildren(code.current!)
      window.prompt(vi ? "Sao chép thủ công" : "Copy manually", content)
    }
  }
  return (
    <dialog
      ref={dialog}
      aria-label={piece.name}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <section className="panel">
        <div className="line">
          <h2>{piece.name}</h2>
          <button
            className="icon"
            aria-label={vi ? "Lưu mẫu" : "Bookmark"}
            aria-pressed={saved}
            onClick={toggle}
          >
            <Bookmark fill={saved ? "currentColor" : "none"} />
          </button>
          <button className="icon" onClick={close} aria-label={vi ? "Đóng" : "Close"}>
            <X />
          </button>
        </div>
        <div className="tools">
          {tabs.map((label, i) => {
            const Icon = [Eye, CodeXml, Sparkles, CodeXml][i]
            return (
              <button
                key={label}
                aria-pressed={tab === i}
                onClick={() => {
                  setTab(i)
                  confirm(false)
                }}
              >
                <Icon />
                {label}
              </button>
            )
          })}
        </div>
        {tab === 0 ? (
          <div className="viewer">
            <div className="devices">
              <button
                className="icon"
                aria-label="Desktop"
                aria-pressed={!phone}
                onClick={() => setPhone(false)}
              >
                <Monitor />
              </button>
              <button
                className="icon"
                aria-label="Mobile"
                aria-pressed={phone}
                onClick={() => setPhone(true)}
              >
                <Smartphone />
              </button>
              <button className="icon" aria-label="Reset" onClick={() => restart(reset + 1)}>
                <RotateCcw />
              </button>
            </div>
            <div className={phone ? "mobile" : "desktop"}>
              <Stage key={reset} piece={piece} wide />
            </div>
          </div>
        ) : (
          <>
            <div className="line hint">
              <span>
                {tab === 3
                  ? "SlidingTabs · Rust · Dioxus 0.7"
                  : tab === 1
                    ? piece.id +
                      ".tsx · React + TypeScript" +
                      (piece.source.includes("lucide-react") ? " · npm i lucide-react" : "")
                    : "AI prompt · " + piece.name}
              </span>
              <button className="cta" onClick={copy}>
                {copied ? <Check /> : <Copy />}
                {copied ? (vi ? "Đã chép" : "Copied") : vi ? "Sao chép" : "Copy"}
              </button>
            </div>
            <pre ref={code} tabIndex={0}>
              {content}
            </pre>
          </>
        )}
      </section>
    </dialog>
  )
}

function App() {
  const [lang, localize] = useStored<Language>("fragma.lang", "en")
  const [light, theme] = useStored("fragma.light", false)
  const [saved, save] = useStored<string[]>("fragma.saved", [])
  const [onlySaved, filterSaved] = useState(false)
  const [group, filter] = useState(-1)
  const [query, search] = useState("")
  const [detail, open] = useState<{ piece: Piece; tab: number } | null>(null)
  const field = useRef<HTMLInputElement>(null)
  const vi = lang === "vi"
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  useEffect(() => {
    function focus(e: KeyboardEvent) {
      if (detail || e.target === field.current || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === "/") {
        e.preventDefault()
        field.current?.focus()
      }
    }
    window.addEventListener("keydown", focus)
    return () => window.removeEventListener("keydown", focus)
  }, [detail])
  function toggle(id: string) {
    save((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  }
  function browse(bookmarks: boolean) {
    filterSaved(bookmarks)
    filter(-1)
    search("")
  }
  const normalize = (s: string) =>
    s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d")
  const visible = pieces.filter((p) => {
    const category = categories[p.group]
    const keywords = [p.name, p.id, category.en, category.vi, p.behavior].join(" ")
    return (
      (!onlySaved || saved.includes(p.id)) &&
      (group === -1 || group === p.group) &&
      normalize(query.trim())
        .split(/\s+/)
        .every((word) => normalize(keywords).includes(word))
    )
  })
  const savedLabel = vi ? "Đã lưu" : "Saved"
  return (
    <div className={"app" + (light ? " light" : "")}>
      <header className="bar">
        <div className="wrap">
          <button className="brand" onClick={() => browse(false)}>
            <img src="/mark.svg" alt="" />
            Fragma<span>UI</span>
          </button>
          <nav>
            <button aria-pressed={!onlySaved} onClick={() => browse(false)}>
              <LayoutGrid />
              {vi ? "Khám phá" : "Explore"}
            </button>
            <button aria-pressed={onlySaved} onClick={() => browse(!onlySaved)}>
              <Bookmark />
              {savedLabel}
              {saved.length > 0 && <small>{saved.length}</small>}
            </button>
          </nav>
          <button
            className="locale"
            aria-label={vi ? "English" : "Tiếng Việt"}
            onClick={() => localize(vi ? "en" : "vi")}
          >
            <Languages />
            {vi ? "VI" : "EN"}
          </button>
          <button
            className="icon theme"
            aria-label={light ? "Dark mode" : "Light mode"}
            onClick={() => theme(!light)}
          >
            {light ? <Moon /> : <Sun />}
          </button>
        </div>
      </header>
      <main className="wrap">
        <div className="intro">
          <div>
            <h1>
              {onlySaved ? savedLabel : vi ? "Thư viện UI" : "Components"}
              <em>.</em>
            </h1>
            <p>
              {onlySaved
                ? vi
                  ? "Các mẫu đã lưu trên trình duyệt này."
                  : "Your collection in this browser."
                : vi
                  ? "Tương tác với từng mẫu, sao chép code hoặc prompt AI."
                  : "Interactive UI components with ready-to-use code and AI prompts."}
            </p>
          </div>
          <label className="search">
            <Search />
            <input
              type="text"
              ref={field}
              value={query}
              placeholder={vi ? "Tìm mẫu giao diện…" : "Search components…"}
              onKeyDown={(e) => {
                if (e.key === "Escape") search("")
              }}
              onChange={(e) => search(e.target.value)}
            />
            {query ? (
              <button aria-label="Clear" onClick={() => search("")}>
                <X />
              </button>
            ) : (
              <kbd>/</kbd>
            )}
          </label>
        </div>
        <div className="filters">
          {[-1, 6, 0, 1, 2, 3, 4, 5].map((i) => {
            const { icon: Icon, ...labels } = categories[i] ?? {
              en: "All",
              vi: "Tất cả",
              icon: LayoutGrid,
            }
            return (
              <button key={i} aria-pressed={group === i} onClick={() => filter(i)}>
                <Icon />
                {labels[lang]}
              </button>
            )
          })}
        </div>
        <div className="grid">
          {visible.map((piece) => {
            const marked = saved.includes(piece.id)
            return (
              <article key={piece.id}>
                <div className="frame">
                  <Stage piece={piece} paused={!!detail} />
                  <button
                    className="float mark"
                    aria-label={(vi ? "Lưu " : "Save ") + piece.name}
                    aria-pressed={marked}
                    onClick={() => toggle(piece.id)}
                  >
                    <Bookmark fill={marked ? "currentColor" : "none"} />
                  </button>
                  <button
                    className="float expand"
                    aria-label={"Preview " + piece.name}
                    onClick={() => open({ piece, tab: 0 })}
                  >
                    <Expand />
                  </button>
                </div>
                <div className="meta">
                  <button className="title" onClick={() => open({ piece, tab: 0 })}>
                    {piece.name}
                  </button>
                  <span>{categories[piece.group][lang]}</span>
                  <button
                    className="icon source"
                    aria-label={"Code " + piece.name}
                    onClick={() => open({ piece, tab: 1 })}
                  >
                    <CodeXml />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
        {!visible.length && (
          <section className="empty">
            <h2>
              {onlySaved && !saved.length
                ? vi
                  ? "Chưa có mẫu đã lưu"
                  : "No saved components yet"
                : vi
                  ? "Không tìm thấy mẫu phù hợp"
                  : "No matching components"}
            </h2>
            <button className="cta" onClick={() => browse(false)}>
              <ArrowLeft />
              {vi ? "Xem tất cả" : "Browse all"}
            </button>
          </section>
        )}
      </main>
      {detail && (
        <Detail
          piece={detail.piece}
          initial={detail.tab}
          lang={lang}
          close={() => open(null)}
          saved={saved.includes(detail.piece.id)}
          toggle={() => toggle(detail.piece.id)}
        />
      )}
    </div>
  )
}
createRoot(document.getElementById("root")!).render(<App />)
