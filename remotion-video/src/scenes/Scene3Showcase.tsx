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
  SPRING_SMOOTH,
  SPRING_SNAPPY,
} from '../theme';

type ListingItem = {
  id: string;
  category: string;
  categoryBg: string;
  categoryInk: string;
  title: string;
  price: string;
  campus: string;
  badge: string;
  delay: number;
  featured?: boolean;
};

const LISTINGS: ListingItem[] = [
  {
    id: 'books',
    category: 'УЧЕБНИКИ',
    categoryBg: COLORS.catTextbooks,
    categoryInk: COLORS.emeraldText,
    title: 'Linear Algebra & Calculus Pack',
    price: '450 сом',
    campus: 'AUCA · Кампус',
    badge: 'КАК НОВЫЙ',
    delay: 14,
  },
  {
    id: 'laptop',
    category: 'ТЕХНИКА',
    categoryBg: COLORS.catElectronics,
    categoryInk: COLORS.skyInk,
    title: 'MacBook Air M1 · 8/256 GB',
    price: '48 000 сом',
    campus: 'KSTU · Главный корпус',
    badge: 'ТОРГ УМЕСТЕН',
    delay: 24,
    featured: true,
  },
  {
    id: 'lamp',
    category: 'ОБЩЕЖИТИЕ · SWAP',
    categoryBg: COLORS.catDorm,
    categoryInk: COLORS.amberInk,
    title: 'Лампа Xiaomi + органайзер',
    price: 'ОБМЕН',
    campus: 'AIU · Тунгуч',
    badge: 'SWAP',
    delay: 34,
  },
];

