# Virtual Art Gallery — Immersive Digital Experience

A browser-based 3D contemporary art exhibition by **Z3 Connect**. Plain `index.html`, `styles.css`, `script.js` + Three.js (CDN). No build step — deploy the folder to Vercel/Cloudflare/static hosting as-is.

## Experience
- **Exact layout:** one entrance, a narrow gently-curved single-path corridor (segment-built walls/floor/ceiling along a curved spline), artworks on both walls, a closed endpoint with a large statement piece, then turn around and return along the same path. No side rooms, shortcuts or extra exits.
- **21 sample artworks** with unique procedurally painted canvas textures (abstract, expressionist, minimalist, geometric, portrait, surrealist, textured, mixed-media, monochrome, illustration, sculptural relief, conceptual), detailed frames, mounts, brass picture lights and wall labels.
- **First-person walk:** 1.65 m eye height, WASD/arrows, drag-look, mobile joystick, corridor collision clamping, subtle head-bob.
- **Artwork interaction:** click/tap or proximity prompt → panel with title/artist/style/medium/year/description/inspiration/interpretation/curator's note, Expand with zoom (buttons/wheel/pinch) + pan, Artist Profile with their other works, Audio Guide (speech synthesis, manual only).
- **Guided tour:** camera glides along the curve, stops at 8 highlighted works with captions; pause/resume/next/exit.
- **UI:** editorial opening screen, Explore Artworks grid with style filters (click walks you to the piece), top bar (sound/exit/quality), bottom progress + prev/next artwork + tour toggle, ambient sound toggle (off by default), loading indicator.
- **Performance:** adaptive quality (FPS-based pixel-ratio/shadow scaling, Auto/High/Low), soft shadows, fake light cones + few real lights, no heavy assets — everything procedural.

## Replacing sample content
All artwork/artist data lives in the `ARTISTS` / `ARTWORKS` arrays at the top of `script.js` (id, title, artist, style, medium, year, description, inspiration, interpretation, details, curator note, side/slot). Artists and works are fictional sample content, clearly labelled in the UI. To use real client artwork, swap the data and replace `paintArtwork()` textures with image textures loaded from your asset URLs.

## Run locally
```sh
python3 -m http.server 8000
# open http://localhost:8000
```
Requires internet for Three.js and Google Fonts CDNs.

## Realism upgrade (2026-12-22)
- **Real artwork:** 21 public-domain masterpieces (Van Gogh, Monet, Seurat, Klimt, Munch, Hokusai, Vermeer, Leonardo, Rembrandt, Turner, Degas, Renoir, Cézanne, Gauguin, Toulouse-Lautrec, Franz Marc, Mondrian, Malevich, Rousseau, Botticelli) as optimized ~1000px JPGs in `assets/art/art-01.jpg`…`art-21.jpg`, reproductions via Wikimedia Commons (public domain), real title/artist/year/medium/style metadata in `ARTWORKS`. Sample exhibition hang; lazy-loaded nearest-first, aspect-correct framing, canvas-weave bump.
- **Environment:** Poly Haven CC0 PBR textures (`white_plaster_02` walls, `marble_01` polished floor — diffuse/roughness/normal in `assets/textures/`) and CC0 HDRI `sculpture_exhibition` 1k (`assets/env/gallery_1k.hdr`) via PMREM for reflections; PCFSoft 2048 shadows following the visitor; gilt/black-metal/wood frame materials; crisp 512px wall labels.
