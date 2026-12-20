# Fragma UI

Interactive React components with copyable TypeScript, scoped CSS and integration prompts. The gallery includes 24 examples across Motion & VFX, navigation, headers, sidebars, footers, cards and buttons. Sliding Tabs also includes a Rust implementation for Dioxus 0.7.

## Motion & VFX

Try the pulse switch in Flux Orb, flip the Prism Pass, swipe through Slice Gallery, pick an action in Spring Menu, trigger Warp Drive or switch time formats in Flip Clock. These components fill their parent. For a standalone demo wrap one in a container with a height of 280px or more. The examples respect the system reduced-motion setting. The canvases and clock suspend updates while offscreen or when the tab is hidden.

## Local development

Use Node.js 22.12+ or 24 and npm.

```sh
npm ci
npm run dev
```

Select a component name for the full preview or use the code icon to open the source. Press `/` to search. Switch between English and Vietnamese in the top bar. Saved items and preferences are local to the browser.

## Build and verify

```sh
npm run build
npm run offline
npx playwright install chromium
npm test
```

The site builds into `dist/`. Run the offline command **after** the regular build to create `dist/Fragma UI.html`. Open that file directly for a standalone preview. To test using an existing Chrome installation in PowerShell, set `$env:CHROME_CHANNEL = "chrome"` before running the tests.

The Rust example can be checked separately with `cargo check --manifest-path rust/Cargo.toml`. Import the component into a Dioxus app and pass an `on_change` handler that accepts a String.

## Components

Each example in `src/pieces/` includes its styles. The gallery imports that file both as a React component and as source text. Add the component name, category and prompt instructions to `src/catalog.ts` and update the name mapping in the gallery test when adding a sample.

The gallery intercepts example links and displays their targets. Replace placeholder routes, contact details, sample data and callbacks when integrating a component. The copied Photo Stack and Slice Gallery code references Unsplash URLs so it can run outside this repository. The gallery uses local WebP copies for offline previews.

## Assets

Inter is distributed through Fontsource. Icons are provided by Lucide. Preview photos are from Unsplash.

- [Lake](https://images.unsplash.com/photo-1470770841072-f978cf4d019e)
- [Beach](https://images.unsplash.com/photo-1507525428034-b723cf961d3e)
- [Desert](https://images.unsplash.com/photo-1500534314209-a25ddb2bd429)
- [Sunrise](https://images.unsplash.com/photo-1470252649378-9c29740c9fa8)
- [Mountain](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b)
