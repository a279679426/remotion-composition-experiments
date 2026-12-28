# Remotion Editorial Compositions

[简体中文](README.md) · **English** · [Project details](https://a279679426.github.io/en/remotion-composition-experiments.html)

## How do I synchronize captions and motion graphics in Remotion?

Combine three sets of timed captions with reusable graphics. Inspect how overlays and captions align with speech in each composition.

## Quick start

Install the Node.js dependencies and open Remotion Studio. Full playback requires your own source clips and effects.

```sh
npm install
npm run studio
```

Open the first composition. Compare `public/data/first.cues.json` with `src/scenes/sceneData.ts` to check when a graphic enters relative to its caption.

## Usage notes

Bundled src/index.ts and its local imports with esbuild. Third-party packages were external. Media loading and full rendering remain untested.

Supply footage at the mediaFile paths and check effects under `public/sfx/`. Missing files may cause playback errors.

## Files and resources

[src/Root.tsx](src/Root.tsx) · [src/EditorialVideo.tsx](src/EditorialVideo.tsx) · [src/scenes/sceneData.ts](src/scenes/sceneData.ts) · [public/data/first.cues.json](public/data/first.cues.json)
