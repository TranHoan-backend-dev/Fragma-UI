import { useState, useRef, useEffect } from "react"
import type { Piece } from "./catalog"
export function Stage({
  piece,
  wide = false,
  paused = false,
  bend = 32,
  speed = 1,
  bounce = 0.82,
  intensity = 1,
  wordmark,
}: {
  piece: Piece
  wide?: boolean
  paused?: boolean
  bend?: number
  speed?: number
  bounce?: number
  intensity?: number
  wordmark?: string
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
        <piece.View
          {...props}
          paused={paused}
          speed={speed}
          bend={bend}
          bounce={bounce}
          intensity={intensity}
          wordmark={wordmark}
        />
      </div>
      {event && <output>{event}</output>}
    </div>
  )
}
