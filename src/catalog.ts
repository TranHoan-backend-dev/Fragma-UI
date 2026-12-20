import type { ComponentType } from "react"
import {
  PanelsTopLeft,
  PanelLeft,
  PanelBottom,
  GalleryVerticalEnd,
  MousePointer2,
  Compass,
} from "lucide-react"

export const categories = [
  { en: "Navigation", vi: "Điều hướng", icon: Compass },
  { en: "Headers", vi: "Đầu trang", icon: PanelsTopLeft },
  { en: "Sidebars", vi: "Menu bên", icon: PanelLeft },
  { en: "Footers", vi: "Chân trang", icon: PanelBottom },
  { en: "Cards", vi: "Thẻ", icon: GalleryVerticalEnd },
  { en: "Buttons", vi: "Nút", icon: MousePointer2 },
]

const views = import.meta.glob<ComponentType<{ onSearch?: (query: string) => void }>>(
  "./pieces/*.tsx",
  { eager: true, import: "default" },
)
const sources = import.meta.glob<string>("./pieces/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
})
const entries: [number, string, string, string, string][] = [
  [
    0,
    "Orbit Dock",
    "dot",
    "Slide the lime pill and expand only the active label. Connect each destination to the existing router.",
    "OrbitDock",
  ],
  [
    4,
    "Photo Stack",
    "paper",
    "Fan out three tilted white photo prints on hover. Cycle on tap, swipe or arrow keys and use the project's own images.",
    "PhotoStack",
  ],
  [
    5,
    "Copy Link",
    "blue",
    "Build a raised white key with a press shadow, copy the current URL and confirm success with a green check. Support clipboard denial.",
    "CopyLink",
  ],
  [
    2,
    "Studio Sidebar",
    "mist",
    "Collapse a white dashboard sidebar into icons. Keep the purple active row and route choices to the existing pages.",
    "StudioRail",
  ],
  [
    4,
    "Glass Weather",
    "sunset",
    "Show location and conditions on a frosted card. Toggle Celsius and Fahrenheit on tap and use the existing weather data.",
    "FrostForecast",
  ],
  [
    1,
    "Nova Header",
    "violet",
    "Open a dark rounded header into a vertical list of internal links and close it on selection.",
    "NovaHeader",
  ],
  [
    0,
    "Sliding Tabs",
    "sand",
    "Slide the white indicator across three time periods and update the displayed data on selection.",
    "SegmentTabs",
  ],
  [
    5,
    "Pulse Like",
    "rose",
    "Toggle a heart with a short scale animation. Update the count and connect to the existing favorites state.",
    "PulseLike",
  ],
  [
    3,
    "Index Footer",
    "mesh",
    "Expand one footer group at a time, with plus and minus indicators and links from the site's sitemap.",
    "IndexFooter",
  ],
  [
    4,
    "Boarding Pass",
    "sky",
    "Reveal flight details on demand. Show a dashed divider, gate, boarding time and seat.",
    "PassCard",
  ],
  [
    2,
    "Icon Rail",
    "peach",
    "Show an orange active icon and reveal compact dark labels on hover and keyboard focus.",
    "IconRail",
  ],
  [
    1,
    "Archive Search",
    "paper",
    "Replace the header brand with a focused inline search field. Connect submission to the project's search and support closing.",
    "SearchHeader",
  ],
  [
    3,
    "Studio Contact",
    "sand",
    "Use a bold orange contact footer with a prominent mailto action and the project's email address.",
    "ContactFooter",
  ],
  [
    0,
    "Bubble Nav",
    "lavender",
    "Lift the active purple icon and reveal its label below the icon. Use the music app routes.",
    "BubbleNav",
  ],
  [
    5,
    "Launch Button",
    "dot",
    "Rotate the arrow on hover or focus and navigate to the work section using a lime pill link.",
    "LaunchButton",
  ],
  [
    1,
    "Flora Header",
    "sage",
    "Reveal a compact bag summary with the live item count and an empty state.",
    "ShopHeader",
  ],
  [
    3,
    "Locale Footer",
    "mist",
    "Switch footer link text between Vietnamese and English. Connect the selector to the app locale.",
    "LocaleFooter",
  ],
  [
    2,
    "Folder Tree",
    "sage",
    "Expand one project folder at a time and link the file rows to the corresponding documents.",
    "FolderTree",
  ],
]

export const pieces = entries.map(([group, name, background, behavior, id]) => {
  const file = "./pieces/" + id + ".tsx"
  const source = sources[file].replace(
    /\/images\/([\w-]+)\.webp/g,
    "https://images.unsplash.com/photo-$1?w=900&q=85&fit=crop&fm=jpg",
  )
  return { group, name, background, behavior, id, source, View: views[file] }
})
export type Piece = (typeof pieces)[number]
