import { test, expect } from "@playwright/test"
import { pathToFileURL } from "node:url"
import { existsSync } from "node:fs"

test.use({ hasTouch: true, isMobile: true, viewport: { width: 375, height: 812 } })
test("touch navigation, photo swipe and phone sheet", async ({ page }) => {
  await page.goto("/")
  await page.locator(".fg-orbitdock button").nth(2).tap()
  await expect(page.locator(".fg-orbitdock button").nth(2)).toHaveAttribute("aria-pressed", "true")
  const photo = page.locator(".fg-photostack button")
  await photo.scrollIntoViewIfNeeded()
  const box = (await photo.boundingBox())!
  const session = await page.context().newCDPSession(page)
  const point = { x: box.x + 38, y: box.y + 60 }
  await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [point] })
  await session.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ ...point, x: point.x + 95 }],
  })
  await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
  await expect(photo.locator("img").last()).toHaveAttribute("data-depth", "0")
  await photo.evaluate(async (node) => {
    await Promise.all(node.getAnimations({ subtree: true }).map((animation) => animation.finished))
  })
  await page.locator(".title").first().tap()
  await expect(page.locator("dialog")).toBeVisible()
  await page.locator("dialog").getByLabel("Close", { exact: true }).tap()
  await expect(page.locator("dialog")).toHaveCount(0)
})

test("standalone HTML renders without network", async ({ page }) => {
  const file = "dist/Fragma UI.html"
  test.skip(!existsSync(file), "Run npm run offline first")
  await page.context().setOffline(true)
  await page.goto(pathToFileURL(file).href)
  await expect(page.locator("article")).toHaveCount(18)
  expect(
    await page.locator("img").evaluateAll((imgs) => imgs.every((img) => img.naturalWidth > 0)),
  ).toBe(true)
  await page.locator(".source").nth(1).tap()
  await expect(page.locator("pre")).toContainText("images.unsplash.com")
})
