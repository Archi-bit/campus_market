import React from 'react';
import { Composition } from 'remotion';
import { CampusMarketReel } from './CampusMarketReel';
import { TOTAL_DURATION_FRAMES } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CampusMarketReel"
        component={CampusMarketReel}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
