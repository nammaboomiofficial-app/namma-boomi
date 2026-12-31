import { useCurrentFrame, useVideoConfig, interpolate, Img, Audio, staticFile } from 'remotion';

export default function TamilPromoComp({ businessName, offerText, location, logoUrl, themeColor }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. லோகோ அனிமேஷன் (தொடக்கம்: 0 முதல் 20 பிரேம்கள் வரை)
  const logoOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const logoScale = interpolate(frame, [0, 20], [0.5, 1], { extrapolateRight: 'clamp' });

  // 2. நிறுவனத்தின் பெயர் அனிமேஷன் (தொடக்கம்: 15 முதல் 35 பிரேம்கள் வரை)
  const titleOpacity = interpolate(frame, [15, 35], [0, 1], { extrapolateRight: 'clamp' });
  const titleTranslateY = interpolate(frame, [15, 35], [30, 0], { extrapolateRight: 'clamp' });

  // 3. ஆஃபர் டெக்ஸ்ட் அனிமேஷன் (தொடக்கம்: 30 முதல் 50 பிரேம்கள் வரை)
  const offerOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' });
  const offerTranslateY = interpolate(frame, [30, 50], [30, 0], { extrapolateRight: 'clamp' });

  // 4. லொகேஷன் பேட்ஜ் அனிமேஷன் (தொடக்கம்: 45 முதல் 65 பிரேம்கள் வரை)
  const locationOpacity = interpolate(frame, [45, 65], [0, 1], { extrapolateRight: 'clamp' });

  const primaryColor = themeColor || '#00e676';
  const bgColor = '#0f172a'; // மாடர்ன் டார்க் கலர்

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
      padding: '50px',
      textAlign: 'center',
    }}>
      {/* Remotion அதிகாரப்பூர்வ ஆடியோ காம்போனென்ட் */}
      <Audio src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" volume={0.6} />

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '1000px' }}>
        
        {/* லோகோ */}
        {logoUrl && (
          <Img 
            src={logoUrl} 
            style={{ 
              width: '140px', 
              height: '140px', 
              borderRadius: '50%', 
              objectFit: 'cover', 
              marginBottom: '30px', 
              border: `4px solid ${primaryColor}`,
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
              opacity: logoOpacity,
              transform: `scale(${logoScale})`
            }} 
          />
        )}

        {/* நிறுவனத்தின் பெயர் */}
        <h1 style={{ 
          fontSize: '60px', 
          fontWeight: '800',
          color: primaryColor, 
          marginBottom: '20px',
          opacity: titleOpacity,
          transform: `translateY(${titleTranslateY}px)`,
          lineHeight: '1.2'
        }}>
          {businessName || 'நம்ம பூமி 360° விளம்பரம்'}
        </h1>

        {/* ஆஃபர் அல்லது சேவைகள் */}
        <p style={{ 
          fontSize: '38px', 
          color: '#f8fafc', 
          marginBottom: '35px',
          opacity: offerOpacity,
          transform: `translateY(${offerTranslateY}px)`,
          lineHeight: '1.4'
        }}>
          {offerText || 'சிறப்பான சேவைகள் - தரமான விலை!'}
        </p>

        {/* இருப்பிடம் */}
        <div style={{ 
          fontSize: '28px', 
          color: primaryColor, 
          background: 'rgba(0, 230, 118, 0.1)', 
          padding: '12px 30px', 
          borderRadius: '50px',
          border: `1px solid ${primaryColor}`,
          opacity: locationOpacity,
          fontWeight: '600'
        }}>
          📍 {location || 'தமிழ்நாடு'}
        </div>

      </div>
    </div>
  );
}