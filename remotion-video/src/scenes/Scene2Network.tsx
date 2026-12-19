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
  SPRING_BOUNCY,
  SPRING_EPIC,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
} from '../theme';

type CampusNode = {
  code: string;
  fullName: string;
  x: number;
  y: number;
  tint: string;
  accent: string;
  delay: number;
};

const CAMPUSES: CampusNode[] = [
  {
    code: 'AUCA',
    fullName: 'АУЦА · Аалы Токомбаева',
    x: 105,
    y: 52,
    tint: COLORS.catTextbooks,
    accent: COLORS.emerald,
    delay: 24,
  },
  {
    code: 'AIU',
    fullName: 'Ала-Тоо · Тунгуч',
    x: 565,
    y: 44,
    tint: COLORS.catElectronics,
    accent: COLORS.telegram,
    delay: 32,
  },
  {
    code: 'KRSU',
    fullName: 'КРСУ · Центр',
    x: 625,
    y: 350,
    tint: COLORS.catDorm,
    accent: COLORS.amberInk,
    delay: 40,
  },
  {
    code: 'KSTU',
    fullName: 'Политех · пр. Мира',
    x: 300,
    y: 545,
    tint: COLORS.catClothing,
    accent: '#5E3A73',
    delay: 48,
  },
  {
    code: 'BSU',
    fullName: 'БГУ · пр. Ч. Айтматова',
    x: -10,
    y: 355,
    tint: COLORS.emeraldSoft,
    accent: COLORS.emeraldText,
    delay: 56,
  },
];

const HUB = { x: 420, y: 300 };

