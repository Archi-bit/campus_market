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
  SPRING_EPIC,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
} from '../theme';

const KINETIC_WORDS = [
  { text: 'КУПИ.', color: COLORS.inkOnDark, delay: 14, flare: COLORS.inkOnDark },
  { text: 'ПРОДАЙ.', color: COLORS.emeraldBright, delay: 30, flare: COLORS.emeraldBright },
  { text: 'ОБМЕНЯЙ.', color: COLORS.goldBright, delay: 46, flare: COLORS.goldBright },
];

export const Scene1Opener: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // EPIC CAMERA CHOREOGRAPHY:
  // 1) 0..22f: Dramatic pull-back from macro zoom (1.65 -> 1.0)
  // 2) 22..106f: Slow cinematic dolly push-in (1.0 -> 1.09)
  // 3) 106..132f: Accelerating warp push toward the emblem before Transition 1
  const introPull = interpolate(frame, [0, 24], [1.62, 1.0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const midDolly = interpolate(frame, [24, 108], [0, 0.09], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outroRush = interpolate(frame, [108, 132], [0, 0.24], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cameraScale = introPull + midDolly + outroRush;

  // Damped micro-recoil when each kinetic headline slams in
  const r1 = impactRecoil(frame, 18, 4.5);
  const r2 = impactRecoil(frame, 34, 5.5);
  const r3 = impactRecoil(frame, 50, 6.5);
  const shakeX = r1.x + r2.x + r3.x;
  const shakeY = r1.y + r2.y + r3.y;

  // Opening horizontal blade of emerald light (0..18f)
  const bladeScaleX = interpolate(frame, [0, 12], [0, 1], {
    easing: Easing.out(Easing.exp),
    extrapolateRight: 'clamp',
  });
  const bladeOpacity = interpolate(frame, [0, 7, 19], [0, 1, 0], {
    extrapolateRight: 'clamp',
  });

  // Ambient emerald glow
  const glowScale = interpolate(frame, [0, 132], [0.75, 1.38]);
  const glowOpacity = interpolate(frame, [0, 20, 120], [0, 0.42, 0.32], {
    extrapolateRight: 'clamp',
  });

  const ruleProgress = spring({
    frame: frame - 62,
    fps,
    config: SPRING_SMOOTH,
  });

  const subProgress = spring({
    frame: frame - 70,
    fps,
    config: SPRING_SNAPPY,
  });

  const badgeEnter = spring({
    frame: frame - 52,
    fps,
    config: SPRING_EPIC,
  });
  const badgeRotateOuter = interpolate(frame, [0, 132], [0, 95]);
  const badgeRotateInner = interpolate(frame, [0, 132], [0, -140]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.ink,
        overflow: 'hidden',
      }}
    >
      {/* Ambient Emerald Radial Glow */}
      <div
        style={{
          position: 'absolute',
          right: -120,
          top: -90,
          width: 980,
          height: 980,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.emerald} 0%, rgba(10, 107, 78, 0) 68%)`,
          transform: `scale(${glowScale})`,
          opacity: glowOpacity,
          filter: 'blur(42px)',
        }}
      />

      {/* Warm Gold Counterweight Glow */}
      <div
        style={{
          position: 'absolute',
          left: -180,
          bottom: -240,
          width: 720,
          height: 720,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(242, 196, 100, 0.18) 0%, rgba(242, 196, 100, 0) 70%)',
          filter: 'blur(34px)',
        }}
      />

      {/* Depth-parallax Swiss Grid */}
      <SwissGrid
        variant="dark"
        sectionCode="01"
        sectionLabel="MANIFESTO"
        showTicker
        gridScale={1 + (cameraScale - 1) * 0.45}
        scanBeam
      />

      {/* Opening Razor Light Blade */}
      {bladeOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 112,
            right: 112,
            top: '50%',
            height: 2,
            background: `linear-gradient(90deg, transparent 0%, ${COLORS.emeraldBright} 50%, transparent 100%)`,
            boxShadow: `0 0 32px 6px rgba(94, 224, 177, 0.7)`,
            transform: `scaleX(${bladeScaleX})`,
            opacity: bladeOpacity,
          }}
        />
      )}

      {/* Camera-controlled Stage Layer */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${shakeX}px, ${shakeY}px, 0) scale(${cameraScale})`,
          transformOrigin: '54% 48%',
        }}
      >
        {/* Main Kinetic Display Column */}
        <div
          style={{
            position: 'absolute',
            left: 112,
            top: 205,
            right: 112,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {KINETIC_WORDS.map((word, index) => {
            const prog = spring({
              frame: frame - word.delay,
              fps,
              config: SPRING_SNAPPY,
            });
            const translateY = interpolate(prog, [0, 1], [150, 0]);
            const wordScale = interpolate(prog, [0, 1], [1.28, 1]);
            const skewY = interpolate(prog, [0, 1], [5, 0]);
            const opacity = interpolate(prog, [0, 0.3, 1], [0, 1, 1]);
            const driftX = interpolate(
              frame,
              [word.delay, 132],
              [0, index * 16],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            // Brief razor-thin optical flare on impact
            const hitFlare = interpolate(
              frame,
              [word.delay + 2, word.delay + 6, word.delay + 16],
              [0, 0.85, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            return (
              <div
                key={word.text}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  paddingBottom: 6,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 136,
                    fontWeight: 800,
                    lineHeight: 0.98,
                    letterSpacing: '-0.03em',
                    color: word.color,
                    transformOrigin: 'left center',
                    transform: `translate3d(${driftX}px, ${translateY}px, 0) scale(${wordScale}) skewY(${skewY}deg)`,
                    opacity,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 28,
                  }}
                >
                  <span>{word.text}</span>
                  {index === 1 && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '14px 26px',
                        borderRadius: 999,
                        border: `1.5px solid rgba(94, 224, 177, 0.55)`,
                        backgroundColor: 'rgba(10, 107, 78, 0.32)',
                        fontFamily: FONTS.mono,
                        fontSize: 22,
                        fontWeight: 500,
                        letterSpacing: '0.08em',
                        color: COLORS.inkOnDark,
                        transform: `scale(${interpolate(prog, [0.4, 1], [0.7, 1], {
                          extrapolateLeft: 'clamp',
                          extrapolateRight: 'clamp',
                        })})`,
                      }}
                    >
                      БЕЗ ПОСРЕДНИКОВ
                    </span>
                  )}
                </div>

                {/* Minimalist impact light flash along baseline */}
                {hitFlare > 0.01 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      bottom: 4,
                      width: 680,
                      height: 2,
                      background: `linear-gradient(90deg, ${word.flare} 0%, transparent 100%)`,
                      boxShadow: `0 0 18px ${word.flare}`,
                      opacity: hitFlare,
                    }}
                  />
                )}
              </div>
            );
          })}

          {/* Animated Emerald Signal Rule */}
          <div
            style={{
              marginTop: 34,
              height: 2,
              width: `${interpolate(ruleProgress, [0, 1], [0, 100])}%`,
              background: `linear-gradient(90deg, ${COLORS.emeraldBright} 0%, ${COLORS.emerald} 60%, rgba(250,249,246,0.12) 100%)`,
              boxShadow: '0 0 14px rgba(94, 224, 177, 0.35)',
            }}
          />

          {/* Editorial Tagline */}
          <div
            style={{
              marginTop: 26,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: interpolate(subProgress, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(subProgress, [0, 1], [28, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 32,
                fontWeight: 500,
                color: COLORS.inkOnDarkSoft,
                maxWidth: 920,
                lineHeight: 1.35,
              }}
            >
              Студенческий маркетплейс университетов Бишкека —{' '}
              <span style={{ color: COLORS.emeraldBright, fontWeight: 700 }}>
                свои среди своих
              </span>
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                color: COLORS.inkOnDarkMuted,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 99,
                  backgroundColor: COLORS.goldBright,
                  boxShadow: `0 0 12px ${COLORS.goldBright}`,
                }}
              />
              <span>INK & SIGNAL // V3</span>
            </div>
          </div>
        </div>

        {/* Precision Counter-Rotating Swiss Reticle top-right */}
        <div
          style={{
            position: 'absolute',
            right: 120,
            top: 190,
            width: 224,
            height: 224,
            opacity: interpolate(badgeEnter, [0, 1], [0, 0.95]),
            transform: `scale(${interpolate(badgeEnter, [0, 1], [0.45, 1])})`,
          }}
        >
          <svg
            width="224"
            height="224"
            viewBox="0 0 224 224"
            style={{ position: 'absolute', inset: 0 }}
          >
            <g transform={`rotate(${badgeRotateOuter} 112 112)`}>
              <circle
                cx="112"
                cy="112"
                r="102"
                fill="none"
                stroke={COLORS.ruleOnDark}
                strokeWidth="1.5"
                strokeDasharray="8 10"
              />
              <line x1="112" y1="4" x2="112" y2="26" stroke={COLORS.emeraldBright} strokeWidth="2.5" />
              <line x1="112" y1="198" x2="112" y2="220" stroke={COLORS.emeraldBright} strokeWidth="2.5" />
              <line x1="4" y1="112" x2="26" y2="112" stroke={COLORS.emeraldBright} strokeWidth="2.5" />
              <line x1="198" y1="112" x2="220" y2="112" stroke={COLORS.emeraldBright} strokeWidth="2.5" />
            </g>
            <g transform={`rotate(${badgeRotateInner} 112 112)`}>
              <circle
                cx="112"
                cy="112"
                r="74"
                fill="none"
                stroke={COLORS.emeraldBright}
                strokeWidth="2.2"
                strokeDasharray="130 330"
              />
              <circle
                cx="112"
                cy="112"
                r="58"
                fill="none"
                stroke={COLORS.goldBright}
                strokeWidth="1.2"
                strokeDasharray="55 310"
                opacity="0.7"
              />
            </g>
          </svg>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONTS.mono,
              color: COLORS.inkOnDark,
            }}
          >
            <span
              style={{
                fontSize: 38,
                fontWeight: 600,
                color: COLORS.emeraldBright,
                textShadow: '0 0 22px rgba(94, 224, 177, 0.45)',
              }}
            >
              05
            </span>
            <span style={{ fontSize: 12, letterSpacing: '0.18em', opacity: 0.75 }}>
              CAMPUSES
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
