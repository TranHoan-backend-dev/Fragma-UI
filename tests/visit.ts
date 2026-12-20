import { expect, type Page } from "@playwright/test"

// Scroll through the requested previews so tests can address their inner controls.
export async function visitPreviews(page: Page, first?: string, last?: string) {
  const cards = page.locator("article[data-piece]")
  await cards.first().waitFor()
  const ids = await cards.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-piece")),
  )
  const start = first ? ids.indexOf(first) : 0,
    end = last ? ids.indexOf(last) : ids.length - 1
  expect(start).toBeGreaterThanOrEqual(0)
  expect(end).toBeGreaterThanOrEqual(start)
  const selected = ids.slice(start, end + 1)
  await cards.evaluateAll(async (nodes, ids) => {
    let bottom = 0
    for (const node of nodes) {
      if (!ids.includes(node.getAttribute("data-piece"))) continue
      const y = node.getBoundingClientRect().top + scrollY
      if (y < bottom) continue
      node.scrollIntoView({ block: "start", behavior: "instant" })
      bottom = scrollY + innerHeight
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    }
    scrollTo({ top: 0, behavior: "instant" })
  }, selected)
  await expect(
    page.locator(selected.map((id) => 'article[data-piece="' + id + '"] .demo > div').join(",")),
  ).toHaveCount(selected.length)
}
