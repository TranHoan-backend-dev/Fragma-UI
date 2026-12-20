import optic from "./fx/Optic.tsx?raw"
import registry from "./registry.json"
import surface from "./fx/Surface.tsx?raw"
import type { ComponentType } from "react"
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
>("./pieces/*.tsx", { eager: true, import: "default" })
const sources = import.meta.glob<string>("./pieces/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
})
export const pieces = registry.map((entry) => {
  const { id } = entry
  const file = "./pieces/" + id + ".tsx"
  const source = sources[file]
    .replace(/import \{ Optic \} from ["']\.\.\/fx\/Optic["']/, () => optic)
    .replace(/import \{ Surface \} from ["']\.\.\/fx\/Surface["']/, () => surface)
    .replace(
      /\/images\/([\w-]+)\.webp/g,
      "https://images.unsplash.com/photo-$1?w=900&q=85&fit=crop&fm=jpg",
    )
  return { ...entry, source, View: views[file] }
})
export type Piece = (typeof pieces)[number]
