import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../theme';

type SwissGridProps = {
  variant: 'dark' | 'light';
  sectionCode: string;
  sectionLabel: string;
  showTicker?: boolean;
  gridScale?: number;
  scanBeam?: boolean;
};

export const SwissGrid: React.FC<SwissGridProps> = ({
  variant,
  sectionCode,
  sectionLabel,
  showTicker = false,
  gridScale = 1,
  scanBeam = false,
}) => {
  const frame = useCurrentFrame();
  const isDark = variant === 'dark';

  const lineColor = isDark
    ? 'rgba(250, 249, 246, 0.065)'
    : 'rgba(17, 19, 18, 0.065)';
  const frameBorder = isDark
    ? 'rgba(250, 249, 246, 0.14)'
    : 'rgba(17, 19, 18, 0.12)';
  const textColor = isDark ? COLORS.inkOnDarkMuted : COLORS.inkMuted;
  const accentColor = isDark ? COLORS.emeraldBright : COLORS.emerald;

  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.24);
  const tickerX = -(frame * 2.8) % 920;
  const beamX = interpolate(frame, [0, 140], [-35, 135]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Depth-parallax 80px Swiss Architectural Grid */}
      <div
        style={{
          position: 'absolute',
          inset: -120,
          transform: `scale(${gridScale})`,
          transformOrigin: '50% 50%',
          backgroundImage: `
            linear-gradient(to right, ${lineColor} 1px, transparent 1px),
            linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage:
            'radial-gradient(ellipse 85% 80% at 50% 50%, black 42%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 50% 50%, black 42%, transparent 100%)',
        }}
      />

      {/* Optional Minimalist Architectural Light Sweep */}
      {scanBeam && (
        <div
          style={{
            position: 'absolute',
            top: -150,
            bottom: -150,
            left: `${beamX}%`,
            width: 340,
            transform: 'skewX(-18deg)',
            background: isDark
              ? 'linear-gradient(90deg, transparent 0%, rgba(94, 224, 177, 0.065) 50%, transparent 100%)'
              : 'linear-gradient(90deg, transparent 0%, rgba(10, 107, 78, 0.045) 50%, transparent 100%)',
          }}
        />
      )}

      {/* Subtle Optical Cinema Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isDark
            ? 'radial-gradient(ellipse 75% 75% at 50% 50%, transparent 52%, rgba(5, 7, 6, 0.58) 100%)'
            : 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 62%, rgba(17, 19, 18, 0.08) 100%)',
        }}
      />

      {/* Outer editorial frame margin + minimal corner registration ticks */}
      <div
        style={{
          position: 'absolute',
          inset: 44,
          border: `1px solid ${frameBorder}`,
          borderRadius: 16,
        }}
      />

      {/* Top metadata bar */}
      <div
        style={{
          position: 'absolute',
          top: 64,
          left: 72,
          right: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: FONTS.mono,
          fontSize: 16,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: textColor,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: accentColor,
              opacity: pulse,
              boxShadow: isDark ? `0 0 14px ${accentColor}` : 'none',
            }}
          />
          <span
            style={{
              color: isDark ? COLORS.inkOnDark : COLORS.ink,
              fontWeight: 600,
            }}
          >
            CAMPUS MARKET
          </span>
          <span style={{ opacity: 0.45 }}>/</span>
          <span>BISHKEK P2P</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span>{sectionLabel}</span>
          <span
            style={{
              padding: '4px 10px',
              borderRadius: 6,
              border: `1px solid ${frameBorder}`,
              color: accentColor,
              fontWeight: 600,
            }}
          >
            {sectionCode}
          </span>
        </div>
      </div>

      {/* Optional bottom kinetic ticker */}
      {showTicker && (
        <div
          style={{
            position: 'absolute',
            bottom: 62,
            left: 72,
            right: 72,
            overflow: 'hidden',
            borderTop: `1px solid ${frameBorder}`,
            paddingTop: 14,
            opacity: interpolate(frame, [10, 26], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: 48,
              whiteSpace: 'nowrap',
              transform: `translateX(${tickerX}px)`,
              fontFamily: FONTS.mono,
              fontSize: 15,
              letterSpacing: '0.14em',
              color: textColor,
            }}
          >
            {[0, 1, 2].map((repeat) => (
              <React.Fragment key={repeat}>
                <span>AIU</span>
                <span style={{ color: accentColor }}>●</span>
                <span>AUCA</span>
                <span style={{ color: accentColor }}>●</span>
                <span>KRSU</span>
                <span style={{ color: accentColor }}>●</span>
                <span>KSTU</span>
                <span style={{ color: accentColor }}>●</span>
                <span>BSU</span>
                <span style={{ color: accentColor }}>●</span>
                <span>BUY · SELL · SWAP</span>
                <span style={{ color: accentColor }}>●</span>
                <span>0% КОМИССИЯ</span>
                <span style={{ color: accentColor }}>●</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
