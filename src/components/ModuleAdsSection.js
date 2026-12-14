import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { getWhatsAppUrl } from '../config';
import DISTRICT_TALUKS from '../data/tnTaluksData.json';

const MODULE_CATEGORIES = [
  { key: 'all', label: 'அனைத்தும்', icon: '🌐' },
  { key: 'realestate', label: 'ரியல் எஸ்டேட்', icon: '🏡' },
  { key: 'agriculture', label: 'விவசாயம்', icon: '🌾' },
  { key: 'finance', label: 'வணிகம் & நிதி', icon: '💼' },
  { key: 'vehicles', label: 'வாகனங்கள்', icon: '🚗' },
  { key: 'machinery', label: 'இயந்திரங்கள்', icon: '⚙️' },
  { key: 'jobs', label: 'வேலைவாய்ப்பு', icon: '👔' },
  { key: 'services', label: 'சேவைகள்', icon: '🛠️' },
  { key: 'building', label: 'கட்டுமானம்', icon: '🏗️' },
  { key: 'livestock', label: 'கால்நடைகள்', icon: '🐄' },
  { key: 'food', label: 'உணவு & தானியங்கள்', icon: '🍲' },
  { key: 'education', label: 'கல்வி', icon: '📚' }
];

const MODULE_SUB_CATEGORIES_MAP = {
  realestate: [
    { key: 'realestate', label: 'அனைத்து நிலங்கள்', icon: '📍' },
    { key: 'plots', label: 'DTCP மனைகள்', icon: '📐' },
    { key: 'agri_land', label: 'விவசாய பூமி', icon: '🌾' },
    { key: 'villa', label: 'வீடு / வில்லா', icon: '🏠' },
    { key: 'commercial', label: 'வணிக இடங்கள்', icon: '🏢' },
  ],
  finance: [
    { key: 'all', label: 'அனைத்து நிதி', icon: '💰' },
    { key: 'land_loan', label: 'நிலக்கடன்', icon: '🏡' },
    { key: 'business_loan', label: 'தொழில் கடன்', icon: '💼' },
    { key: 'personal_loan', label: 'தனிநபர் கடன்', icon: '👤' },
    { key: 'msme', label: 'MSME மானியம்', icon: '📜' },
  ],
  agriculture: [
    { key: 'all', label: 'அனைத்து விவசாயம்', icon: '🌾' },
    { key: 'seeds', label: 'நாட்டு விதைகள் & நாற்று', icon: '🌱' },
    { key: 'organic_fertilizer', label: 'இயற்கை உரம்', icon: '🧪' },
    { key: 'machinery', label: 'டிராக்டர் / வாடகை', icon: '🚜' },
    { key: 'livestock', label: 'கால்நடைகள்', icon: '🐄' },
  ],
  education: [
    { key: 'all', label: 'அனைத்துக் கல்வி', icon: '🎓' },
    { key: 'schools_colleges', label: 'பள்ளிகள் & கல்லூரிகள்', icon: '🏫' },
    { key: 'coaching_tuition', label: 'டியூஷன் & பயிற்சி', icon: '📚' },
  ],
  jobs: [
    { key: 'all', label: 'அனைத்து வேலைகள்', icon: '💼' },
    { key: 'field_work', label: 'களப்பணி & மார்க்கெட்டிங்', icon: '🛵' },
    { key: 'driver_operator', label: 'ஓட்டுநர் / ஆபரேட்டர்', icon: '🚚' },
  ]
};

const getSubCategoriesForModule = (currentKey) => {
  return MODULE_SUB_CATEGORIES_MAP[currentKey] || MODULE_CATEGORIES;
};

const ALL_DISTRICT_NAMES = Object.keys(DISTRICT_TALUKS);

