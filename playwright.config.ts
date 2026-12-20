import { defineConfig } from "@playwright/test"
export default defineConfig({
  testDir: "tests",
  workers: 2,
  use: {
    baseURL: "http://127.0.0.1:5175",
    channel: process.env.CHROME_CHANNEL || undefined,
    permissions: ["clipboard-read", "clipboard-write"],
  },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 5175 --strictPort",
    url: "http://127.0.0.1:5175",
  },
})
