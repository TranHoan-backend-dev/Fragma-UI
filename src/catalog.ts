import registry from "./registry.json"
import { lazy, type ComponentType } from "react"
import {
  PanelsTopLeft,
  PanelLeft,
  PanelBottom,
  GalleryVerticalEnd,
  MousePointer2,
  Compass,
  Sparkles,
  AppWindow as Shell,
  Waves,
  SlidersHorizontal,
  Telescope,
  Mail,
  Blocks,
} from "lucide-react"

export const categories = [
  { en: "Navigation", vi: "Điều hướng", icon: Compass },
  { en: "Headers", vi: "Đầu trang", icon: PanelsTopLeft },
  { en: "Sidebars", vi: "Menu bên", icon: PanelLeft },
  { en: "Footers", vi: "Chân trang", icon: PanelBottom },
  { en: "Cards", vi: "Thẻ", icon: GalleryVerticalEnd },
  { en: "Buttons", vi: "Nút", icon: MousePointer2 },
  { en: "Motion & VFX", vi: "Chuyển động & VFX", icon: Sparkles },
  { en: "App Shells", vi: "Khung ứng dụng", icon: Shell },
  { en: "Interactive", vi: "Tương tác 3D", icon: Waves },
  { en: "Controls", vi: "Điều khiển", icon: SlidersHorizontal },
  { en: "Cosmos", vi: "Vũ trụ", icon: Telescope },
  { en: "Account & Mail", vi: "Tài khoản & Email", icon: Mail },
  { en: "Sections", vi: "Khối giao diện", icon: Blocks },
]

const views = import.meta.glob<
  ComponentType<{
    onSearch?: (query: string) => void
    paused?: boolean
    speed?: number
    bend?: number
    bounce?: number
    intensity?: number
    wordmark?: string
  }>
>("./pieces/*.tsx", { import: "default" })
const sources = import.meta.glob<string>("./pieces/*.tsx", {
  query: "?raw",
  import: "default",
})
const rustSources = import.meta.glob<string>("../rust/src/*.rs", {
  query: "?raw",
  import: "default",
})
export const pieces = registry.map((entry) => {
  const load = views["./pieces/" + entry.id + ".tsx"]
  return {
    ...entry,
    slug: entry.name.toLowerCase().replaceAll(" ", "-"),
    View: lazy(async () => ({ default: await load() })),
  }
})
export type Piece = (typeof pieces)[number]
export async function loadPiece(piece: Piece) {
  const [raw, rustSource] = await Promise.all([
    sources["./pieces/" + piece.id + ".tsx"](),
    piece.rust ? rustSources["../rust/src/" + piece.rust]() : undefined,
  ])
  let source = raw
  if (raw.includes("../fx/Observatory")) {
    const { default: sky } = await import("./fx/Observatory.tsx?raw")
    source = source.replace(/^import .* from ["']\.\.\/fx\/Observatory["']$/m, () => sky)
  }
  if (raw.includes("../fx/Optic")) {
    const { default: optic } = await import("./fx/Optic.tsx?raw")
    source = source.replace(/import \{ Optic \} from ["']\.\.\/fx\/Optic["']/, () => optic)
  }
  if (raw.includes("../fx/Surface")) {
    const { default: surface } = await import("./fx/Surface.tsx?raw")
    source = source.replace(/import \{ Surface \} from ["']\.\.\/fx\/Surface["']/, () => surface)
  }
  source = source.replace(
    /\/images\/([\w-]+)\.webp/g,
    "https://images.unsplash.com/photo-$1?w=900&q=85&fit=crop&fm=jpg",
  )
  return { ...piece, source, rustSource }
}
export type LoadedPiece = Awaited<ReturnType<typeof loadPiece>>
