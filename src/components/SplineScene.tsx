'use client';

import Spline from '@splinetool/react-spline';

export default function SplineScene() {
    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Spline scene="https://prod.spline.design/DNjl6L33lGsKvNNn/scene.splinecode" />
            <div id="spline-cover" style={{
                position: 'absolute',
                bottom: '10px',
                right: '10px',
                width: '160px',
                height: '60px',
                backgroundColor: '#000000', // Matches Hero bg
                zIndex: 100,
                pointerEvents: 'none', // Allow clicks to pass through if needed, though usually we want to block clicks on the logo
            }} />
        </div>
    );
}
