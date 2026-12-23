import React, { useState } from 'react';
import Link from 'next/link';
import {
  Zap, Sparkles, Landmark, Megaphone,
  FileText, ExternalLink, ArrowRight
} from 'lucide-react';
import dynamic from 'next/dynamic';
const LiveDistrictAds = dynamic(() => import('./LiveDistrictAds'), { ssr: false });
const BusinessMonetizationHub = dynamic(() => import('./BusinessMonetizationHub'), { ssr: false });

const GOVT_PORTAL_GROUPS = [
  {
    title: '🏡 1. நிலம் & 2. பத்திரப்பதிவு',
    links: [
      { label: 'பட்டா / சிட்டா / அ-பதிவேடு (TN e-Services)', url: 'https://eservices.tn.gov.in' },
      { label: 'வில்லங்கச் சான்று (EC) & வழிகாட்டி மதிப்பு (TNREGINET)', url: 'https://tnreginet.gov.in' },
      { label: 'தமிழ் நிலம் வரைபடம் (Tamil Nilam)', url: 'https://eservices.tn.gov.in/eservicesnew/home.html' }
    ]
  },
  {
    title: '🌱 3. விவசாயம் & 4. தோட்டக்கலை',
    links: [
      { label: 'தமிழ்நாடு வேளாண்மைத் துறை (TNAgrinet)', url: 'https://www.tnagrisnet.tn.gov.in' },
      { label: 'தோட்டக்கலை & மானியங்கள் (TN Horticulture)', url: 'https://tnhorticulture.tn.gov.in' },
      { label: 'பி.எம். கிசான் நிதி உதவி (PM-KISAN)', url: 'https://pmkisan.gov.in' }
    ]
  },
  {
    title: '🏭 5. MSME தொழில் & 6. வங்கி கடன்',
    links: [
      { label: 'உத்யம் MSME பதிவு (Udyam Registration)', url: 'https://udyamregistration.gov.in' },
      { label: 'தமிழ்நாடு MSME மானியக் கடன்கள் (UYEGP / NEEDS)', url: 'https://www.msmeonline.tn.gov.in' },
      { label: 'PMEGP கடன் விண்ணப்பம் (KVIC Online)', url: 'https://www.kviconline.gov.in/pmegpeportal' }
    ]
  },
  {
    title: '⚖️ 7. மொத்த மண்டி & 8. GST வரி',
    links: [
      { label: 'தினசரி காய்கறி & மண்டி விலை (Agmarknet)', url: 'https://agmarknet.gov.in' },
      { label: 'தேசிய வேளாண் சந்தை (e-NAM)', url: 'https://www.enam.gov.in' },
      { label: 'GST போர்டல் (GST Official)', url: 'https://www.gst.gov.in' }
    ]
  },
  {
    title: '📜 9. சட்ட மனுக்கள் & 10. இ-சேவை',
    links: [
      { label: 'முதலமைச்சர் தனிப்பிரிவு (CM Helpline)', url: 'https://cmhelpline.tnega.org' },
      { label: 'தமிழ்நாடு அரசு இ-சேவை (TNeGA e-Sevai)', url: 'https://www.tnesevai.tn.gov.in' },
      { label: 'இலவச சட்ட உதவி ஆணையம் (TNSLSA)', url: 'https://tnslsa.tn.gov.in' }
    ]
  },
  {
    title: '💼 11. வேலைவாய்ப்பு & 12. உரிமங்கள்',
    links: [
      { label: 'தமிழ்நாடு அரசு வேலைவாய்ப்பு பதிவு', url: 'https://tnvelaivaaippu.gov.in' },
      { label: 'உணவுப் பாதுகாப்பு உரிமம் (FSSAI FoSCoS)', url: 'https://foscos.fssai.gov.in' },
      { label: 'கட்டிட வரைபட அனுமதி (TN Single Window)', url: 'https://onlineppa.tn.gov.in' }
    ]
  }
];