export const Scene2Network: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // EPIC AERIAL PULL-BACK CAMERA:
  // Starts tightly zoomed on the CM HUB (right-center), pulls back smoothly into wide 2-column Swiss poster,
  // then gently tilts with 3D perspective depth before zooming out cleanly.
  const pullBackT = interpolate(frame, [0, 36], [0, 1], {
    easing: Easing.bezier(0.2, 0.9, 0.25, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camScale =
    interpolate(pullBackT, [0, 1], [1.72, 1.0]) +
    interpolate(frame, [36, 122], [0, 0.04], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) -
    interpolate(frame, [122, 142], [0, 0.08], {
      easing: Easing.in(Easing.cubic),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  // Pan starts focused on the CM Hub (~x: 1396, y: 495 => offset from center 960, 540 is +436, -45)
  const camPanX = interpolate(pullBackT, [0, 1], [-420, 0]);
  const camPanY = interpolate(pullBackT, [0, 1], [45, 0]);
  const camRotY = interpolate(frame, [32, 130], [-2.2, 1.8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleEnter = spring({
    frame: frame - 18,
    fps,
    config: SPRING_EPIC,
  });

  const highlightSweep = spring({
    frame: frame - 34,
    fps,
    config: SPRING_SMOOTH,
  });

  const hubEnter = spring({
    frame: frame - 4,
    fps,
    config: SPRING_BOUNCY,
  });

  // Shockwave radiating from CM hub when it lands
  const hubWave = interpolate(frame, [8, 42], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const statsEnter = spring({
    frame: frame - 56,
    fps,
    config: SPRING_SNAPPY,
  });

  const uniCount = Math.round(
    interpolate(frame, [26, 66], [1, 5], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const secCount = Math.round(
    interpolate(frame, [38, 76], [5, 30], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgPaper,
        overflow: 'hidden',
      }}
    >
      <SwissGrid
        variant="light"
        sectionCode="02"
        sectionLabel="CAMPUS GRAPH"
        gridScale={1 + (camScale - 1) * 0.4}
        scanBeam
      />

      {/* 3D Perspective Camera Stage */}
      <AbsoluteFill
        style={{
          transform: `perspective(1800px) translate3d(${camPanX}px, ${camPanY}px, 0) scale(${camScale}) rotateY(${camRotY}deg)`,
          transformOrigin: '50% 50%',
        }}
      >
        {/* Left Editorial Column */}
        <div
          style={{
            position: 'absolute',
            left: 104,
            top: 195,
            width: 760,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              alignSelf: 'flex-start',
              padding: '8px 18px',
              borderRadius: 999,
              backgroundColor: COLORS.emeraldSoft,
              color: COLORS.emeraldText,
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: '0.08em',
              opacity: interpolate(titleEnter, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(titleEnter, [0, 1], [18, 0])}px)`,
            }}
          >
            <span>●</span>
            <span>ЕДИНАЯ СЕТЬ БИШКЕКА</span>
          </div>

          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              color: COLORS.ink,
              opacity: interpolate(titleEnter, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(titleEnter, [0, 1], [44, 0])}px)`,
            }}
          >
            5 ВУЗОВ.
            <br />
            ОДИН{' '}
            <span
              style={{
                position: 'relative',
                display: 'inline-block',
                padding: '0 14px 4px',
                color: COLORS.inkOnDark,
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: COLORS.emerald,
                  borderRadius: 12,
                  transformOrigin: 'left center',
                  transform: `scaleX(${interpolate(highlightSweep, [0, 1], [0, 1])})`,
                  zIndex: 0,
                }}
              />
              <span style={{ position: 'relative', zIndex: 1 }}>ПОТОК</span>
            </span>
          </div>

          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 27,
              lineHeight: 1.45,
              color: COLORS.inkMuted,
              maxWidth: 660,
              opacity: interpolate(titleEnter, [0.3, 1], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            Учебники, техника и вещи для общежития находят нового владельца на
            соседней паре — без пересылок и случайных незнакомцев.
          </div>

          {/* Swiss Metric Strip */}
          <div
            style={{
              marginTop: 22,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 18,
              opacity: interpolate(statsEnter, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(statsEnter, [0, 1], [30, 0])}px)`,
            }}
          >
            {[
              { value: `0${uniCount}`, label: 'университетов' },
              { value: '0%', label: 'комиссия' },
              { value: `${secCount}с`, label: 'публикация' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  backgroundColor: COLORS.bgSurface,
                  border: `1.5px solid ${COLORS.rule}`,
                  borderRadius: 14,
                  padding: '22px 22px',
                  boxShadow: '0 10px 26px rgba(17, 19, 18, 0.04)',
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 44,
                    fontWeight: 800,
                    color: COLORS.ink,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    color: COLORS.emeraldText,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Interactive Network Graph */}
        <div
          style={{
            position: 'absolute',
            right: 84,
            top: 195,
            width: 860,
            height: 680,
          }}
        >
          <svg
            width="860"
            height="680"
            viewBox="0 0 860 680"
            style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
          >
            {/* Expanding minimalist shockwave from Hub */}
            {hubWave > 0 && hubWave < 1 && (
              <circle
                cx={HUB.x}
                cy={HUB.y}
                r={76 + hubWave * 290}
                fill="none"
                stroke={COLORS.emerald}
                strokeWidth={2 * (1 - hubWave)}
                opacity={(1 - hubWave) * 0.55}
              />
            )}

            {/* Rotating subtle orbit rings around hub */}
            <circle
              cx={HUB.x}
              cy={HUB.y}
              r={165}
              fill="none"
              stroke={COLORS.rule}
              strokeWidth="1.5"
              strokeDasharray="6 8"
              transform={`rotate(${frame * 0.25} ${HUB.x} ${HUB.y})`}
            />
            <circle
              cx={HUB.x}
              cy={HUB.y}
              r={275}
              fill="none"
              stroke={COLORS.rule}
              strokeWidth="1"
              opacity="0.7"
            />

            {CAMPUSES.map((node, i) => {
              const lineProg = spring({
                frame: frame - (node.delay - 6),
                fps,
                config: SPRING_SMOOTH,
              });
              const nx = node.x + 105;
              const ny = node.y + 42;
              const dx = nx - HUB.x;
              const dy = ny - HUB.y;
              const length = Math.hypot(dx, dy);
              const dashOffset = interpolate(lineProg, [0, 1], [length, 0]);

              // Node ignition shockwave when line hits
              const ping = interpolate(
                frame,
                [node.delay + 2, node.delay + 24],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );

              // Traveling emerald pulse dot
              const pulseT = (frame * 0.028 + i * 0.2) % 1;
              const px = HUB.x + dx * pulseT;
              const py = HUB.y + dy * pulseT;

              return (
                <g key={node.code}>
                  <line
                    x1={HUB.x}
                    y1={HUB.y}
                    x2={nx}
                    y2={ny}
                    stroke={COLORS.emerald}
                    strokeOpacity={0.38}
                    strokeWidth={2.5}
                    strokeDasharray={length}
                    strokeDashoffset={dashOffset}
                  />
                  {ping > 0 && ping < 1 && (
                    <circle
                      cx={nx}
                      cy={ny}
                      r={14 + ping * 66}
                      fill="none"
                      stroke={COLORS.emerald}
                      strokeWidth={2 * (1 - ping)}
                      opacity={(1 - ping) * 0.6}
                    />
                  )}
                  {lineProg > 0.7 && (
                    <circle
                      cx={px}
                      cy={py}
                      r={5.5}
                      fill={COLORS.emerald}
                      opacity={Math.sin(pulseT * Math.PI)}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Central Hub Node */}
          <div
            style={{
              position: 'absolute',
              left: HUB.x - 76,
              top: HUB.y - 76,
              width: 152,
              height: 152,
              borderRadius: 32,
              backgroundColor: COLORS.ink,
              color: COLORS.inkOnDark,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 26px 56px rgba(17, 19, 18, 0.24)',
              border: `2px solid ${COLORS.emeraldBright}`,
              transform: `scale(${interpolate(hubEnter, [0, 1], [0.4, 1])})`,
              opacity: interpolate(hubEnter, [0, 0.3, 1], [0, 1, 1]),
            }}
          >
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 38,
                fontWeight: 800,
                color: COLORS.emeraldBright,
                lineHeight: 1,
              }}
            >
              CM
            </span>
            <span
              style={{
                marginTop: 6,
                fontFamily: FONTS.mono,
                fontSize: 12,
                letterSpacing: '0.16em',
                color: COLORS.inkOnDarkMuted,
              }}
            >
              HUB · KG
            </span>
          </div>

          {/* 5 University Cards */}
          {CAMPUSES.map((node, idx) => {
            const enter = spring({
              frame: frame - node.delay,
              fps,
              config: SPRING_BOUNCY,
            });
            const floatY = Math.sin(frame * 0.08 + idx * 1.4) * 5;

            return (
              <div
                key={node.code}
                style={{
                  position: 'absolute',
                  left: node.x,
                  top: node.y,
                  minWidth: 215,
                  padding: '16px 20px',
                  borderRadius: 16,
                  backgroundColor: COLORS.bgSurface,
                  border: `1.5px solid ${COLORS.ruleStrong}`,
                  boxShadow: '0 16px 36px rgba(17, 19, 18, 0.08)',
                  transform: `translateY(${floatY}px) scale(${interpolate(
                    enter,
                    [0, 1],
                    [0.62, 1]
                  )})`,
                  opacity: interpolate(enter, [0, 0.35, 1], [0, 1, 1]),
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 26,
                      fontWeight: 800,
                      color: COLORS.ink,
                    }}
                  >
                    {node.code}
                  </span>
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 999,
                      backgroundColor: node.tint,
                      color: node.accent,
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    ONLINE
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: FONTS.body,
                    fontSize: 14,
                    color: COLORS.inkMuted,
                  }}
                >
                  {node.fullName}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
