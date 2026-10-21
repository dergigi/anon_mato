// Package the game and its linked workshop pages for static hosting.
import { cpSync, mkdirSync, rmSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { join } from "node:path"

const root = fileURLToPath(new URL("..", import.meta.url))
const out = join(root, "dist")
const files = [
  "index.html", "metadata.json", "guide.html", "styles.html", "world.html",
  "VISION.md", "fonts", "lib", "social", "lab/animate.html", "lab/bench.css",
  "lab/bench.js", "lab/animations.js", "lab/menu-scene.js",
]

rmSync(out, { recursive: true, force: true })
for (const file of files) {
  const dest = join(out, file)
  mkdirSync(join(dest, ".."), { recursive: true })
  cpSync(join(root, file), dest, { recursive: true })
}
console.log("Built static site in dist/")
