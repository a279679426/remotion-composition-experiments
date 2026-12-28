import React from "react";
import { Composition } from "remotion";
import { EditorialVideo, CueItem } from "./EditorialVideo";
import { VIDEO_PLANS } from "./scenes/sceneData";
import { FPS, HEIGHT, WIDTH } from "./theme";
import firstCues from "../public/data/first.cues.json";
import salesCues from "../public/data/sales.cues.json";
import claimsCues from "../public/data/claims.cues.json";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="first"
        component={EditorialVideo}
        durationInFrames={Math.ceil(VIDEO_PLANS.first.durationSec * FPS)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          videoId: "first" as const,
          cues: firstCues as CueItem[],
        }}
      />
      <Composition
        id="sales"
        component={EditorialVideo}
        durationInFrames={Math.ceil(VIDEO_PLANS.sales.durationSec * FPS)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          videoId: "sales" as const,
          cues: salesCues as CueItem[],
        }}
      />
      <Composition
        id="claims"
        component={EditorialVideo}
        durationInFrames={Math.ceil(VIDEO_PLANS.claims.durationSec * FPS)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          videoId: "claims" as const,
          cues: claimsCues as CueItem[],
        }}
      />
    </>
  );
};
