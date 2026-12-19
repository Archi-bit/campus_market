import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate } from 'remotion';
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';
import { COLORS } from '../theme';

type ZoomWarpProps = {
  direction: 'in' | 'out';
  accentColor?: string;
};

const ZoomWarpComponent: React.FC<
  TransitionPresentationComponentProps<ZoomWarpProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const isEntering = presentationDirection === 'entering';
  const dir = passedProps.direction;
  const accent = passedProps.accentColor ?? COLORS.emeraldBright;

  // Dramatic speed-ramped curve: slow start -> whip acceleration -> crisp settle
  const p = Easing.bezier(0.76, 0, 0.24, 1)(presentationProgress);

  const style = useMemo<React.CSSProperties>(() => {
    if (dir === 'in') {
      if (!isEntering) {
        // Exiting scene blasts past camera lens
        const scale = interpolate(p, [0, 1], [1, 2.35]);
        const blur = interpolate(p, [0.15, 0.9], [0, 10], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const opacity = interpolate(p, [0.35, 0.85], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return {
          transform: `scale(${scale})`,
          filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
          opacity,
          transformOrigin: '50% 50%',
        };
      }
      // Entering scene settles from seamless macro overscale (zero viewport edges!)
      const scale = interpolate(p, [0, 1], [1.34, 1]);
      const blur = interpolate(p, [0.1, 0.72], [8, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const opacity = interpolate(p, [0.18, 0.65], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return {
        transform: `scale(${scale})`,
        filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
        opacity,
        transformOrigin: '50% 50%',
      };
    }

    // dir === 'out': Dramatic camera pull-back reveal
    if (!isEntering) {
      const scale = interpolate(p, [0, 1], [1, 0.62]);
      const rotX = interpolate(p, [0, 1], [0, 12]);
      const opacity = interpolate(p, [0.25, 0.85], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return {
        transform: `perspective(1400px) scale(${scale}) rotateX(${rotX}deg)`,
        opacity,
        transformOrigin: '50% 50%',
      };
    }
    const scale = interpolate(p, [0, 1], [1.48, 1]);
    const blur = interpolate(p, [0.08, 0.68], [7, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const opacity = interpolate(p, [0.16, 0.62], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return {
      transform: `scale(${scale})`,
      filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
      opacity,
      transformOrigin: '50% 50%',
    };
  }, [dir, isEntering, p]);

  // Razor-minimal optical flare flash precisely at cut midpoint
  const flareOpacity = isEntering
    ? interpolate(presentationProgress, [0.25, 0.5, 0.82], [0, 0.85, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={style}>{children}</AbsoluteFill>
      {flareOpacity > 0.01 && (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
          {/* Horizontal anamorphic optical streak */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '50%',
              height: 3,
              transform: `translateY(-50%) scaleX(${interpolate(
                presentationProgress,
                [0.25, 0.55, 0.85],
                [0.15, 1.15, 0.4],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              )})`,
              background: `linear-gradient(90deg, transparent 0%, ${accent} 50%, transparent 100%)`,
              boxShadow: `0 0 36px 8px ${accent}`,
              opacity: flareOpacity,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const zoomWarp = (
  props: ZoomWarpProps
): TransitionPresentation<ZoomWarpProps> => {
  return {
    component: ZoomWarpComponent,
    props,
  };
};

type CinemaSlitProps = {
  accentColor?: string;
};

const CinemaSlitComponent: React.FC<
  TransitionPresentationComponentProps<CinemaSlitProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const isEntering = presentationDirection === 'entering';
  const accent = passedProps.accentColor ?? COLORS.emeraldBright;
  const p = Easing.bezier(0.76, 0, 0.24, 1)(presentationProgress);

  if (!isEntering) {
    const scale = interpolate(p, [0, 1], [1, 0.88]);
    const opacity = interpolate(p, [0.4, 0.95], [1, 0.2], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return (
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const insetY = interpolate(p, [0, 1], [50, 0]);
  const innerScale = interpolate(p, [0, 1], [1.22, 1]);
  const lineOpacity = interpolate(p, [0, 0.15, 0.8, 1], [0, 1, 0.9, 0]);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: `inset(${insetY}% 0% ${insetY}% 0%)`,
          WebkitClipPath: `inset(${insetY}% 0% ${insetY}% 0%)`,
          transform: `scale(${innerScale})`,
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Razor-thin emerald aperture edges */}
      {lineOpacity > 0.01 && (
        <AbsoluteFill style={{ pointerEvents: 'none', opacity: lineOpacity }}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${insetY}%`,
              height: 2,
              background: `linear-gradient(90deg, transparent 5%, ${accent} 50%, transparent 95%)`,
              boxShadow: `0 0 24px ${accent}`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: `${insetY}%`,
              height: 2,
              background: `linear-gradient(90deg, transparent 5%, ${accent} 50%, transparent 95%)`,
              boxShadow: `0 0 24px ${accent}`,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const cinemaSlit = (
  props: CinemaSlitProps = {}
): TransitionPresentation<CinemaSlitProps> => {
  return {
    component: CinemaSlitComponent,
    props,
  };
};