export default function HomeTabbedHub() {
  const [activeTab, setActiveTab] = useState('core');

  const tabs = [
    { id: 'core', label: 'முக்கிய சேவைகள்', icon: <Zap className="w-4 h-4" /> },
    { id: 'studios', label: 'AI ஸ்டுடியோக்கள்', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'govt', label: '12 அரசு லிங்க்குகள்', icon: <Landmark className="w-4 h-4" /> },
    { id: 'ads', label: 'உள்ளூர் விளம்பரங்கள்', icon: <Megaphone className="w-4 h-4" /> }
  ];

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-4">
      {/* 4-Tab நேர்த்தியான மேல் பட்டை */}
      <div className="bg-white border border-slate-200/90 p-1.5 rounded-2xl shadow-sm grid grid-cols-2 md:grid-cols-4 gap-1.5 mb-5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all ${
                isActive
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-900'
              }`}
            >
              {tab.icon}
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* டேப் 1: முக்கிய சேவைகள் */}
      {activeTab === 'core' && (
        <div className="w-full">
          <Link
            href="/petition"
            className="group bg-slate-900 border border-slate-800 hover:border-emerald-500 rounded-2xl p-5 text-white shadow-xl flex flex-col md:flex-row items-center justify-between transition"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-500/20 rounded-xl border border-emerald-500/30">
                <FileText className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white">A to Z மனுக்கள் & NOC மையம்</h3>
                <p className="text-sm text-slate-400 mt-1">வாடகை ஒப்பந்தம், வாரிசு NOC, பட்டா மாற்றம் போன்ற 30+ மனுக்களை உருவாக்க...</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0 px-5 py-2.5 rounded-xl bg-emerald-600 group-hover:bg-emerald-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition shrink-0">
              உள்ளே நுழைய <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      )}

      {/* டேப் 2: நேரடி AI ஸ்டுடியோக்கள் */}
      {activeTab === 'studios' && (
        <div className="w-full">
          <Link
            href="/ai-hub"
            className="group bg-slate-900 border border-slate-800 hover:border-purple-500 rounded-2xl p-5 text-white shadow-xl flex flex-col md:flex-row items-center justify-between transition"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-500/20 rounded-xl border border-purple-500/30">
                <Sparkles className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white">AI சூப்பர் ஸ்டுடியோ மையம் (All-in-One AI Hub)</h3>
                <p className="text-sm text-slate-400 mt-1">ATS ரெஸ்யூம், DPR கடன் அறிக்கை, ஜோதிடம், மண்டி & AI விளம்பர போஸ்டர் அனைத்தும் ஒரே இடத்தில்...</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0 px-5 py-2.5 rounded-xl bg-purple-600 group-hover:bg-purple-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition shrink-0">
              உள்ளே நுழைய <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      )}

      {/* டேப் 3: 12 துறைகளுக்கான நேரடி அரசு இணையதள இணைப்புகள் */}
      {activeTab === 'govt' && (
        <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-6 text-slate-900 shadow-sm">
          <div className="mb-4">
            <span className="text-[11px] font-extrabold text-emerald-700 tracking-wide">
              VERIFIED OFFICIAL PORTALS • நம்பகமான அரசு இணையதளங்கள்
            </span>
            <h3 className="text-base sm:text-lg font-extrabold mt-0.5">
              12 துறைகளுக்கான நேரடி அரசு இணையதள இணைப்புகள் (Direct Govt Links)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GOVT_PORTAL_GROUPS.map((group, idx) => (
              <div
                key={idx}
                className="bg-slate-50/90 border border-slate-200/80 hover:border-emerald-300 rounded-2xl p-4 space-y-2.5 transition"
              >
                <h4 className="text-xs font-extrabold text-emerald-800 border-b border-slate-200 pb-2">
                  {group.title}
                </h4>
                <ul className="space-y-2">
                  {group.links.map((item, lIdx) => (
                    <li key={lIdx}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between text-xs font-medium text-slate-700 hover:text-emerald-700 transition py-1"
                      >
                        <span>{item.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-emerald-600 shrink-0 ml-2" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* டேப் 4: நேரலை உள்ளூர் விளம்பரங்கள் + Voice Ad Studio */}
      {activeTab === 'ads' && (
        <div className="space-y-4">
          <LiveDistrictAds />
          <BusinessMonetizationHub />
        </div>
      )}
    </section>
  );
}
