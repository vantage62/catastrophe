'use client';

import ShapeWaves from './ShapeWaves';

export default function Background() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <ShapeWaves
        text="</>"
        fontFamily='Geist, "Geist Sans", system-ui, sans-serif'
        fontWeight={500}
        textSize={0.6}
        shapes="mixed"
        cellSize={10}
        dotSize={0.75}
        color="#929292"
        hoverColor="#ffffff"
        backgroundColor="#120f17"
        speed={1}
        scale={1}
        contrast={1}
        brightness={0.4}
        flow={0}
        direction={0}
        fade={0.25}
        interactive={true}
        splashRadius={40}
        splashStrength={0.4}
        glow={0.35}
        intro={true}
        introDuration={1.6}
        paused={false}
      />
    </div>
  );
}