const CardIllustration: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'books') {
    return (
      <svg width="220" height="140" viewBox="0 0 220 140" fill="none">
        <rect x="34" y="84" width="152" height="24" rx="5" fill={COLORS.emerald} />
        <rect x="44" y="56" width="136" height="24" rx="5" fill={COLORS.ink} />
        <rect x="56" y="28" width="118" height="24" rx="5" fill={COLORS.goldBright} />
        <line x1="60" y1="96" x2="112" y2="96" stroke={COLORS.inkOnDark} strokeWidth="3" strokeLinecap="round" />
        <line x1="66" y1="68" x2="128" y2="68" stroke={COLORS.emeraldBright} strokeWidth="3" strokeLinecap="round" />
        <line x1="74" y1="40" x2="132" y2="40" stroke={COLORS.ink} strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'laptop') {
    return (
      <svg width="240" height="140" viewBox="0 0 240 140" fill="none">
        <rect x="44" y="18" width="152" height="92" rx="10" fill={COLORS.ink} stroke={COLORS.emeraldBright} strokeWidth="2.5" />
        <rect x="54" y="28" width="132" height="72" rx="4" fill="#1B2220" />
        <rect x="66" y="40" width="54" height="8" rx="4" fill={COLORS.emeraldBright} />
        <rect x="66" y="56" width="96" height="6" rx="3" fill="rgba(250,249,246,0.35)" />
        <rect x="66" y="68" width="76" height="6" rx="3" fill="rgba(250,249,246,0.22)" />
        <rect x="66" y="80" width="44" height="10" rx="5" fill={COLORS.telegram} />
        <path d="M24 114H216L204 126H36L24 114Z" fill={COLORS.ink2} />
      </svg>
    );
  }
  return (
    <svg width="220" height="140" viewBox="0 0 220 140" fill="none">
      <path d="M72 114H148" stroke={COLORS.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M110 114V66" stroke={COLORS.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M110 66L144 38" stroke={COLORS.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M132 24L168 48L142 64L122 40L132 24Z" fill={COLORS.emerald} />
      <path d="M148 56L176 92H132L148 56Z" fill={COLORS.goldBright} fillOpacity="0.45" />
      <circle cx="110" cy="66" r="7" fill={COLORS.goldBright} stroke={COLORS.ink} strokeWidth="3" />
    </svg>
  );
};

export const Scene3Showcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // EPIC 3-ACT CAMERA CHOREOGRAPHY:
  // Act 1 (0..38f): 3D architectural tilt-in sweep (rotateX 11deg -> 0, scale 0.90 -> 1.0)
  // Act 2 (54..84f): Dramatic macro DOLLY ZOOM-IN onto MacBook card + shallow depth-of-field blur on side cards
  // Act 3 (100..136f): Smooth cinematic PULL-BACK to reveal the confirmed Telegram toast!
  // Act 4 (142..162f): Forward rush into Transition 3!
  const introTiltX = interpolate(frame, [0, 36], [11, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const introScale = interpolate(frame, [0, 36], [0.9, 1.0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const zoomInAmt = interpolate(frame, [54, 82], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const zoomOutAmt = interpolate(frame, [96, 128], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const macroFocus = Math.max(0, zoomInAmt - zoomOutAmt);

  const outroZoom = interpolate(frame, [142, 162], [0, 0.16], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Micro punch on click at frame 82
  const clickPunch = interpolate(frame, [82, 85, 92], [0, 0.032, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const recoil = impactRecoil(frame, 82, 4.5);

  const camScale = introScale + macroFocus * 0.28 + clickPunch + outroZoom;
  const camY = macroFocus * -68;
  const sideCardBlur = macroFocus * 4.5;

  const headerEnter = spring({
    frame: frame - 4,
    fps,
    config: SPRING_SNAPPY,
  });

  const focusProgress = spring({
    frame: frame - 54,
    fps,
    config: SPRING_SMOOTH,
  });

  // Cursor glides onto exact center of the MacBook CTA button
  const cursorEnter = spring({
    frame: frame - 52,
    fps,
    config: SPRING_SMOOTH,
  });
  const cursorClick = spring({
    frame: frame - 82,
    fps,
    config: SPRING_BOUNCY,
  });

  // Dual shockwave rings on click
  const ripple1 = interpolate(frame, [82, 108], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ripple2 = interpolate(frame, [85, 114], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const clickFlare = interpolate(frame, [82, 86, 98], [0, 0.95, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const toastEnter = spring({
    frame: frame - 94,
    fps,
    config: SPRING_SNAPPY,
  });

  const cursorX = interpolate(cursorEnter, [0, 1], [1540, 1128]);
  const cursorY = interpolate(cursorEnter, [0, 1], [930, 774]);
  const cursorScale =
    frame >= 82 && frame <= 90
      ? interpolate(frame, [82, 85, 90], [1, 0.78, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgWell,
        overflow: 'hidden',
      }}
    >
      <SwissGrid
        variant="light"
        sectionCode="03"
        sectionLabel="LIVE FEED & DEAL"
        gridScale={1 + (camScale - 1) * 0.45}
        scanBeam
      />

      {/* Camera-controlled 3D Stage */}
      <AbsoluteFill
        style={{
          transform: `perspective(1700px) translate3d(${recoil.x}px, ${
            camY + recoil.y
          }px, 0) scale(${camScale}) rotateX(${introTiltX}deg)`,
          transformOrigin: '50% 56%',
        }}
      >
        {/* Section Header */}
        <div
          style={{
            position: 'absolute',
            top: 132,
            left: 104,
            right: 104,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            opacity:
              interpolate(headerEnter, [0, 1], [0, 1]) *
              interpolate(macroFocus, [0, 0.55], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            transform: `translateY(${interpolate(headerEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                color: COLORS.emeraldText,
                letterSpacing: '0.1em',
                fontWeight: 600,
                marginBottom: 10,
              }}
            >
              ЖИВАЯ ЛЕНТА КАМПУСА
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 56,
                fontWeight: 800,
                color: COLORS.ink,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
              }}
            >
              Находишь. Пишешь. Забираешь.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {['Все', 'Учебники', 'Техника', 'Обмен'].map((pill, i) => (
              <div
                key={pill}
                style={{
                  padding: '10px 20px',
                  borderRadius: 999,
                  backgroundColor:
                    i === 2 && frame > 54 ? COLORS.ink : COLORS.bgSurface,
                  color: i === 2 && frame > 54 ? COLORS.inkOnDark : COLORS.ink2,
                  border: `1.5px solid ${
                    i === 2 && frame > 54 ? COLORS.ink : COLORS.ruleStrong
                  }`,
                  fontFamily: FONTS.body,
                  fontSize: 17,
                  fontWeight: 600,
                }}
              >
                {pill}
              </div>
            ))}
          </div>
        </div>

        {/* 3 Editorial Product Cards with Shallow Depth-of-Field */}
        <div
          style={{
            position: 'absolute',
            top: 290,
            left: 104,
            right: 104,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 32,
            alignItems: 'stretch',
          }}
        >
          {LISTINGS.map((item, idx) => {
            const enter = spring({
              frame: frame - item.delay,
              fps,
              config: SPRING_SNAPPY,
            });
            const isFeatured = Boolean(item.featured);
            const liftY = isFeatured
              ? interpolate(focusProgress, [0, 1], [0, -24])
              : interpolate(focusProgress, [0, 1], [0, 12]);
            const scale = isFeatured
              ? interpolate(focusProgress, [0, 1], [1, 1.045])
              : interpolate(focusProgress, [0, 1], [1, 0.95]);
            const dimOpacity = isFeatured
              ? 1
              : interpolate(macroFocus, [0, 1], [0.85, 0.55]);

            const cardY = interpolate(enter, [0, 1], [115, 0]) + liftY;
            const rotateDeg =
              idx === 0
                ? interpolate(enter, [0, 1], [-4, 0])
                : idx === 2
                ? interpolate(enter, [0, 1], [4, 0])
                : 0;

            const buttonClicked = isFeatured && frame >= 84;

            return (
              <div
                key={item.id}
                style={{
                  backgroundColor: COLORS.bgSurface,
                  borderRadius: 22,
                  border:
                    isFeatured && focusProgress > 0.3
                      ? `2.5px solid ${COLORS.emerald}`
                      : `1.5px solid ${COLORS.ruleStrong}`,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: 550,
                  boxShadow:
                    isFeatured && focusProgress > 0.3
                      ? '0 34px 72px rgba(10, 107, 78, 0.22)'
                      : '0 14px 32px rgba(17, 19, 18, 0.06)',
                  transform: `translateY(${cardY}px) scale(${scale}) rotate(${rotateDeg}deg)`,
                  opacity:
                    interpolate(enter, [0, 0.35, 1], [0, 1, 1]) * dimOpacity,
                  filter:
                    !isFeatured && sideCardBlur > 0.2
                      ? `blur(${sideCardBlur.toFixed(1)}px)`
                      : undefined,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 18,
                    }}
                  >
                    <span
                      style={{
                        padding: '6px 14px',
                        borderRadius: 999,
                        backgroundColor: item.categoryBg,
                        color: item.categoryInk,
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                      }}
                    >
                      {item.category}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        color: COLORS.inkMuted,
                        fontWeight: 500,
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <div
                    style={{
                      height: 196,
                      borderRadius: 16,
                      backgroundColor: item.categoryBg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 22,
                      border: `1px solid ${COLORS.ruleSubtle}`,
                    }}
                  >
                    <CardIllustration id={item.id} />
                  </div>

                  <div
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: 28,
                      fontWeight: 700,
                      color: COLORS.ink,
                      lineHeight: 1.22,
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: FONTS.mono,
                      fontSize: 15,
                      color: COLORS.inkMuted,
                    }}
                  >
                    ● {item.campus}
                  </div>
                </div>

                <div
                  style={{
                    borderTop: `1px solid ${COLORS.rule}`,
                    paddingTop: 18,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 30,
                      fontWeight: 800,
                      color: COLORS.ink,
                    }}
                  >
                    {item.price}
                  </div>
                  <div
                    style={{
                      position: 'relative',
                      padding: '12px 20px',
                      borderRadius: 12,
                      backgroundColor: buttonClicked
                        ? COLORS.emerald
                        : isFeatured
                        ? COLORS.telegram
                        : COLORS.ink,
                      color: COLORS.inkOnDark,
                      fontFamily: FONTS.body,
                      fontSize: 16,
                      fontWeight: 600,
                      boxShadow: buttonClicked
                        ? '0 8px 24px rgba(10, 107, 78, 0.38)'
                        : 'none',
                    }}
                  >
                    {buttonClicked ? '✓ Отправлено' : 'В Telegram →'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dual Concentric Shockwave Rings on Click */}
        {ripple1 > 0 && ripple1 < 1 && (
          <div
            style={{
              position: 'absolute',
              left: 1126 - ripple1 * 80,
              top: 772 - ripple1 * 80,
              width: ripple1 * 160,
              height: ripple1 * 160,
              borderRadius: '50%',
              border: `3px solid ${COLORS.emerald}`,
              opacity: 1 - ripple1,
              pointerEvents: 'none',
            }}
          />
        )}
        {ripple2 > 0 && ripple2 < 1 && (
          <div
            style={{
              position: 'absolute',
              left: 1126 - ripple2 * 130,
              top: 772 - ripple2 * 130,
              width: ripple2 * 260,
              height: ripple2 * 260,
              borderRadius: '50%',
              border: `1.5px solid ${COLORS.emeraldBright}`,
              opacity: (1 - ripple2) * 0.85,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Horizontal Anamorphic Click Flare */}
        {clickFlare > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 860,
              top: 771,
              width: 540,
              height: 3,
              background: `linear-gradient(90deg, transparent 0%, ${COLORS.emeraldBright} 50%, transparent 100%)`,
              boxShadow: `0 0 26px 4px ${COLORS.emeraldBright}`,
              opacity: clickFlare,
              pointerEvents: 'none',
            }}
          />
        )}

        {/* Precision Pointer Cursor */}
        {frame >= 52 && (
          <div
            style={{
              position: 'absolute',
              left: cursorX,
              top: cursorY,
              transform: `scale(${cursorScale})`,
              opacity: interpolate(frame, [52, 60, 126, 138], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              pointerEvents: 'none',
              filter: 'drop-shadow(0 8px 16px rgba(17,19,18,0.28))',
              zIndex: 30,
            }}
          >
            <svg width="36" height="42" viewBox="0 0 36 42" fill="none">
              <path
                d="M4 3L31 20L17.5 23.5L12 37L4 3Z"
                fill={COLORS.ink}
                stroke={COLORS.inkOnDark}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </AbsoluteFill>

      {/* Live Deal Confirmation Toast (anchored crisp in screen space during pull-back) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 70,
          transform: `translateX(-50%) translateY(${interpolate(
            toastEnter,
            [0, 1],
            [140, 0]
          )}px)`,
          opacity: interpolate(toastEnter, [0, 0.3, 1], [0, 1, 1]),
          backgroundColor: COLORS.ink,
          color: COLORS.inkOnDark,
          padding: '18px 32px',
          borderRadius: 16,
          border: `1.5px solid ${COLORS.emeraldBright}`,
          boxShadow: '0 26px 56px rgba(17, 19, 18, 0.34)',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          zIndex: 40,
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 999,
            backgroundColor: COLORS.emerald,
            color: COLORS.emeraldBright,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            transform: `scale(${interpolate(cursorClick, [0, 1], [0.55, 1])})`,
          }}
        >
          ✓
        </div>
        <div>
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 21,
              fontWeight: 700,
              color: COLORS.inkOnDark,
            }}
          >
            Контакт в Telegram открыт — встреча на перемене в KSTU
          </div>
          <div
            style={{
              marginTop: 2,
              fontFamily: FONTS.mono,
              fontSize: 14,
              color: COLORS.emeraldBright,
              letterSpacing: '0.06em',
            }}
          >
            ПРЯМАЯ СДЕЛКА МЕЖДУ СТУДЕНТАМИ · 0% КОМИССИИ
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
