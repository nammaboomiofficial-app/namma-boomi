import { useCurrentFrame, useVideoConfig, interpolate, Img, Audio, staticFile } from 'remotion';

export default function TamilPromoComp({ businessName, offerText, location, logoUrl, themeColor }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(frame, [0, 30], [0.8, 1], {
    extrapolateRight: 'clamp',
  });

  const primaryColor = themeColor || '#ffcc00';
  const bgColor = '#15172a';

  return (
    <div style={{
      flex: 1,
      backgroundColor: bgColor,
      fontFamily: 'Noto Sans Tamil, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white',
      padding: '40px',
      textAlign: 'center',
    }}>
      {/* பின்னணி இசை (Background Music) */}
      <audio src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" controls style={{ display: 'none' }} autoPlay />

      <div style={{ opacity, transform: `scale(${scale})`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {logoUrl && (
          <Img 
            src={logoUrl} 
            style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', marginBottom: '25px', border: `3px solid ${primaryColor}` }} 
          />
        )}

        <h1 style={{ fontSize: '64px', color: primaryColor, marginBottom: '20px' }}>
          {businessName || 'நம்ம பூமி 360° விளம்பரம்'}
        </h1>
        <p style={{ fontSize: '40px', color: '#ffffff', marginBottom: '30px' }}>
          {offerText || 'சிறப்பான சேவைகள் - தரமான விலை!'}
        </p>
        <span style={{ fontSize: '28px', color: '#00e676', background: 'rgba(0,230,118,0.1)', padding: '10px 20px', borderRadius: '10px' }}>
          📍 {location || 'தமிழ்நாடு'}
        </span>
      </div>
    </div>
  );
}