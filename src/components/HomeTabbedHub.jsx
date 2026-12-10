import React, { useState } from 'react';
import Link from 'next/link';
import {
  Zap, Sparkles, Landmark, Megaphone,
  FileText, Briefcase, Building2, Store,
  Compass, Palette, ExternalLink, ArrowRight
} from 'lucide-react';
import LiveDistrictAds from './LiveDistrictAds';
import BusinessMonetizationHub from './BusinessMonetizationHub';
import PetitionModule from './PetitionModule';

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

export default function HomeTabbedHub({ onOpenAstrology, onOpenMediaStudio }) {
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/resume"
            className="group bg-gradient-to-br bg-white border border-slate-200 hover:border-emerald-200 rounded-2xl p-5 text-slate-900 shadow-sm hover:shadow-md flex flex-col justify-between transition"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
                  <Briefcase className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  HARVARD ATS 1-PAGE
                </span>
              </div>
              <h3 className="text-base font-extrabold">ATS Resume Studio</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                முன்னணி நிறுவனங்கள் ஏற்கும் வகையில் உலகத்தரம் வாய்ந்த ஒற்றைப்பக்க ரெஸ்யூம்களை உருவாக்குங்கள்.
              </p>
            </div>
            <div className="mt-5 w-full py-2.5 rounded-xl bg-emerald-700 group-hover:bg-emerald-50 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition">
              ரெஸ்யூம் உருவாக்குக <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/dpr"
            className="group bg-gradient-to-br bg-white border border-slate-200 hover:border-emerald-200 rounded-2xl p-5 text-slate-900 shadow-sm hover:shadow-md flex flex-col justify-between transition"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="p-2.5 rounded-xl bg-sky-50 text-sky-700">
                  <FileText className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-extrabold text-sky-800 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                  PMEGP • UYEGP • MUDRA
                </span>
              </div>
              <h3 className="text-base font-extrabold">வங்கி கடன் திட்ட அறிக்கை (DPR)</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                அரசு மானியக் கடன்களுக்கு வங்கிகள் ஏற்கும் விரிவான தொழில் திட்ட அறிக்கைகளைத் தயார் செய்யுங்கள்.
              </p>
            </div>
            <div className="mt-5 w-full py-2.5 rounded-xl bg-sky-700 group-hover:bg-emerald-50 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5 transition">
              அறிக்கை உருவாக்குக <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/applications"
            className="group bg-gradient-to-br bg-white border border-slate-200 hover:border-emerald-200 rounded-2xl p-5 text-slate-900 shadow-sm hover:shadow-md flex flex-col justify-between transition"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="p-2.5 rounded-xl bg-cyan-50 text-cyan-700">
                  <Building2 className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-extrabold text-cyan-800 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
                  REVENUE • EB • BANK • NOC
                </span>
              </div>
              <h3 className="text-base font-extrabold">அரசு & வங்கி விண்ணப்ப மையம்</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                பட்டா பெயர் மாற்றம், EB இணைப்பு, வங்கி வாரிசு உரிமை மற்றும் RTI மனுக்கள் ஒரே இடத்தில்.
              </p>
            </div>
            <div className="mt-5 w-full py-2.5 rounded-xl bg-cyan-700 group-hover:bg-emerald-50 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5 transition">
              விண்ணப்பம் உருவாக்குக <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>
      )}

      {/* டேப் 2: நேரடி AI ஸ்டுடியோக்கள் */}
      {activeTab === 'studios' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/msme-project"
            className="group bg-white border border-slate-200 hover:border-emerald-200 rounded-2xl p-5 text-slate-900 shadow-sm hover:shadow-md flex flex-col justify-between transition"
          >
            <div>
              <span className="inline-flex p-2.5 rounded-xl bg-emerald-50 text-emerald-700 mb-3">
                <FileText className="w-5 h-5" />
              </span>
              <h3 className="text-sm font-extrabold">MSME & வங்கி திட்ட அறிக்கை (DPR Studio)</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                PMEGP, UYEGP, NEEDS, MUDRA கடன்களுக்கான 5-வருட நிதி கணிப்புடன் A4 PDF அறிக்கை.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 group-hover:translate-x-1 transition">
              இப்போதே திறக்கவும் <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            href="/wholesale"
            className="group bg-white border border-slate-200 hover:border-emerald-200 rounded-2xl p-5 text-slate-900 shadow-sm hover:shadow-md flex flex-col justify-between transition"
          >
            <div>
              <span className="inline-flex p-2.5 rounded-xl bg-sky-50 text-sky-700 mb-3">
                <Store className="w-5 h-5" />
              </span>
              <h3 className="text-sm font-extrabold">A-Z தமிழ்நாடு மொத்த மண்டி & AI B2B</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                தமிழ்நாட்டின் 38 மாவட்ட மண்டி விலை, GST & நேரடி வாட்ஸ்அப் ஆர்டர் வசதி.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-sky-700 group-hover:translate-x-1 transition">
              இப்போதே திறக்கவும் <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => (onOpenAstrology ? onOpenAstrology() : window.scrollTo({ top: 0, behavior: 'smooth' }))}
            className="text-left group bg-white border border-slate-200 hover:border-emerald-200 rounded-2xl p-5 text-slate-900 shadow-sm hover:shadow-md flex flex-col justify-between transition"
          >
            <div>
              <span className="inline-flex p-2.5 rounded-xl bg-amber-50 text-amber-700 mb-3">
                <Compass className="w-5 h-5" />
              </span>
              <h3 className="text-sm font-extrabold">திருக்கணித AI ஜோதிடம் & சட்ட ஆலோசனை</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                துல்லியமான பஞ்சாங்கம், ஜாதகப் பொருத்தம், வாரிசு NOC & சட்ட மனுக்கள் ஒரே இடத்தில்.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 group-hover:translate-x-1 transition">
              இப்போதே திறக்கவும் <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => (onOpenMediaStudio ? onOpenMediaStudio() : setActiveTab('ads'))}
            className="text-left group bg-white border border-slate-200 hover:border-emerald-200 rounded-2xl p-5 text-slate-900 shadow-sm hover:shadow-md flex flex-col justify-between transition"
          >
            <div>
              <span className="inline-flex p-2.5 rounded-xl bg-purple-50 text-purple-700 mb-3">
                <Palette className="w-5 h-5" />
              </span>
              <h3 className="text-sm font-extrabold">AI விளம்பர போஸ்டர் & மீடியா ஸ்டுடியோ</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                ரியல் எஸ்டேட், கடைகள் & தொழில்களுக்கு நொடியில் HD தமிழ் போஸ்டர் & WhatsApp வாசகம்.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-purple-700 group-hover:translate-x-1 transition">
              இப்போதே திறக்கவும் <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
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