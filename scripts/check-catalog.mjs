import { readFileSync, readdirSync } from "node:fs"
import assert from "node:assert/strict"

const read = (file) => readFileSync(file, "utf8")
const registry = JSON.parse(read("src/registry.json"))
const taxonomy = JSON.parse(read("src/taxonomy.json"))
const { name, version } = JSON.parse(read("package.json"))
const lock = JSON.parse(read("package-lock.json"))
const readme = read("README.md")
assert.equal(lock.version, version, "Stale lockfile version")
assert.equal(lock.packages[""].version, version, "Stale root package in lockfile")
assert.equal(
  readme.match(/^(\d+) interactive interface examples/m)?.[1],
  String(registry.length),
  "Update the README count",
)
assert.deepEqual(
  readme.match(/fragma-ui-[\w.-]+\.tgz/g),
  [name + "-" + version + ".tgz"],
  "Update the README CLI archive",
)
assert.equal(readme.match(/^## RC(\d+) /m)?.[1], version.split("-rc.")[1], "Update release heading")
assert.deepEqual(
  registry.map((p) => p.id + ".tsx").sort(),
  readdirSync("src/pieces")
    .filter((f) => f.endsWith(".tsx"))
    .sort(),
  "Registry and React files differ",
)
const slugs = new Set()
for (const p of registry) {
  assert(Object.hasOwn(taxonomy.parts, p.part), "Missing UI part for " + p.id)
  assert.equal(taxonomy.kinds[p.kind]?.part, p.part, "Wrong component type for " + p.id)
  assert(
    Array.isArray(p.themes) && p.themes.length && new Set(p.themes).size === p.themes.length,
    "Invalid themes for " + p.id,
  )
  for (const theme of p.themes)
    assert(Object.hasOwn(taxonomy.themes, theme), "Unknown theme for " + p.id)
  const slug = p.name.toLowerCase().replaceAll(" ", "-")
  assert(!slugs.has(slug), "Duplicate link " + slug)
  slugs.add(slug)
  const src = read("src/pieces/" + p.id + ".tsx")
  assert.equal(
    !!p.webgl,
    /<Surface\b|getContext\(["']webgl/.test(src),
    "Check WebGL flag for " + p.id,
  )
  if (p.cssOnly)
    assert(
      !/\bon[A-Z]\w*=|\buse[A-Z]\w*\(|addEventListener|<Surface\b/.test(src),
      "Check CSS effects flag for " + p.id,
    )
  if (p.rust !== undefined) {
    assert.match(p.rust, /^[a-z][a-z0-9_]*\.rs$/)
    assert.match(read("rust/src/" + p.rust), /pub fn /)
  }
}
console.log(registry.length + " components · " + version)
