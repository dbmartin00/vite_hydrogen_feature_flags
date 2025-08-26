import React from 'react';
import { useSplitFlag } from '../hooks/useSplitFlag';

// Fallbacks if flag/config are missing
const DEFAULT_HEADLINE = "Welcome to David's Pillow Emporium!";
const DEFAULT_IMAGE = '/images/default-hero.jpg';
const FLAG_NAME = 'hydrogen';

export default function Splash() {
  const { ready, treatment, config } = useSplitFlag(FLAG_NAME);
  console.log('read, treatment, config - ' + ready + ',' + treatment + ',' + JSON.stringify(config, null, 2));

  const headline = config?.headline ?? DEFAULT_HEADLINE;
  const imageSrc = config?.image ?? DEFAULT_IMAGE;

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
        background: '#0b0c10',
        color: '#f0f3f5',
      }}
    >
      <div
        style={{
          maxWidth: 960,
          width: '100%',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
          }}
        >
          <img
            src={imageSrc}
            alt="Splash"
            style={{ width: '100%', height: 'min(60vh, 520px)', objectFit: 'cover', display: 'block' }}
          />
        </div>

        <h1 style={{ marginTop: 20, fontSize: 36, fontWeight: 800 }}>
          {headline}
        </h1>

        <p style={{ opacity: 0.8, marginTop: 8 }}>
          {ready ? `flag: "${FLAG_NAME}" → treatment: ${treatment}` : 'loading feature flags…'}
        </p>
      </div>
    </section>
  );
}

