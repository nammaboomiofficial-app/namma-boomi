import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2, Phone, MessageCircle, MapPin, Megaphone,
  Sparkles, Tag, Maximize2, Image as ImageIcon, Download, Share2, X
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const FALLBACK_STARTER_ADS = [
  {
    id: 'starter-1',
    district: 'செங்கல்பட்டு',
    taluk: 'திருக்கழுக்குன்றம்',
    business_name: 'நம்ம பூமி 360° — எளிய தமிழ் வாய்ஸ் விளம்பரம்',
    ad_description: 'உங்கள் கடை, ரியல் எஸ்டேட் அல்லது விவசாயப் பொருட்களைத் தமிழில் பேசியே 1 நிமிடத்தில் விளம்பரம் செய்யுங்கள்!\nமுதல் 30 நாட்கள் முற்றிலும் இலவசம்.',
    phone_number: '9840000000',
    ad_tier: 'featured',
    extra_details: { is_starter: true, amount_info: 'அடிப்படை வசதி & எளிய தொடக்கம்' }
  },
  {
    id: 'starter-2',
    district: 'காஞ்சிபுரம்',
    taluk: 'காஞ்சிபுரம்',
    business_name: 'தாலுகா பார்ட்னர் வாய்ப்பு (75% + 50% கமிஷன்)',
    ad_description: 'உங்கள் தாலுகாவின் அதிகாரப்பூர்வ நம்ம பூமி 360° டிஜிட்டல் பார்ட்னராக இணையுங்கள்.\nமுதல் மாதம் 75% மற்றும் தொடர்ந்து 50% வருமானம்!',
    phone_number: '9840000000',
    ad_tier: 'featured',
    extra_details: { is_starter: true, link: '/partner-apply', amount_info: '₹2,999 / வாழ்நாள்' }
  }
];

const generateAdPosterDataUrl = async (ad) => {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');

  const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1080);
  bgGrad.addColorStop(0, '#022c22');
  bgGrad.addColorStop(0.5, '#0f172a');
  bgGrad.addColorStop(1, '#064e3b');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1080);

  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 10;
  ctx.strokeRect(28, 28, 1024, 1024);

  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(28, 28, 1024, 96);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 38px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('நம்ம பூமி 360° — உள்ளூர் சிறப்பு அறிவிப்பு', 540, 88);

  const extra = ad.extra_details || {};
  const locationParts = [
    ad.district,
    ad.taluk,
    extra.village,
    extra.pincode ? `(${extra.pincode})` : ''
  ].filter(Boolean);
  const locationText = `📍 ${locationParts.join(' • ') || 'தமிழ்நாடு'}`;

  ctx.fillStyle = '#10b981';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText(locationText.slice(0, 52), 540, 180);

  let currentY = 225;

  const photoUrl = extra.photo_url || ad.banner_image_url;
  if (photoUrl) {
    try {
      const img = await new Promise((resolve, reject) => {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = photoUrl;
      });

      const boxW = 920;
      const boxH = 310;
      const boxX = 80;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(boxX, currentY, boxW, boxH, 24);
      ctx.clip();
      ctx.drawImage(img, boxX, currentY, boxW, boxH);
      ctx.restore();

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(boxX, currentY, boxW, boxH, 24);
      ctx.stroke();

      currentY += boxH + 45;
    } catch {
      currentY += 20;
    }
  } else {
    currentY += 35;
  }

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText((ad.business_name || '').slice(0, 34), 540, currentY);
  currentY += 52;

  const sizeLabel = extra.size_info || extra.ad_size;
  const amountLabel = extra.amount_info || extra.amount;
  const badgeLine = [
    sizeLabel ? `📐 ${sizeLabel}` : '',
    amountLabel ? `💰 ${amountLabel}` : ''
  ].filter(Boolean).join('   |   ');

  if (badgeLine) {
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(badgeLine.slice(0, 44), 540, currentY);
    currentY += 54;
  }

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '28px sans-serif';
  const rawDesc = (ad.ad_description || '')
    .replace(/[📢📍🏷️📐💰✨📞]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  const words = rawDesc.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > 900) {
      lines.push(line);
      line = word;
      if (lines.length >= 4) break;
    } else {
      line = testLine;
    }
  }
  if (line && lines.length < 4) lines.push(line);

  for (const l of lines) {
    ctx.fillText(l, 540, currentY);
    currentY += 42;
  }

  ctx.fillStyle = '#065f46';
  ctx.beginPath();
  ctx.roundRect(70, 895, 940, 125, 24);
  ctx.fill();

  const phoneDisplay = (ad.phone_number || '').trim();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px sans-serif';
  ctx.fillText(
    phoneDisplay && phoneDisplay !== '9840000000'
      ? `📞 தொடர்புக்கு: ${phoneDisplay}`
      : '🌐 nammaboomi360.com',
    540,
    952
  );

  ctx.fillStyle = '#a7f3d0';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('உங்கள் ஊர் விளம்பரங்களைப் பார்க்க & பதிவிட: nammaboomi360.com', 540, 996);

  return canvas.toDataURL('image/png');
};

