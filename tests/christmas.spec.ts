import { test, expect } from "@playwright/test"
import { visitPreviews } from "./visit"
test("Christmas filter, replay, calendar, lights, cocoa and unsent greeting", async ({ page }) => {
  await page.goto("/?theme=christmas")
  await expect(page.locator("article")).toHaveCount(6)
  await visitPreviews(page)
  const globe = page.locator(".fg-snowglobe")
  await globe.getByText("Shake snow").click()
  await expect(globe.locator(".drift")).toHaveCSS("animation-name", "fgSwirl")
  await globe.getByText("Shake again").click()
  const gift = page.locator(".fg-velvetparcel button")
  await gift.press("Enter")
  await expect(gift).toHaveAttribute("aria-expanded", "true")
  await gift.press("Space")
  await expect(gift).toHaveAttribute("aria-expanded", "false")
  const fir = page.locator(".fg-firlights")
  await fir.getByText("Frost").click()
  await expect(fir.getByText("Frost")).toHaveAttribute("aria-pressed", "true")
  const advent = page.locator(".fg-adventhouse")
  await advent.getByText("Reset").click()
  for (const btn of await advent.locator(".doors button").all()) await btn.click()
  await expect(advent.getByRole("status")).toHaveText("Merry Christmas!")
  await page.getByRole("switch", { name: "Warm cocoa" }).click()
  await expect(page.getByRole("switch", { name: "Warm cocoa" })).toBeChecked()
  const mail = page.locator(".fg-polarpost")
  await mail.locator("input").fill("   ")
  await expect(mail.locator("button")).toBeDisabled()
  await mail.locator("input").fill("Giáng sinh vui vẻ!")
  await mail.locator("button").click()
  await expect(mail.getByRole("status")).toContainText("local demo")
  await expect(mail.locator("input")).toHaveAttribute("readonly", "")
  await page.locator(".locale").click()
  await page.locator(".themeFilters").getByText("Giáng sinh").click()
  await expect(page).toHaveURL(/\/$/)
  for (const q of ["noel", "giang sinh", "xmas"]) {
    await page.locator(".search input").fill(q)
    await expect(page.locator("article")).toHaveCount(6)
  }
})
test("Project links and keyboard navigation on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.goto("/")
  await page.locator(".locale").click()
  await expect(page.locator(".repoLink")).toHaveAttribute(
    "href",
    "https://github.com/minh-kendo25/Fragma-UI",
  )
  await page.getByRole("button", { name: "Giới thiệu" }).click()
  const panel = page.locator(".projectInfo")
  await expect(panel).toBeVisible()
  await expect(panel.locator("h3")).toHaveText("Pham Hoang Bao Minh")
  await expect(panel.getByText("The Ocean Dev")).toHaveAttribute("href", "https://theoceandev.com/")
  await expect(panel.getByText("Hồ sơ GitHub")).toHaveAttribute(
    "href",
    "https://github.com/minh-kendo25",
  )
  expect(await panel.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
  await page.keyboard.press("Escape")
  await expect(panel).toHaveCount(0)
  await page.locator(".themeFilters").getByText("Giáng sinh").click()
  await expect(page).toHaveURL(/theme=christmas/)
  for (const card of await page.locator("article").all()) {
    const name = await card.locator(".title").innerText()
    await card.locator(".title").click()
    await page.locator("dialog .tools button").nth(1).click()
    await expect(page.locator("dialog pre")).toContainText(
      "export default function " + name.replaceAll(" ", ""),
    )
    await page.locator("dialog .tools button").nth(2).click()
    await expect(page.locator("dialog pre")).toContainText(name)
    await page.keyboard.press("Escape")
    await expect(page).toHaveURL(/theme=christmas$/)
  }
})
