import { test, expect } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

test("per-room lights, five range inputs, stored look and power", async ({ page }) => {
  const panel = page.locator(".fg-lightconsole")
  const levels = panel.locator(".bank input")
  await expect(levels).toHaveCount(5)
  await panel.getByText("Read", { exact: true }).click()
  await expect(levels.first()).toHaveValue("82")
  const kelvin = panel.getByLabel("Light temperature")
  await expect(kelvin).toHaveValue("5100")
  await levels.first().press("End")
  await kelvin.press("Home")
  await panel.getByLabel("Save look").click()
  await panel.getByText("Night", { exact: true }).click()
  await panel.getByLabel("Recall look").click()
  await expect(levels.first()).toHaveValue("100")
  await expect(kelvin).toHaveValue("2200")
  const power = panel.getByLabel("All lamps")
  await power.click()
  await expect(levels.first()).toHaveValue("0")
  await expect(panel.locator("strong").first()).toHaveText("0%")
  await power.click()
  await expect(panel.locator("strong").first()).toHaveText("100%")
  await panel.getByLabel("Change room", { exact: false }).click()
  await expect(panel.getByLabel("Recall look")).toBeDisabled()
})

test("all voice modes focus, animate, and respect reduced motion", async ({ page }) => {
  await page.getByRole("button", { name: "Voice Atlas", exact: true }).click()
  const voice = page.locator("dialog .fg-voiceatlas")
  await expect(voice.locator("canvas")).toHaveCount(8)
  for (const name of [
    "Listening",
    "Thinking",
    "Speaking",
    "Recording",
    "Connecting",
    "Transcribing",
    "Filtering",
    "Sending",
  ]) {
    const mode = voice.getByRole("button", { name, exact: true })
    await mode.click()
    await expect(voice.locator("canvas")).toHaveCount(1)
    const snapshot = () =>
      mode.locator("canvas").evaluate((el) => (el as HTMLCanvasElement).toDataURL())
    const start = await snapshot()
    await expect.poll(snapshot).not.toEqual(start)
    await mode.click()
  }
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.waitForTimeout(300)
  const capture = () =>
    voice
      .locator("canvas")
      .evaluateAll((nodes) => nodes.map((n) => (n as HTMLCanvasElement).toDataURL()))
  const still = await capture()
  await page.waitForTimeout(160)
  expect(await capture()).toEqual(still)
})
test("folder browser, temperature, audio and moving notch", async ({ page }) => {
  const album = page.locator(".fg-foliostack")
  await album.getByLabel("Pacific folder").click()
  await album.getByLabel("Pacific print 3").click()
  const initial = await album.locator(".full img").getAttribute("src")
  await album.getByLabel("Next photograph").click()
  await expect(album.locator(".full img")).not.toHaveAttribute("src", initial!)
  await page.keyboard.press("Escape")
  await expect(album.locator(".full")).toHaveCount(0)
  const mixer = page.locator(".fg-rakedsound")
  await mixer.getByLabel("Play soundscape").click()
  await mixer.getByLabel("Next soundscape").click()
  await expect(mixer.locator("strong")).toHaveText("Quiet rain")
  await mixer.getByLabel("Garden volume").press("Home")
  await mixer.getByLabel("Pause soundscape").click()
  const frost = page.locator(".fg-frosttrace")
  await frost.getByLabel("Forecast hour").fill("14")
  await expect(frost.locator("canvas")).toHaveCSS("opacity", "0")
  await frost.getByLabel("Change temperature unit").click()
  await expect(frost.locator("button")).toContainText("50°")
  const rail = page.locator(".fg-morphrail")
  await rail.getByLabel("Projects").click()
  await rail.getByLabel("Fold workspace rail").click()
  await expect(rail.getByLabel("Projects")).toHaveAttribute("aria-pressed", "true")
})
test("touch a fluted print and trigger particle steps", async ({ browser }) => {
  const mobile = await browser.newPage({
    viewport: { width: 360, height: 800 },
    hasTouch: true,
    isMobile: true,
  })
  try {
    await mobile.goto("/")
    const reed = mobile.locator(".fg-reedglass button")
    await reed.tap()
    await expect(reed).toHaveAttribute("aria-label", /Forest/)
    const relay = mobile.locator(".fg-particlerelay")
    await relay.getByText("Scan", { exact: true }).tap()
    await expect(relay.getByText("Scan", { exact: true })).toHaveAttribute("aria-pressed", "true")
    await relay.getByLabel("Run sequence").tap()
    await expect(relay.getByText("Scan", { exact: true })).toHaveAttribute("aria-pressed", "true", {
      timeout: 5000,
    })
    await relay.getByLabel("Pause sequence").tap()
  } finally {
    await mobile.close()
  }
})
