import React, { useState, useEffect } from 'react';
import { Volume2, Phone, MessageCircle, MapPin, Megaphone, Sparkles, Tag, Maximize2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

// டேட்டாபேஸில் விளம்பரங்கள் இல்லாவிட்டாலும் ஆப் காலியாகத் தெரியாமல் காக்கும் மாதிரி விளம்பரங்கள்
const FALLBACK_STARTER_ADS = [
  {
    id: 'starter-1',
    district: 'செங்கல்பட்டு',
    taluk: 'திருக்கழுக்குன்றம்',
    business_name: 'நம்ம பூமி 360° — 30 நாள் இலவச விளம்பரம்',
    ad_description: 'உங்கள் கடை, ரியல் எஸ்டேட் அல்லது விவசாயப் பொருட்களைத் தமிழில் பேசியே 1 நிமிடத்தில் விளம்பரம் செய்யுங்கள்!\nமுதல் 30 நாட்கள் முற்றிலும் இலவசம்.',
    phone_number: '9840000000',
    ad_tier: 'featured',
    extra_details: { is_starter: true, amount_info: '₹0 (30 நாட்கள் இலவசம்)' }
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

export default function LiveDistrictAds() {
  const [ads, setAds] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState('அனைத்தும்');
  const [loading, setLoading] = useState(true);
  const [playingId, setPlayingId] = useState(null);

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
          // ★ Featured விளம்பரங்களை முதலில் காட்டுதல்
          const sortedAds = [...data].sort((a, b) => {
            if (a.ad_tier === 'featured' && b.ad_tier !== 'featured') return -1;
            if (a.ad_tier !== 'featured' && b.ad_tier === 'featured') return 1;
            return 0;
          });
          setAds(sortedAds);
        } else {
          setAds(FALLBACK_STARTER_ADS);
        }
      } catch (err) {
        setAds(FALLBACK_STARTER_ADS);
      } finally {
        setLoading(false);
      }
    };

    fetchApprovedAds();
  }, []);

  const districts = ['அனைத்தும்', ...Array.from(new Set(ads.map((a) => a.district).filter(Boolean)))];

  const filteredAds =
    selectedDistrict === 'அனைத்தும்'
      ? ads
      : ads.filter((a) => a.district === selectedDistrict);

  // அந்த மாவட்டத்தில் விளம்பரம் இல்லாவிட்டால் Statewide Fallback காட்டுதல்
  const displayAds = filteredAds.length > 0 ? filteredAds : ads;

  const handlePlayAudio = (ad) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    if (playingId === ad.id) {
      window.speechSynthesis.cancel();
      setPlayingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const extra = ad.extra_details || {};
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

  if (loading) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 my-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-4 md:p-6 shadow-sm">
        {/* தலைப்பு & மாவட்டத் தேர்வு */}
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

        {/* விளம்பர கார்டுகள் */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayAds.map((ad) => {
            const extra = ad.extra_details || {};
            const photoUrl = extra.photo_url || ad.banner_image_url;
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
                  {photoUrl && (
                    <img
                      src={photoUrl}
                      alt={ad.business_name}
                      className="w-full h-40 object-cover rounded-xl mb-3 border border-slate-200"
                    />
                  )}

                  <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-md">
                      <MapPin className="w-3 h-3 shrink-0" /> {locationParts.join(' • ') || 'தமிழ்நாடு'}
                    </span>
                    {ad.ad_tier === 'featured' && (
                      <span className="text-[10px] font-extrabold bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full shrink-0">
                        ★ சிறப்பம்சம்
                      </span>
                    )}
                  </div>

                  {/* அளவு & விலை / கட்டணம் பேட்ஜ்கள் */}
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

                {/* ஆடியோ + Call / WhatsApp பட்டன்கள் */}
                <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handlePlayAudio(ad)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                      isPlaying
                        ? 'bg-red-600 text-white animate-pulse'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {isPlaying ? 'நிறுத்து' : 'ஆடியோ கேள்'}
                  </button>

                  {ad?.extra_details?.link ? (
                    <a
                      href={ad.extra_details.link}
                      className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                    >
                      இப்போதே இணைய →
                    </a>
                  ) : (
                    (callPhone || waPhone) && !ad?.extra_details?.is_starter && (
                      <div className="flex items-center gap-1.5">
                        {callPhone && (
                          <a
                            href={`tel:${callPhone}`}
                            className="p-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white"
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
    </section>
  );
}