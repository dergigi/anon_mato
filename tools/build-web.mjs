// Package the game and its linked workshop pages for static hosting.
import { cpSync, mkdirSync, rmSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { join } from "node:path"

const root = fileURLToPath(new URL("..", import.meta.url))
const out = join(root, "dist")
// Use upstream's dependency walker so new pages and runtime assets ship too.
await import("./build-napp.mjs")
const files = ["social", "VISION.md"]

rmSync(out, { recursive: true, force: true })
cpSync(join(root, "napp"), out, { recursive: true })
for (const file of files) {
  const dest = join(out, file)
  mkdirSync(join(dest, ".."), { recursive: true })
  cpSync(join(root, file), dest, { recursive: true })
}
console.log("Built static site in dist/")
