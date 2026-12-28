import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GraphicSpec } from "../scenes/sceneData";
import { THEME } from "../theme";

const cardStyle: React.CSSProperties = {
  background: THEME.card,
  borderRadius: 28,
  border: `2px solid ${THEME.border}`,
  boxShadow: "0 18px 42px rgba(23, 23, 27, 0.08)",
  padding: "34px 36px",
  width: "100%",
  boxSizing: "border-box",
};

const pillStyle = (bg: string, color: string): React.CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  padding: "8px 18px",
  borderRadius: 999,
  background: bg,
  color,
  fontSize: 22,
  fontWeight: 700,
  letterSpacing: 1,
});

export const GraphicView: React.FC<{
  spec: GraphicSpec;
  localFrame: number;
  fullMode?: boolean;
}> = ({ spec, localFrame, fullMode }) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    fps,
    frame: Math.max(0, localFrame - 4),
    config: { damping: 18, stiffness: 150, mass: 0.9 },
  });

  const fadeUp = (delayFrames: number): React.CSSProperties => {
    const p = spring({
      fps,
      frame: Math.max(0, localFrame - delayFrames),
      config: { damping: 18, stiffness: 170 },
    });
    return {
      opacity: interpolate(p, [0, 1], [0, 1]),
      transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px) scale(${interpolate(p, [0, 1], [0.96, 1])})`,
    };
  };

  switch (spec.kind) {
    case "hook": {
      const accentColor = spec.accent === "cobalt" ? THEME.cobalt : THEME.accent;
      return (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            top: 130,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 18,
            ...fadeUp(4),
          }}
        >
          <div
            style={{
              ...pillStyle(accentColor, "#FFFFFF"),
              boxShadow: "0 10px 26px rgba(0,0,0,0.22)",
            }}
          >
            {spec.badge}
          </div>
          <div
            style={{
              background: "rgba(246, 243, 236, 0.94)",
              backdropFilter: "blur(12px)",
              padding: "24px 30px",
              borderRadius: 24,
              borderLeft: `10px solid ${accentColor}`,
              boxShadow: "0 18px 44px rgba(0,0,0,0.24)",
            }}
          >
            <div
              style={{
                fontSize: 52,
                fontWeight: 900,
                color: THEME.ink,
                lineHeight: 1.2,
                letterSpacing: -0.5,
              }}
            >
              {spec.title}
            </div>
            {spec.subtitle && (
              <div
                style={{
                  marginTop: 10,
                  fontSize: 30,
                  fontWeight: 600,
                  color: THEME.inkMuted,
                }}
              >
                {spec.subtitle}
              </div>
            )}
          </div>
        </div>
      );
    }

    case "cta-stamp": {
      const stampP = spring({
        fps,
        frame: Math.max(0, localFrame - 8),
        config: { damping: 14, stiffness: 200 },
      });
      return (
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            top: 150,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 18,
            opacity: stampP,
            transform: `scale(${interpolate(stampP, [0, 1], [1.18, 1])})`,
          }}
        >
          <div style={pillStyle(THEME.accent, "#FFF")}>{spec.kicker}</div>
          <div
            style={{
              background: "rgba(23, 23, 27, 0.9)",
              color: "#FFF",
              padding: "28px 40px",
              borderRadius: 28,
              border: `3px solid ${THEME.accent}`,
              boxShadow: "0 22px 54px rgba(0,0,0,0.34)",
            }}
          >
            <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: 1 }}>
              {spec.headline}
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 28,
                color: "rgba(255,255,255,0.82)",
                fontWeight: 500,
              }}
            >
              {spec.subline}
            </div>
          </div>
        </div>
      );
    }

    case "timeline": {
      const progress = interpolate(localFrame, [10, 70], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const countVal = Math.max(1, Math.round(progress * Number(spec.metric || 5)));
      return (
        <div style={{ ...cardStyle, ...fadeUp(6) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={pillStyle(THEME.accentSoft, THEME.accent)}>
              {spec.fromLabel} → {spec.toLabel}
            </span>
            <span style={{ fontSize: 24, color: THEME.inkMuted, fontWeight: 600 }}>
              TIMELINE
            </span>
          </div>

          <div
            style={{
              marginTop: 28,
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              gap: 10,
            }}
          >
            <span
              style={{
                fontSize: 148,
                fontWeight: 900,
                color: THEME.accent,
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {countVal}
            </span>
            <span style={{ fontSize: 54, fontWeight: 800, color: THEME.ink }}>
              {spec.unit}
            </span>
          </div>

          <div
            style={{
              textAlign: "center",
              fontSize: 32,
              fontWeight: 700,
              color: THEME.ink,
              marginTop: 8,
              marginBottom: 34,
            }}
          >
            {spec.caption}
          </div>

          {/* Ruler bar */}
          <div style={{ position: "relative", paddingTop: 18 }}>
            <div
              style={{
                height: 12,
                borderRadius: 999,
                background: THEME.bgDeep,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progress * 100}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${THEME.cobalt}, ${THEME.accent})`,
                  borderRadius: 999,
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 18,
              }}
            >
              {spec.ticks.map((t, i) => {
                const active = progress >= i / Math.max(1, spec.ticks.length - 1);
                return (
                  <div
                    key={t}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: 999,
                        background: active ? THEME.accent : THEME.borderStrong,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 24,
                        fontWeight: active ? 800 : 500,
                        color: active ? THEME.ink : THEME.inkMuted,
                      }}
                    >
                      {t}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    case "checklist-strike": {
      return (
        <div style={{ ...cardStyle, ...fadeUp(5) }}>
          <div style={{ fontSize: 38, fontWeight: 900, color: THEME.ink }}>
            {spec.title}
          </div>
          <div style={{ fontSize: 24, color: THEME.inkMuted, marginTop: 6, marginBottom: 24 }}>
            {spec.subtitle}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {spec.items.map((item, idx) => {
              const df = Math.round(item.delaySec * fps);
              const itemP = spring({
                fps,
                frame: Math.max(0, localFrame - df),
                config: { damping: 16, stiffness: 180 },
              });
              const strikeW = interpolate(localFrame - df, [14, 28], [0, 100], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "20px 24px",
                    borderRadius: 18,
                    background: THEME.cardWarm,
                    border: `1.5px solid ${THEME.border}`,
                    opacity: itemP,
                    transform: `translateX(${interpolate(itemP, [0, 1], [-30, 0])}px)`,
                  }}
                >
                  <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 10,
                        background: strikeW > 50 ? THEME.accentSoft : THEME.bgDeep,
                        color: THEME.accent,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 22,
                        fontWeight: 900,
                      }}
                    >
                      {strikeW > 50 ? "✕" : idx + 1}
                    </div>
                    <div style={{ position: "relative", fontSize: 32, fontWeight: 700, color: THEME.ink }}>
                      {item.label}
                      <div
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "52%",
                          height: 4,
                          width: `${strikeW}%`,
                          background: THEME.accent,
                          borderRadius: 4,
                        }}
                      />
                    </div>
                  </div>
                  <span style={pillStyle(THEME.bgDeep, THEME.inkMuted)}>{item.tag}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    case "compare-two": {
      const leftTone = spec.left.tone === "bad" ? THEME.accent : THEME.inkMuted;
      const rightTone = spec.right.tone === "good" ? THEME.emerald : THEME.cobalt;
      return (
        <div style={{ ...cardStyle, ...fadeUp(5) }}>
          <div style={{ fontSize: 34, fontWeight: 900, color: THEME.ink, marginBottom: 24 }}>
            {spec.title}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {[
              { col: spec.left, color: leftTone, soft: THEME.accentSoft, d: 10 },
              { col: spec.right, color: rightTone, soft: spec.right.tone === "good" ? THEME.emeraldSoft : THEME.cobaltSoft, d: 24 },
            ].map(({ col, color, soft, d }, idx) => (
              <div
                key={idx}
                style={{
                  background: THEME.cardWarm,
                  borderRadius: 22,
                  padding: "24px 22px",
                  borderTop: `8px solid ${color}`,
                  borderLeft: `1.5px solid ${THEME.border}`,
                  borderRight: `1.5px solid ${THEME.border}`,
                  borderBottom: `1.5px solid ${THEME.border}`,
                  ...fadeUp(d),
                }}
              >
                <span style={pillStyle(soft, color)}>{col.tag}</span>
                <div style={{ fontSize: 32, fontWeight: 900, color: THEME.ink, marginTop: 16, marginBottom: 16 }}>
                  {col.heading}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {col.points.map((pt, pIdx) => (
                    <div key={pIdx} style={{ fontSize: 25, fontWeight: 600, color: THEME.inkMuted, lineHeight: 1.4 }}>
                      • {pt}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "timer": {
      const prog = interpolate(localFrame, [8, 95], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const r = 110;
      const circ = 2 * Math.PI * r;
      const curMin = Math.round(prog * spec.minutes);
      return (
        <div style={{ ...cardStyle, display: "flex", flexDirection: "column", alignItems: "center", ...fadeUp(6) }}>
          <span style={pillStyle(THEME.cobaltSoft, THEME.cobalt)}>{spec.title}</span>
          <div style={{ position: "relative", width: 260, height: 260, marginTop: 22 }}>
            <svg width={260} height={260} viewBox="0 0 260 260">
              <circle cx={130} cy={130} r={r} fill="none" stroke={THEME.bgDeep} strokeWidth={20} />
              <circle
                cx={130}
                cy={130}
                r={r}
                fill="none"
                stroke={THEME.accent}
                strokeWidth={20}
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - prog)}
                transform="rotate(-90 130 130)"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 78, fontWeight: 900, color: THEME.ink, lineHeight: 1 }}>
                {curMin}
              </span>
              <span style={{ fontSize: 26, fontWeight: 700, color: THEME.inkMuted }}>分钟</span>
            </div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: THEME.ink, marginTop: 18 }}>
            {spec.label}
          </div>
          <div style={{ fontSize: 24, color: THEME.inkMuted, marginTop: 8 }}>{spec.note}</div>
        </div>
      );
    }

    case "risk-meter": {
      return (
        <div style={{ ...cardStyle, ...fadeUp(6) }}>
          <div style={{ fontSize: 36, fontWeight: 900, color: THEME.ink, marginBottom: 24 }}>
            {spec.title}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div style={{ background: THEME.cobaltSoft, borderRadius: 20, padding: 24, ...fadeUp(12) }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: THEME.cobalt }}>{spec.leftTitle}</div>
              <div style={{ fontSize: 58, fontWeight: 900, color: THEME.ink, marginTop: 10 }}>
                {spec.leftVal}
              </div>
            </div>
            <div style={{ background: THEME.accentSoft, borderRadius: 20, padding: 24, ...fadeUp(24) }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: THEME.accent }}>{spec.rightTitle}</div>
              <div style={{ fontSize: 52, fontWeight: 900, color: THEME.accent, marginTop: 14 }}>
                {spec.rightVal}
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: 24,
              padding: "20px 24px",
              borderRadius: 16,
              background: THEME.ink,
              color: "#FFF",
              fontSize: 28,
              fontWeight: 700,
              textAlign: "center",
              ...fadeUp(34),
            }}
          >
            {spec.verdict}
          </div>
        </div>
      );
    }

    case "role-collapse": {
      const mergeP = spring({
        fps,
        frame: Math.max(0, localFrame - 34),
        config: { damping: 16, stiffness: 140 },
      });
      return (
        <div style={{ ...cardStyle, ...fadeUp(5) }}>
          <div style={{ fontSize: 36, fontWeight: 900, color: THEME.ink, marginBottom: 22 }}>
            {spec.title}
          </div>
          <span style={pillStyle(THEME.bgDeep, THEME.inkMuted)}>{spec.beforeTag}</span>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginTop: 16 }}>
            {spec.beforeRoles.map((r, i) => (
              <div
                key={r}
                style={{
                  background: THEME.cardWarm,
                  border: `2px solid ${THEME.borderStrong}`,
                  borderRadius: 18,
                  padding: "20px 14px",
                  textAlign: "center",
                  fontSize: 28,
                  fontWeight: 800,
                  color: THEME.ink,
                  ...fadeUp(10 + i * 8),
                }}
              >
                {r}
              </div>
            ))}
          </div>
          <div
            style={{
              textAlign: "center",
              fontSize: 42,
              fontWeight: 900,
              color: THEME.accent,
              margin: "16px 0",
              opacity: mergeP,
            }}
          >
            ↓ 合并压缩 ↓
          </div>
          <div
            style={{
              background: THEME.accent,
              color: "#FFF",
              borderRadius: 22,
              padding: "26px 28px",
              textAlign: "center",
              opacity: mergeP,
              transform: `scale(${interpolate(mergeP, [0, 1], [0.9, 1])})`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, opacity: 0.88 }}>{spec.afterTag}</div>
            <div style={{ fontSize: 48, fontWeight: 900, marginTop: 6 }}>{spec.afterRole}</div>
          </div>
          <div style={{ textAlign: "center", fontSize: 24, color: THEME.inkMuted, marginTop: 18, fontWeight: 600 }}>
            {spec.footnote}
          </div>
        </div>
      );
    }

    case "org-overload": {
      const stampP = spring({
        fps,
        frame: Math.max(0, localFrame - 75),
        config: { damping: 12, stiffness: 210 },
      });
      return (
        <div style={{ ...cardStyle, padding: fullMode ? "42px 38px" : "34px 36px", ...fadeUp(4) }}>
          <span style={pillStyle(THEME.accentSoft, THEME.accent)}>REAL CASE · 架构师面试</span>
          <div style={{ fontSize: 42, fontWeight: 900, color: THEME.ink, marginTop: 14, marginBottom: 28 }}>
            {spec.title}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.25fr 0.75fr", gap: 24, alignItems: "center" }}>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 78, fontWeight: 900, color: THEME.cobalt, lineHeight: 1 }}>
                  {spec.leftCount}
                </span>
                <span style={{ fontSize: 26, fontWeight: 800, color: THEME.ink }}>{spec.leftLabel}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {spec.departments.map((d, i) => (
                  <div
                    key={d}
                    style={{
                      padding: "12px 16px",
                      borderRadius: 12,
                      background: THEME.cobaltSoft,
                      color: THEME.cobalt,
                      fontSize: 24,
                      fontWeight: 700,
                      textAlign: "center",
                      ...fadeUp(12 + i * 4),
                    }}
                  >
                    {d}部
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: THEME.accentSoft,
                border: `3px solid ${THEME.accent}`,
                borderRadius: 24,
                padding: "32px 20px",
                textAlign: "center",
                ...fadeUp(38),
              }}
            >
              <div style={{ fontSize: 112, fontWeight: 900, color: THEME.accent, lineHeight: 1 }}>
                {spec.rightCount}
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: THEME.ink, marginTop: 10 }}>
                {spec.rightLabel}
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 32,
              padding: "22px 28px",
              borderRadius: 18,
              background: THEME.ink,
              color: "#FFF",
              fontSize: 34,
              fontWeight: 900,
              textAlign: "center",
              opacity: stampP,
              transform: `scale(${interpolate(stampP, [0, 1], [1.12, 1])})`,
            }}
          >
            {spec.stamp}
          </div>
        </div>
      );
    }

    case "product-grid": {
      return (
        <div style={{ ...cardStyle, ...fadeUp(5) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <span style={pillStyle(THEME.amberSoft, THEME.amber)}>{spec.badge}</span>
          </div>
          <div style={{ fontSize: 34, fontWeight: 900, color: THEME.ink, marginBottom: 22 }}>
            {spec.title}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {spec.products.map((p, i) => (
              <div
                key={p.name}
                style={{
                  background: THEME.cardWarm,
                  border: `1.5px solid ${THEME.border}`,
                  borderRadius: 18,
                  padding: "20px 20px",
                  ...fadeUp(12 + i * 10),
                }}
              >
                <div style={{ fontSize: 30, fontWeight: 900, color: THEME.ink }}>{p.name}</div>
                <div style={{ fontSize: 22, color: THEME.inkMuted, marginTop: 6 }}>{p.devTime}</div>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 26,
                    fontWeight: 800,
                    color: THEME.accent,
                  }}
                >
                  → {p.price}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 20,
              padding: "16px 20px",
              borderRadius: 14,
              background: THEME.emeraldSoft,
              color: THEME.emerald,
              fontSize: 26,
              fontWeight: 800,
              textAlign: "center",
              ...fadeUp(54),
            }}
          >
            {spec.footer}
          </div>
        </div>
      );
    }

    case "step-flow": {
      return (
        <div style={{ ...cardStyle, ...fadeUp(5) }}>
          <div style={{ fontSize: 36, fontWeight: 900, color: THEME.ink }}>{spec.title}</div>
          <div style={{ fontSize: 24, color: THEME.inkMuted, marginTop: 6, marginBottom: 22 }}>
            {spec.subtitle}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {spec.steps.map((s, i) => (
              <div
                key={s.num}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "18px 22px",
                  borderRadius: 18,
                  background: THEME.cardWarm,
                  border: `1.5px solid ${THEME.border}`,
                  ...fadeUp(10 + i * 14),
                }}
              >
                <div
                  style={{
                    minWidth: 64,
                    height: 64,
                    borderRadius: 16,
                    background: i === spec.steps.length - 1 ? THEME.accent : THEME.cobalt,
                    color: "#FFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                    fontWeight: 900,
                  }}
                >
                  {s.num}
                </div>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: THEME.ink }}>{s.label}</div>
                  <div style={{ fontSize: 22, color: THEME.inkMuted, marginTop: 4 }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "formula": {
      return (
        <div style={{ ...cardStyle, textAlign: "center", ...fadeUp(5) }}>
          <div style={{ fontSize: 34, fontWeight: 900, color: THEME.ink, marginBottom: 28 }}>
            {spec.title}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            {spec.parts.map((pt, i) => (
              <React.Fragment key={pt}>
                <div
                  style={{
                    padding: "18px 24px",
                    borderRadius: 18,
                    background: THEME.cobaltSoft,
                    color: THEME.cobalt,
                    fontSize: 30,
                    fontWeight: 800,
                    ...fadeUp(10 + i * 12),
                  }}
                >
                  {pt}
                </div>
                {i < spec.parts.length - 1 && (
                  <span style={{ fontSize: 34, fontWeight: 900, color: THEME.inkMuted }}>→</span>
                )}
              </React.Fragment>
            ))}
          </div>
          <div
            style={{
              marginTop: 28,
              padding: "24px 28px",
              borderRadius: 20,
              background: THEME.accent,
              color: "#FFF",
              fontSize: 40,
              fontWeight: 900,
              ...fadeUp(42),
            }}
          >
            {spec.result}
          </div>
          <div style={{ marginTop: 18, fontSize: 25, color: THEME.inkMuted, fontWeight: 600 }}>
            {spec.sub}
          </div>
        </div>
      );
    }

    case "price-ladder": {
      return (
        <div style={{ ...cardStyle, ...fadeUp(5) }}>
          <div style={{ fontSize: 36, fontWeight: 900, color: THEME.ink, marginBottom: 22 }}>
            {spec.title}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            {spec.prices.map((p, i) => (
              <div
                key={p}
                style={{
                  background: i >= 4 ? THEME.accentSoft : THEME.cardWarm,
                  border: `2px solid ${i >= 4 ? THEME.accent : THEME.borderStrong}`,
                  borderRadius: 18,
                  padding: "22px 10px",
                  textAlign: "center",
                  fontSize: 42,
                  fontWeight: 900,
                  color: i >= 4 ? THEME.accent : THEME.ink,
                  ...fadeUp(8 + i * 8),
                }}
              >
                {p}
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 26,
              padding: "22px 24px",
              borderRadius: 18,
              background: THEME.ink,
              color: "#FFF",
              fontSize: 30,
              fontWeight: 900,
              textAlign: "center",
              ...fadeUp(56),
            }}
          >
            {spec.verdict}
          </div>
          <div style={{ marginTop: 16, fontSize: 24, color: THEME.inkMuted, textAlign: "center", fontWeight: 600 }}>
            {spec.note}
          </div>
        </div>
      );
    }

    case "audit-ledger": {
      return (
        <div style={{ ...cardStyle, padding: "40px 36px", ...fadeUp(5) }}>
          <span style={pillStyle(THEME.accentSoft, THEME.accent)}>LEDGER AUDIT · 收益拆解</span>
          <div style={{ fontSize: 40, fontWeight: 900, color: THEME.ink, marginTop: 14, marginBottom: 24 }}>
            {spec.title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {spec.rows.map((r, i) => (
              <div
                key={r.source}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "22px 24px",
                  borderRadius: 18,
                  background: r.flag === "fake" ? THEME.accentSoft : THEME.cardWarm,
                  border: `2px solid ${r.flag === "fake" ? THEME.accent : THEME.border}`,
                  ...fadeUp(14 + i * 16),
                }}
              >
                <div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: THEME.ink }}>{r.source}</div>
                  <div style={{ fontSize: 23, color: THEME.inkMuted, marginTop: 4 }}>{r.category}</div>
                </div>
                <span
                  style={pillStyle(
                    r.flag === "fake" ? THEME.accent : THEME.bgDeep,
                    r.flag === "fake" ? "#FFF" : THEME.inkMuted
                  )}
                >
                  {r.flag === "fake" ? "混淆项 ✕" : "待验证 ?"}
                </span>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 26,
              padding: "20px 24px",
              borderRadius: 16,
              background: THEME.ink,
              color: "#FFF",
              fontSize: 28,
              fontWeight: 800,
              textAlign: "center",
              ...fadeUp(62),
            }}
          >
            {spec.conclusion}
          </div>
        </div>
      );
    }

    case "failure-chain": {
      return (
        <div style={{ ...cardStyle, ...fadeUp(5) }}>
          <div style={{ fontSize: 34, fontWeight: 900, color: THEME.ink, marginBottom: 22 }}>
            {spec.title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {spec.stages.map((st, i) => (
              <div
                key={st.icon}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "20px 22px",
                  borderRadius: 18,
                  background: THEME.cardWarm,
                  borderLeft: `8px solid ${THEME.accent}`,
                  ...fadeUp(12 + i * 18),
                }}
              >
                <div style={{ fontSize: 34, fontWeight: 900, color: THEME.accent, minWidth: 50 }}>
                  {st.icon}
                </div>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: THEME.ink }}>{st.label}</div>
                  <div style={{ fontSize: 23, color: THEME.inkMuted, marginTop: 4 }}>{st.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "stack-matrix": {
      return (
        <div style={{ ...cardStyle, padding: "38px 34px", ...fadeUp(5) }}>
          <span style={pillStyle(THEME.cobaltSoft, THEME.cobalt)}>REAL AI WORKFLOW</span>
          <div style={{ fontSize: 38, fontWeight: 900, color: THEME.ink, marginTop: 12, marginBottom: 24 }}>
            {spec.title}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 22 }}>
            {spec.personas.map((p, i) => (
              <div
                key={p}
                style={{
                  padding: "16px 10px",
                  borderRadius: 16,
                  background: THEME.cobalt,
                  color: "#FFF",
                  fontSize: 26,
                  fontWeight: 800,
                  textAlign: "center",
                  ...fadeUp(10 + i * 8),
                }}
              >
                {p}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {spec.layers.map((l, i) => (
              <div
                key={l}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.1fr 1fr 1fr 1fr",
                  gap: 10,
                  alignItems: "center",
                  ...fadeUp(28 + i * 8),
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 800, color: THEME.ink }}>{l}</div>
                {[0, 1, 2].map((col) => (
                  <div
                    key={col}
                    style={{
                      padding: "10px 8px",
                      borderRadius: 10,
                      background: THEME.cardWarm,
                      border: `1.5px solid ${THEME.borderStrong}`,
                      textAlign: "center",
                      fontSize: 20,
                      fontWeight: 700,
                      color: THEME.cobalt,
                    }}
                  >
                    定制版 {String.fromCharCode(65 + col)}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 24,
              padding: "18px 22px",
              borderRadius: 16,
              background: THEME.accentSoft,
              color: THEME.accent,
              fontSize: 26,
              fontWeight: 800,
              textAlign: "center",
              ...fadeUp(70),
            }}
          >
            {spec.takeaway}
          </div>
        </div>
      );
    }

    default:
      return null;
  }
};