export default function LiveDistrictAds() {
  const [ads, setAds] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState('அனைத்தும்');
  const [loading, setLoading] = useState(true);
  const [playingId, setPlayingId] = useState(null);

  const [posterModalAd, setPosterModalAd] = useState(null);
  const [posterDataUrl, setPosterDataUrl] = useState('');
  const [generatingPoster, setGeneratingPoster] = useState(false);

  const audioPlayerRef = useRef(null);

  useEffect(() => {
    const fetchApprovedAds = async () => {
      try {
        const { data, error } = await supabase
          .from('module_advertisements')
          .select('*')
          .eq('status', 'approved')
          .order('created_at', { ascending: false })
          .limit(30);

        if (!error && data && data.length > 0) {
          const sortedAds = [...data].sort((a, b) => {
            if (a.ad_tier === 'featured' && b.ad_tier !== 'featured') return -1;
            if (a.ad_tier !== 'featured' && b.ad_tier === 'featured') return 1;
            return 0;
          });
          setAds(sortedAds);
        } else {
          setAds(FALLBACK_STARTER_ADS);
        }
      } catch {
        setAds(FALLBACK_STARTER_ADS);
      } finally {
        setLoading(false);
      }
    };

    fetchApprovedAds();

    return () => {
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
        audioPlayerRef.current = null;
      }
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopAllAudio = () => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      audioPlayerRef.current.currentTime = 0;
      audioPlayerRef.current = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setPlayingId(null);
  };

  const districts = ['அனைத்தும்', ...Array.from(new Set(ads.map((a) => a.district).filter(Boolean)))];

  const filteredAds =
    selectedDistrict === 'அனைத்தும்'
      ? ads
      : ads.filter((a) => a.district === selectedDistrict);

  const displayAds = filteredAds.length > 0 ? filteredAds : ads;

  const handlePlayAudio = (ad) => {
    if (typeof window === 'undefined') return;

    if (playingId === ad.id) {
      stopAllAudio();
      return;
    }

    stopAllAudio();

    const extra = ad.extra_details || {};
    const voiceUrl = extra.voice_url;

    if (voiceUrl) {
      const player = new Audio(voiceUrl);
      audioPlayerRef.current = player;
      player.onended = () => {
        setPlayingId(null);
        audioPlayerRef.current = null;
      };
      player.onerror = () => {
        setPlayingId(null);
        audioPlayerRef.current = null;
      };
      setPlayingId(ad.id);
      player.play().catch(() => {
        setPlayingId(null);
      });
      return;
    }

    if (!window.speechSynthesis) return;

    const locationText = [ad.district, ad.taluk, extra.village].filter(Boolean).join(', ');
    const cleanDesc = (ad.ad_description || '').replace(/\n+/g, '. ');

    const utterance = new SpeechSynthesisUtterance(
      `வணக்கம்! ${locationText || 'தமிழ்நாடு'} சிறப்பு அறிவிப்பு. ${ad.business_name}. ${cleanDesc}.`
    );
    utterance.lang = 'ta-IN';
    utterance.rate = 0.95;
    utterance.onend = () => setPlayingId(null);
    utterance.onerror = () => setPlayingId(null);
    setPlayingId(ad.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleOpenPosterModal = async (ad) => {
    setPosterModalAd(ad);
    setPosterDataUrl('');
    setGeneratingPoster(true);
    try {
      const dataUrl = await generateAdPosterDataUrl(ad);
      setPosterDataUrl(dataUrl);
    } catch (err) {
      console.error('Poster generation error:', err);
    } finally {
      setGeneratingPoster(false);
    }
  };

  const handleDownloadPoster = () => {
    if (!posterDataUrl || !posterModalAd) return;
    const link = document.createElement('a');
    link.href = posterDataUrl;
    link.download = `NammaBoomi360-${(posterModalAd.business_name || 'Ad').replace(/\s+/g, '_')}.png`;
    link.click();
  };

  const handleSharePosterWhatsApp = async () => {
    if (!posterModalAd) return;
    const extra = posterModalAd.extra_details || {};
    const loc = [posterModalAd.district, posterModalAd.taluk, extra.village].filter(Boolean).join(', ');
    const shareText = `📢 *${posterModalAd.business_name}*\n📍 இடம்: ${loc || 'தமிழ்நாடு'}\n${posterModalAd.ad_description}\n📞 தொடர்புக்கு: ${posterModalAd.phone_number || ''}\n\n🌐 மேலும் விவரங்களுக்கு: https://nammaboomi360.com`;

    if (typeof navigator !== 'undefined' && navigator.share && posterDataUrl) {
      try {
        const res = await fetch(posterDataUrl);
        const blob = await res.blob();
        const file = new File([blob], 'nammaboomi360-ad.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: posterModalAd.business_name,
            text: shareText,
            files: [file],
          });
          return;
        }
      } catch {}
    }

    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank');
  };

  if (loading) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 my-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-4 md:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" /> நேரலை உள்ளூர் விளம்பரங்கள் (Live Radio & Banner Ads)
            </span>
            <h2 className="text-lg md:text-xl font-extrabold text-slate-900 mt-1 flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-amber-500" /> உங்கள் மாவட்ட சிறப்பு அறிவிப்புகள்
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {districts.slice(0, 8).map((dist) => (
              <button
                key={dist}
                type="button"
                onClick={() => setSelectedDistrict(dist)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                  selectedDistrict === dist
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {dist}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayAds.map((ad) => {
            const extra = ad.extra_details || {};
            const photoUrl = extra.photo_url || ad.banner_image_url;
            const hasOriginalVoice = Boolean(extra.voice_url);
            const isPlaying = playingId === ad.id;
            const callPhone = (ad.phone_number || '').replace(/\D/g, '');
            const waPhone = (ad.whatsapp_number || extra.whatsapp_number || ad.phone_number || '').replace(/\D/g, '');
            const sizeLabel = extra.size_info || extra.ad_size;
            const amountLabel = extra.amount_info || extra.amount;
            const locationParts = [
              ad.district,
              ad.taluk,
              extra.village,
              extra.pincode ? `(${extra.pincode})` : ''
            ].filter(Boolean);

            return (
              <div
                key={ad.id}
                className={`rounded-2xl border p-4 flex flex-col justify-between transition hover:shadow-md ${
                  ad.ad_tier === 'featured'
                    ? 'bg-gradient-to-br from-amber-50/70 via-white to-emerald-50/40 border-amber-300'
                    : 'bg-slate-50/60 border-slate-200'
                }`}
              >
                <div>
                  {/* 🎬 வீடியோ இருந்தால் வீடியோ பிளேயர், இல்லை என்றால் புகைப்படம் காட்டும் பகுதி */}
                  {ad.video_url || extra.video_url ? (
                    <div className="w-full h-44 bg-black rounded-xl overflow-hidden mb-3 border border-slate-200">
                      <video
                        src={ad.video_url || extra.video_url}
                        controls
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={ad.business_name}
                      className="w-full h-40 object-cover rounded-xl mb-3 border border-slate-200"
                    />
                  ) : null}

                  <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-md">
                      <MapPin className="w-3 h-3 shrink-0" /> {locationParts.join(' • ') || 'தமிழ்நாடு'}
                    </span>
                    <div className="flex items-center gap-1">
                      {hasOriginalVoice && (
                        <span className="text-[10px] font-bold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full">
                          🎙️ அசல் குரல்
                        </span>
                      )}
                      {ad.ad_tier === 'featured' && (
                        <span className="text-[10px] font-extrabold bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full shrink-0">
                          ★ சிறப்பம்சம்
                        </span>
                      )}
                    </div>
                  </div>

                  {(sizeLabel || amountLabel || extra.ad_category) && (
                    <div className="flex items-center gap-1.5 flex-wrap mb-2">
                      {extra.ad_category && (
                        <span className="text-[10px] font-bold bg-slate-200/80 text-slate-700 px-2 py-0.5 rounded">
                          {extra.ad_category}
                        </span>
                      )}
                      {sizeLabel && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                          <Maximize2 className="w-2.5 h-2.5" /> {sizeLabel}
                        </span>
                      )}
                      {amountLabel && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                          <Tag className="w-2.5 h-2.5" /> {amountLabel}
                        </span>
                      )}
                    </div>
                  )}

                  <h3 className="text-sm font-extrabold text-slate-900">{ad.business_name}</h3>
                  <p className="text-xs text-slate-700 mt-1.5 leading-relaxed whitespace-pre-line line-clamp-5">
                    {ad.ad_description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between gap-1.5">
                  <button
                    type="button"
                    onClick={() => handlePlayAudio(ad)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition ${
                      isPlaying
                        ? 'bg-red-600 text-white animate-pulse'
                        : 'bg-white shadow-sm hover:bg-slate-100 text-slate-900'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {isPlaying ? 'நிறுத்து' : 'ஆடியோ'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenPosterModal(ad)}
                    className="py-2 px-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1 transition"
                    title="WhatsApp HD போஸ்டர் உருவாக்கிப் பகிர்"
                  >
                    <ImageIcon className="w-3.5 h-3.5" /> போஸ்டர்
                  </button>

                  {ad?.extra_details?.link ? (
                    <a
                      href={ad.extra_details.link}
                      className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                    >
                      இணைக →
                    </a>
                  ) : (
                    (callPhone || waPhone) && !ad?.extra_details?.is_starter && (
                      <div className="flex items-center gap-1">
                        {callPhone && (
                          <a
                            href={`tel:${callPhone}`}
                            className="p-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white"
                            title="அழைக்க"
                          >
                            <Phone className="w-4 h-4" />
                          </a>
                        )}
                        {waPhone && (
                          <a
                            href={`https://wa.me/91${waPhone.slice(-10)}?text=${encodeURIComponent(
                              `வணக்கம்! நம்ம பூமி 360° ஆப்பில் உங்கள் "${ad.business_name}" விளம்பரத்தைப் பார்த்தேன். மேல் விவரம் வேண்டும்.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white"
                            title="WhatsApp"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    )
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {posterModalAd && (
        <div className="fixed inset-0 z-50 bg-slate-50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white shadow-sm border border-emerald-200 rounded-3xl max-w-md w-full p-5 text-slate-900 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-extrabold text-emerald-800 flex items-center gap-1.5">
                🖼️ WhatsApp HD போஸ்டர் கார்டு
              </h3>
              <button
                type="button"
                onClick={() => setPosterModalAd(null)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 rounded-2xl p-2 border border-slate-200 flex items-center justify-center min-h-[280px]">
              {generatingPoster ? (
                <p className="text-xs text-emerald-800 animate-pulse">✨ HD போஸ்டர் தயாராகிறது...</p>
              ) : posterDataUrl ? (
                <img
                  src={posterDataUrl}
                  alt="Generated Ad Poster"
                  className="w-full max-h-[340px] object-contain rounded-xl"
                />
              ) : (
                <p className="text-xs text-red-400">போஸ்டர் உருவாக்க முடியவில்லை.</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={!posterDataUrl}
                onClick={handleDownloadPoster}
                className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4 text-emerald-800" /> டவுன்லோடு (PNG)
              </button>
              <button
                type="button"
                disabled={!posterDataUrl}
                onClick={handleSharePosterWhatsApp}
                className="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5"
              >
                <Share2 className="w-4 h-4" /> WhatsApp-ல் பகிர்
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
