# Remotion · 三条口播时间轴

**简体中文** · [English](README.en.md) · [项目详情](https://a279679426.github.io/remotion-composition-experiments.html)

## 怎么在 Remotion 里对齐字幕时间点和图形动效？

把三组字幕时间点与画面组件组合成独立构图，检查字幕、图形和讲述节奏是否同步。

## 快速开始

安装 Node.js 依赖后，在 Remotion Studio 中查看构图。完整预览需要另配原片和音效。

```sh
npm install
npm run studio
```

打开 first 构图。对照 `public/data/first.cues.json` 和 `src/scenes/sceneData.ts`，检查一条字幕的时间与图形出现的时刻。

## 使用说明

用 esbuild 打包了 src/index.ts 与本地模块。第三方依赖单独处理，未验证媒体加载与整片导出。

用自己的素材替换 mediaFile 所指路径，并检查 `public/sfx/` 中的音效文件。缺少媒体时播放器可能报错。

## 相关文件

[src/Root.tsx](src/Root.tsx) · [src/EditorialVideo.tsx](src/EditorialVideo.tsx) · [src/scenes/sceneData.ts](src/scenes/sceneData.ts) · [public/data/first.cues.json](public/data/first.cues.json)
