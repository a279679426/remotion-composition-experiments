import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Beat, LayoutMode, VIDEO_PLANS } from "./scenes/sceneData";
import { GraphicView } from "./components/Graphics";
import { FPS, HEIGHT, THEME, WIDTH } from "./theme";

export interface CueItem {
  from: number;
  to: number;
  text: string;
}

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
  radius: number;
}

const LAYOUT_RECTS: Record<LayoutMode, Rect> = {
  full: { left: 0, top: 0, width: WIDTH, height: HEIGHT, radius: 0 },
  split: { left: 54, top: 88, width: WIDTH - 108, height: 610, radius: 34 },
  "graphic-pip": { left: WIDTH - 294, top: 96, width: 240, height: 240, radius: 120 },
};

function lerpRect(a: Rect, b: Rect, t: number): Rect {
  return {
    left: interpolate(t, [0, 1], [a.left, b.left]),
    top: interpolate(t, [0, 1], [a.top, b.top]),
    width: interpolate(t, [0, 1], [a.width, b.width]),
    height: interpolate(t, [0, 1], [a.height, b.height]),
    radius: interpolate(t, [0, 1], [a.radius, b.radius]),
  };
}

export const EditorialVideo: React.FC<{
  videoId: "first" | "sales" | "claims";
  cues: CueItem[];
}> = ({ videoId, cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const plan = VIDEO_PLANS[videoId];
  const nowSec = frame / fps;
  const nowMs = nowSec * 1000;

  // Find active beat and previous beat for smooth layout morphing
  let beatIdx = plan.beats.findIndex((b) => nowSec >= b.start && nowSec < b.end);
  if (beatIdx === -1) beatIdx = plan.beats.length - 1;
  const beat: Beat = plan.beats[beatIdx];
  const prevBeat: Beat | null = beatIdx > 0 ? plan.beats[beatIdx - 1] : null;
  const localFrame = Math.max(0, frame - Math.round(beat.start * fps));

  const transT =
    prevBeat && prevBeat.layout !== beat.layout
      ? spring({
          fps,
          frame: localFrame,
          config: { damping: 20, stiffness: 150, mass: 0.9 },
        })
      : 1;

  const fromRect = prevBeat ? LAYOUT_RECTS[prevBeat.layout] : LAYOUT_RECTS[beat.layout];
  const toRect = LAYOUT_RECTS[beat.layout];
  const camRect = lerpRect(fromRect, toRect, transT);

  // Smooth crop tuning between full-screen and docked card/pip
  const isFullNow = beat.layout === "full";
  const wasFull = prevBeat ? prevBeat.layout === "full" : isFullNow;
  const fullFactor =
    isFullNow && wasFull
      ? 1
      : !isFullNow && !wasFull
      ? 0
      : isFullNow
      ? transT
      : 1 - transT;

  const isPipNow = beat.layout === "graphic-pip";
  const pipBoost = isPipNow ? 0.22 : 0;
  const cropScale =
    interpolate(fullFactor, [0, 1], [plan.cardCrop.scale, plan.fullCrop.scale]) + pipBoost;
  const cropOffsetX = interpolate(fullFactor, [0, 1], [plan.cardCrop.offsetX, plan.fullCrop.offsetX]);
  const cropOffsetY =
    interpolate(fullFactor, [0, 1], [plan.cardCrop.offsetY, plan.fullCrop.offsetY]) +
    (isPipNow ? -1 : 0);

  // Active subtitle cue
  const activeCue = cues.find((c) => nowMs >= c.from && nowMs <= c.to);

  // Progress bar across top
  const totalFrames = Math.round(plan.durationSec * fps);
  const overallProgress = Math.min(1, frame / Math.max(1, totalFrames));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: THEME.fontSans,
        overflow: "hidden",
      }}
    >
      {/* Subtle warm editorial dot-grid paper background */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(23, 23, 27, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "30px 30px",
          opacity: 1 - fullFactor * 0.9,
        }}
      />

      {/* Top progress hairline */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${overallProgress * 100}%`,
          height: 8,
          background: THEME.accent,
          zIndex: 60,
        }}
      />

      {/* Editorial header bar when in split or graphic-pip mode */}
      {fullFactor < 0.95 && (
        <div
          style={{
            position: "absolute",
            top: 26,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: 1 - fullFactor,
            zIndex: 40,
          }}
        >
          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: THEME.inkMuted,
              letterSpacing: 1.5,
            }}
          >
            {plan.title}
          </span>
          <span
            style={{
              fontSize: 20,
              fontFamily: THEME.fontMono,
              fontWeight: 700,
              color: THEME.accent,
            }}
          >
            {String(Math.floor(nowSec / 60)).padStart(2, "0")}:
            {String(Math.floor(nowSec % 60)).padStart(2, "0")}
          </span>
        </div>
      )}

      {/* Lower / Full editorial graphic layer (rendered underneath PiP in graphic-pip mode) */}
      {beat.layout !== "full" && (
        <div
          style={{
            position: "absolute",
            left: 54,
            right: 54,
            top: beat.layout === "split" ? 732 : 250,
            bottom: 245,
            display: "flex",
            alignItems: beat.layout === "split" ? "flex-start" : "center",
            justifyContent: "center",
            zIndex: 20,
          }}
        >
          <GraphicView
            spec={beat.graphic}
            localFrame={localFrame}
            fullMode={beat.layout === "graphic-pip"}
          />
        </div>
      )}

      {/* Single continuous real-time presenter video (smoothly morphs between full, split card, and circular PiP) */}
      <div
        style={{
          position: "absolute",
          left: camRect.left,
          top: camRect.top,
          width: camRect.width,
          height: camRect.height,
          borderRadius: camRect.radius,
          overflow: "hidden",
          boxShadow:
            fullFactor < 0.95
              ? "0 20px 50px rgba(23, 23, 27, 0.22)"
              : "none",
          border:
            fullFactor < 0.95
              ? `4px solid ${beat.layout === "graphic-pip" ? THEME.accent : "#FFFFFF"}`
              : "none",
          zIndex: beat.layout === "graphic-pip" ? 45 : 15,
          backgroundColor: "#111",
        }}
      >
        <OffthreadVideo
          src={staticFile(plan.mediaFile)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: plan.isLandscapeSource ? "56% 24%" : "50% 24%",
            transform: `scale(${cropScale}) translate(${cropOffsetX}%, ${cropOffsetY}%)`,
            transformOrigin: "center center",
          }}
        />
        {/* Subtle bottom vignette in full-screen mode so subtitles pop cleanly */}
        {fullFactor > 0.2 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 460,
              background:
                "linear-gradient(to top, rgba(16,16,20,0.82) 0%, rgba(16,16,20,0.35) 55%, transparent 100%)",
              opacity: fullFactor,
              pointerEvents: "none",
            }}
          />
        )}
      </div>

      {/* Full-screen mode kinetic overlay (hooks / CTA stamps) */}
      {beat.layout === "full" && (
        <div style={{ position: "absolute", inset: 0, zIndex: 35, pointerEvents: "none" }}>
          <GraphicView spec={beat.graphic} localFrame={localFrame} />
        </div>
      )}

      {/* Clean high-contrast lower-third subtitles */}
      {activeCue && (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 112,
            display: "flex",
            justifyContent: "center",
            zIndex: 55,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background:
                fullFactor > 0.5
                  ? "rgba(18, 18, 22, 0.78)"
                  : "rgba(23, 23, 27, 0.92)",
              color: "#FFFFFF",
              padding: "16px 30px",
              borderRadius: 20,
              fontSize: 40,
              fontWeight: 800,
              lineHeight: 1.35,
              textAlign: "center",
              maxWidth: 940,
              boxShadow: "0 10px 30px rgba(0,0,0,0.22)",
              letterSpacing: 0.5,
            }}
          >
            {activeCue.text}
          </div>
        </div>
      )}

      {/* Subtle beat transition SFX */}
      {plan.beats.map((b) =>
        b.sfx ? (
          <Sequence
            key={`sfx-${b.id}`}
            from={Math.max(0, Math.round(b.start * FPS))}
            durationInFrames={15}
          >
            <Audio src={staticFile(`sfx/${b.sfx}.wav`)} volume={0.24} />
          </Sequence>
        ) : null
      )}
    </AbsoluteFill>
  );
};
