# Social preview artwork

`anon-mato-og-master.png` is the full-resolution raster master generated with
the built-in image-generation tool. The exact prompt is in `og-prompt.txt`;
generation is stochastic, so reusing the prompt produces a variation.

Style references inspected on the authoring Mac:
`/Users/gigi/Sync/NoSolutions-Video/episodes/40-the-first-nostr-apps/01-your-key-your-world/project/v01/assets/scene-01.png`
and `scene-05.png`, alongside that project's `art-brief.json` and `prompts.json`.
They informed the pencil/watercolor treatment; this is a new landscape composition.

The title follows the game's lowercase monospace branding. The map is a flat
overhead hex grid with white fog, muted terrain washes and a warm explorer accent.

Reproduce the optimized 1200 × 630 JPEG from the master using ImageMagick:

```sh
magick art/social/anon-mato-og-master.png -resize '1200x630^' -gravity center -extent 1200x630 -colorspace sRGB -strip -sampling-factor 4:4:4 -interlace Plane -quality 88 social/anon-mato-og-v1.jpg
```

`tools/build-web.mjs` copies `social/` into the deployed site. The master and this
prompt stay in the repository and are not part of the public build. Metadata in
`index.html` uses the canonical absolute image URL on `https://anon.dergigi.com/`.
When replacing the preview, use a new versioned filename to avoid stale social caches.
