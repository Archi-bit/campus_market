import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { cinemaSlit, zoomWarp } from './components/ZoomTransitions';
import { Scene1Opener } from './scenes/Scene1Opener';
import { Scene2Network } from './scenes/Scene2Network';
import { Scene3Showcase } from './scenes/Scene3Showcase';
import { Scene4Outro } from './scenes/Scene4Outro';
import { COLORS, SCENE_DURATIONS } from './theme';

export const CampusMarketReel: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: SCENE_DURATIONS.transition,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.ink }}>
      {/* Epic minimalist cinematic soundtrack synced to impacts & zoom transitions */}
      <Audio src={staticFile('soundtrack.wav')} volume={0.85} />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.opener}>
          <Scene1Opener />
        </TransitionSeries.Sequence>

        {/* Epic zoom-through warp from dark manifesto into the CM Hub */}
        <TransitionSeries.Transition
          presentation={zoomWarp({
            direction: 'in',
            accentColor: COLORS.emeraldBright,
          })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.network}>
          <Scene2Network />
        </TransitionSeries.Sequence>

        {/* Razor-sharp minimalist cinema aperture slit reveal */}
        <TransitionSeries.Transition
          presentation={cinemaSlit({ accentColor: COLORS.emerald })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.showcase}>
          <Scene3Showcase />
        </TransitionSeries.Sequence>

        {/* Epic zoom-through burst into obsidian launch outro */}
        <TransitionSeries.Transition
          presentation={zoomWarp({
            direction: 'in',
            accentColor: COLORS.emeraldBright,
          })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.outro}>
          <Scene4Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
