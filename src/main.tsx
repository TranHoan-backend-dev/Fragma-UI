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
  Languages,
  Expand,
  ArrowLeft,
  MonitorSmartphone,
  Droplets,
  Sparkles,
} from "lucide-react"
import "@fontsource-variable/inter"
import { categories, pieces, type Piece } from "./catalog"
import Detail from "./Detail"
import { Stage } from "./Stage"
import "./style.css"
import "./studio.css"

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

type Language = "en" | "vi"
const recent = pieces.filter((p) => p.edition === 6)
function App() {
  const [lang, localize] = useStored<Language>("fragma.lang", "en")
  const [light, theme] = useStored("fragma.light", false)
  const [saved, save] = useStored<string[]>("fragma.saved", [])
  const [onlySaved, filterSaved] = useState(false)
  const [device, platform] = useState("")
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
      if (
        detail ||
        (e.target instanceof HTMLElement &&
          e.target.matches("input,textarea,select,[contenteditable]")) ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return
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
    platform("")
    filter(-1)
    search("")
  }
  const normalize = (s: string) =>
    s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d")
  const visible = pieces.filter((p) => {
    const category = categories[p.group]
    const keywords = [
      p.name,
      p.edition === 7 ? "reworked thiết kế lại" : "",
      p.id,
      category.en,
      category.vi,
      p.vi,
      ...p.devices,
      p.behavior,
      p.glass ? "liquid soft glass kính chất lỏng" : "",
    ].join(" ")
    return (
      (!device || p.devices.includes(device)) &&
      (!onlySaved || saved.includes(p.id)) &&
      (group === -1 ||
        (group === -4
          ? p.edition === 7
          : group === -2
            ? p.glass
            : group === -3
              ? p.edition === 6
              : group === p.group)) &&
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
                  ? pieces.length + " mẫu tương tác, có sẵn mã nguồn và prompt AI."
                  : pieces.length + " interactive UI components with code and AI prompts."}
            </p>
          </div>
          <div className="find">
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
            <label className="platform">
              <MonitorSmartphone />
              <select
                aria-label="Platform"
                value={device}
                onChange={(e) => platform(e.target.value)}
              >
                <option value="">{vi ? "Mọi nền tảng" : "All platforms"}</option>
                <option>Mobile</option>
                <option>Desktop</option>
                <option>Web</option>
              </select>
            </label>
          </div>
        </div>
        <div className="filters">
          {[-1, -4, -3, -2, 7, 6, 8, 9, 0, 1, 2, 3, 4, 5].map((i) => {
            const { icon: Icon, ...labels } =
              i === -4
                ? { en: "Reworked · 8", vi: "Thiết kế lại · 8", icon: Sparkles }
                : i === -3
                  ? { en: "New · " + recent.length, vi: "Mới · " + recent.length, icon: Sparkles }
                  : i === -2
                    ? { en: "Glass", vi: "Kính", icon: Droplets }
                    : (categories[i] ?? {
                        en: "All",
                        vi: "Tất cả",
                        icon: LayoutGrid,
                      })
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
            const shell = piece.edition !== undefined || piece.group === 7
            const enlarge = (
              <button
                className={piece.edition !== undefined ? "icon previewAction" : "float expand"}
                aria-label={"Preview " + piece.name}
                onClick={() => open({ piece, tab: 0 })}
              >
                <Expand />
              </button>
            )
            const bookmark = (
              <button
                className={shell ? "icon mark" : "float mark"}
                aria-label={(vi ? "Lưu " : "Save ") + piece.name}
                aria-pressed={marked}
                onClick={() => toggle(piece.id)}
              >
                <Bookmark fill={marked ? "currentColor" : "none"} />
              </button>
            )
            return (
              <article key={piece.id}>
                <div className="frame">
                  <Stage piece={piece} paused={!!detail} />
                  {!shell && bookmark}
                  {piece.edition === undefined && enlarge}
                </div>
                <div className="meta">
                  <button className="title" onClick={() => open({ piece, tab: 0 })}>
                    {piece.name}
                  </button>
                  <span>{categories[piece.group][lang]}</span>
                  {piece.edition !== undefined && enlarge}
                  {shell && bookmark}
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
