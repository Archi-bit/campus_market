import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SwissGrid } from '../components/SwissGrid';
import {
  COLORS,
  FONTS,
  impactRecoil,
  SPRING_BOUNCY,
  SPRING_EPIC,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
} from '../theme';

export const Scene4Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // MONUMENTAL CAMERA PULL-BACK:
  // Opens zoomed in on the glowing emblem (1.52 -> 1.0), then glides slowly backward into majestic stillness (1.0 -> 0.93)
  const introPull = interpolate(frame, [0, 34], [1.52, 1.0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const majesticRecede = interpolate(frame, [34, 140], [0, -0.06], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camScale = introPull + majesticRecede;
  const recoil = impactRecoil(frame, 26, 5.5);

  const emblemDraw = spring({
    frame: frame - 6,
    fps,
    config: SPRING_SMOOTH,
  });

  const emblemFill = spring({
    frame: frame - 24,
    fps,
    config: SPRING_BOUNCY,
  });

  const wordmarkEnter = spring({
    frame: frame - 30,
    fps,
    config: SPRING_EPIC,
  });

  const ctaEnter = spring({
    frame: frame - 52,
    fps,
    config: SPRING_SNAPPY,
  });

  const campusesEnter = spring({
    frame: frame - 68,
    fps,
    config: SPRING_SMOOTH,
  });

  // Expanding shockwave ring precisely when emblem snaps solid (frame 26)
  const snapWave = interpolate(frame, [26, 68], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Anamorphic emerald horizon flash on emblem lock
  const horizonFlash = interpolate(frame, [24, 29, 44], [0, 0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Specular light shimmer sweeping across CTA pill
  const shimmerX = interpolate(frame, [74, 118], [-220, 640], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ring1 = interpolate(frame, [0, 140], [0.78, 1.36]);
  const ring2 = interpolate(frame, [0, 140], [0.64, 1.22]);
  const strokeOffset = interpolate(emblemDraw, [0, 1], [540, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.ink,
        overflow: 'hidden',
      }}
    >
      {/* Centered Emerald Aura */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '46%',
          width: 1020,
          height: 1020,
          transform: `translate(-50%, -50%) scale(${ring2})`,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(10, 107, 78, 0.44) 0%, rgba(10, 107, 78, 0) 68%)',
          filter: 'blur(38px)',
        }}
      />

      <SwissGrid
        variant="dark"
        sectionCode="04"
        sectionLabel="LAUNCH"
        gridScale={1 + (camScale - 1) * 0.4}
        scanBeam
      />

      {/* Camera-controlled Monumental Stage */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${recoil.x}px, ${recoil.y}px, 0) scale(${camScale})`,
          transformOrigin: '50% 48%',
        }}
      >
        {/* Concentric Architectural Rings */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '46%',
            width: 640,
            height: 640,
            transform: `translate(-50%, -50%) scale(${ring1})`,
            borderRadius: '50%',
            border: '1px solid rgba(94, 224, 177, 0.16)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '46%',
            width: 940,
            height: 940,
            transform: `translate(-50%, -50%) scale(${ring2}) rotate(${
              frame * 0.18
            }deg)`,
            borderRadius: '50%',
            border: '1px dashed rgba(250, 249, 246, 0.11)',
          }}
        />

        {/* Emblem Lock Shockwave Ring */}
        {snapWave > 0 && snapWave < 1 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '36%',
              width: 160 + snapWave * 780,
              height: 160 + snapWave * 780,
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              border: `2px solid ${COLORS.emeraldBright}`,
              opacity: (1 - snapWave) * 0.72,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Horizontal Anamorphic Light Streak on Lock */}
        {horizonFlash > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: '10%',
              right: '10%',
              top: '36%',
              height: 2,
              background: `linear-gradient(90deg, transparent 0%, ${COLORS.emeraldBright} 50%, transparent 100%)`,
              boxShadow: `0 0 36px 6px ${COLORS.emeraldBright}`,
              opacity: horizonFlash,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Center Lockup */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
          }}
        >
          {/* Self-drawing Geometric Chamfered Monogram */}
          <div
            style={{
              position: 'relative',
              width: 152,
              height: 152,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${interpolate(emblemFill, [0, 1], [0.88, 1])})`,
              filter:
                emblemFill > 0.4
                  ? 'drop-shadow(0 0 28px rgba(94, 224, 177, 0.35))'
                  : undefined,
            }}
          >
            <svg
              width="152"
              height="152"
              viewBox="0 0 148 148"
              style={{ position: 'absolute', inset: 0 }}
            >
              <polygon
                points="28,8 120,8 140,28 140,120 120,140 28,140 8,120 8,28"
                fill={COLORS.emerald}
                fillOpacity={interpolate(emblemFill, [0, 1], [0, 0.32])}
              />
              <polygon
                points="28,8 120,8 140,28 140,120 120,140 28,140 8,120 8,28"
                fill="none"
                stroke={COLORS.emeraldBright}
                strokeWidth="3.5"
                strokeDasharray="540"
                strokeDashoffset={strokeOffset}
              />
            </svg>
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 52,
                fontWeight: 800,
                color: COLORS.inkOnDark,
                letterSpacing: '-0.04em',
                opacity: interpolate(emblemFill, [0, 1], [0, 1]),
                transform: `scale(${interpolate(emblemFill, [0, 1], [0.55, 1])})`,
              }}
            >
              CM
            </span>
          </div>

          {/* Brand Wordmark with Wide-to-Tight Cinematic Tracking */}
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 94,
              fontWeight: 800,
              color: COLORS.inkOnDark,
              letterSpacing: `${interpolate(
                wordmarkEnter,
                [0, 1],
                [0.34, -0.025]
              )}em`,
              opacity: interpolate(wordmarkEnter, [0, 0.35, 1], [0, 1, 1]),
              transform: `translateY(${interpolate(
                wordmarkEnter,
                [0, 1],
                [36, 0]
              )}px) scale(${interpolate(wordmarkEnter, [0, 1], [1.14, 1])})`,
              textAlign: 'center',
              lineHeight: 1.02,
            }}
          >
            CAMPUS{' '}
            <span
              style={{
                color: COLORS.emeraldBright,
                textShadow: '0 0 36px rgba(94, 224, 177, 0.25)',
              }}
            >
              MARKET
            </span>
          </div>

          {/* Tagline Pill with Specular Shimmer */}
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              padding: '18px 44px',
              borderRadius: 999,
              backgroundColor: COLORS.emerald,
              color: COLORS.inkOnDark,
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: '0.16em',
              boxShadow: '0 20px 52px rgba(10, 107, 78, 0.48)',
              opacity: interpolate(ctaEnter, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(
                ctaEnter,
                [0, 1],
                [24, 0]
              )}px) scale(${interpolate(ctaEnter, [0, 1], [0.88, 1])})`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -20,
                bottom: -20,
                left: shimmerX,
                width: 120,
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.44) 50%, rgba(255,255,255,0) 100%)',
                transform: 'skewX(-22deg)',
                pointerEvents: 'none',
              }}
            />
            <span style={{ position: 'relative', zIndex: 1 }}>
              BUY · SELL · SWAP — BISHKEK
            </span>
          </div>

          {/* 5 Campuses Footer Strip */}
          <div
            style={{
              marginTop: 22,
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              fontFamily: FONTS.mono,
              fontSize: 19,
              letterSpacing: '0.14em',
              color: COLORS.inkOnDarkMuted,
              opacity: interpolate(campusesEnter, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(
                campusesEnter,
                [0, 1],
                [16, 0]
              )}px)`,
            }}
          >
            {['AIU', 'AUCA', 'KRSU', 'KSTU', 'BSU'].map((code, i) => (
              <React.Fragment key={code}>
                <span style={{ color: COLORS.inkOnDarkSoft, fontWeight: 600 }}>
                  {code}
                </span>
                {i < 4 && <span style={{ color: COLORS.emeraldBright }}>•</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