export default function ModuleAdsSection({ 
  selectedDistrict: propDistrict, 
  moduleKey = 'all', 
  title = "உள்ளூர் வர்த்தக விளம்பரங்கள்" 
}) {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState(moduleKey);
  const [currentDistrict, setCurrentDistrict] = useState(propDistrict || 'அனைத்தும்');
  const [selectedTaluk, setSelectedTaluk] = useState('அனைத்தும்');
  const [revealedNumbers, setRevealedNumbers] = useState({});

  useEffect(() => {
    setActiveCategory(moduleKey);
  }, [moduleKey]);

  useEffect(() => {
    if (propDistrict) {
      setCurrentDistrict(propDistrict);
    }
  }, [propDistrict]);

  useEffect(() => {
    setSelectedTaluk('அனைத்தும்');
  }, [currentDistrict]);

  // 🛡️ Supabase-லிருந்து 'approved' ஆன விளம்பரங்களை மட்டும் நேரடியாக எடுக்கும் பகுதி (API தேவையில்லை!)
  useEffect(() => {
    async function fetchApprovedAds() {
      try {
        setLoading(true);
        
        let query = supabase
          .from('module_advertisements')
          .select('*')
          .eq('status', 'approved')
          .order('created_at', { ascending: false });

        if (currentDistrict && currentDistrict !== 'அனைத்தும்') {
          query = query.eq('district', currentDistrict);
        }
        if (selectedTaluk && selectedTaluk !== 'அனைத்தும்') {
          query = query.eq('taluk', selectedTaluk);
        }
        if (activeCategory && activeCategory !== 'all') {
          query = query.eq('module_key', activeCategory);
        }

        const { data, error } = await query;
        if (error) throw error;

        // 🔍 டேட்டாபேஸில் இருந்து என்ன தரவுகள் வருகிறது என்பதைப் பார்க்க
        console.log("Supabase விளம்பரங்கள் தரவு:", data);

        setAds(data || []);
      } catch (err) {
        console.warn('விளம்பரங்கள் பெறுவதில் பிழை:', err);
        setAds([]);
      } finally {
        setLoading(false);
      }
    }

    fetchApprovedAds();
  }, [currentDistrict, selectedTaluk, activeCategory]);

  const handleReveal = (adId) => {
    setRevealedNumbers(prev => ({ ...prev, [adId]: true }));
  };

  const maskPhoneNumber = (phone) => {
    if (!phone) return '';
    const clean = phone.toString().trim();
    if (clean.length <= 5) return clean;
    return clean.slice(0, 5) + 'XXXXX';
  };

  const availableTaluks = (currentDistrict && DISTRICT_TALUKS[currentDistrict])
    ? DISTRICT_TALUKS[currentDistrict]
    : [];

  return (
    <div className="my-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-300 gap-3">
        <div className="flex items-center space-x-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <div>
            <h4 className="text-sm md:text-base font-bold text-slate-900 flex items-center gap-1.5">
              <span>📍</span>
              <span>
                {currentDistrict && currentDistrict !== 'அனைத்தும்'
                  ? `${currentDistrict} மாவட்ட வர்த்தக விளம்பரங்கள்`
                  : 'தமிழ்நாடு - அனைத்து மாவட்ட வர்த்தக விளம்பரங்கள்'}
              </span>
            </h4>
          </div>
        </div>
      </div>
      
      {/* மாவட்டங்கள் & தாலுகா வடிகட்டி */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pt-3 border-t border-slate-300/60">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <label htmlFor="district-select" className="text-xs font-bold text-slate-700 whitespace-nowrap">
              🏛️ மாவட்டம்:
            </label>
            <select
              id="district-select"
              value={currentDistrict}
              onChange={(e) => {
                setCurrentDistrict(e.target.value);
                setSelectedTaluk('அனைத்தும்');
              }}
              className="bg-white border border-slate-300 text-slate-800 text-xs px-2.5 py-1.5 rounded-lg outline-none cursor-pointer shadow-inner min-w-[170px]"
            >
              <option value="அனைத்தும்">அனைத்து மாவட்டங்கள் (All 38)</option>
              {ALL_DISTRICT_NAMES.map((dist, idx) => (
                <option key={idx} value={dist}>{dist}</option>
              ))}
            </select>
          </div>

          {currentDistrict && currentDistrict !== 'அனைத்தும்' && availableTaluks.length > 0 && (
            <div className="flex items-center gap-1.5">
              <label htmlFor="taluk-filter" className="text-xs font-bold text-slate-700 whitespace-nowrap">
                📍 தாலுகா:
              </label>
              <select
                id="taluk-filter"
                value={selectedTaluk}
                onChange={(e) => setSelectedTaluk(e.target.value)}
                className="bg-white border border-slate-300 text-slate-800 text-xs px-2.5 py-1.5 rounded-lg outline-none cursor-pointer shadow-inner min-w-[170px]"
              >
                <option value="அனைத்தும்">அனைத்து தாலுகாக்களும் (All)</option>
                {availableTaluks.map((item, idx) => (
                  <option key={idx} value={item.ta}>{item.ta} ({item.en})</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* பிரிவு வடிகட்டி */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-3 no-scrollbar">
        {getSubCategoriesForModule(moduleKey).map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium transition flex items-center gap-1 ${
              activeCategory === cat.key
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 border border-slate-300'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* விளம்பரப் பட்டியல் */}
      {loading ? (
        <div className="my-8 text-center text-xs text-emerald-700 animate-pulse">
          அப்ரூவ் ஆன விளம்பரங்கள் ஏற்றப்படுகின்றன... ⏳
        </div>
      ) : ads.length === 0 ? (
        <div className="bg-slate-100/40 border border-slate-300/60 rounded-xl p-6 text-center my-4">
          <span className="text-3xl block mb-2">📢</span>
          <p className="text-slate-800 text-xs font-bold">
            அப்ரூவ் செய்யப்பட்ட விளம்பரங்கள் எதுவும் இல்லை.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-2">
          {ads.map((ad) => {
            const isRevealed = revealedNumbers[ad.id];
            return (
              <div key={ad.id} className="relative bg-slate-100/90 rounded-xl overflow-hidden flex flex-col h-full border border-slate-300/60 shadow-sm">
                
                {/* 🎬 விளம்பரத்தில் வீடியோ இருந்தால் பிளே செய்யும் பகுதி */}
                {ad.video_url && (
                  <div className="w-full h-40 bg-black overflow-hidden relative border-b border-slate-300">
                    <video
                      src={ad.video_url}
                      controls
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold px-2 py-0.5 rounded">
                      📍 {ad.taluk || ad.district}
                    </span>
                    <h5 className="font-bold text-slate-900 text-sm mt-2 mb-1">{ad.business_name}</h5>
                    <p className="text-xs font-semibold text-emerald-700 mb-1">{ad.ad_title}</p>
                    <p className="text-[11px] text-slate-700 mb-3">{ad.ad_description}</p>
                  </div>

                  <div className="p-2 border-t border-slate-200 flex items-center justify-between text-xs mt-auto">
                    <div>
                      <span className="text-[11px] text-slate-500 block">{ad.contact_person || 'தொடர்புக்கு'}</span>
                      <span className="text-[11px] font-mono text-emerald-700 font-semibold">
                        {isRevealed ? (ad.phone_number || ad.whatsapp_number) : maskPhoneNumber(ad.phone_number || ad.whatsapp_number)}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      {!isRevealed ? (
                        <button
                          onClick={() => handleReveal(ad.id)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold px-3 py-1.5 rounded-md transition shadow"
                        >
                          📞 எண் காண்க
                        </button>
                      ) : (
                        <>
                          {ad.whatsapp_number && (
                            <a
                              href={getWhatsAppUrl('வணக்கம், உங்கள் விளம்பரம் பார்த்து தொடர்பு கொள்கிறேன்.', ad.whatsapp_number)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-emerald-600 text-white text-[11px] px-2 py-1 rounded-md"
                            >
                              WhatsApp
                            </a>
                          )}
                          {ad.phone_number && (
                            <a
                              href={`tel:${ad.phone_number}`}
                              className="bg-emerald-700 text-white text-[11px] px-2 py-1 rounded-md"
                            >
                              அழைக்க
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
