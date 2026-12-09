import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';

const DIRECT_STUDIOS = [
  {
    id: 'msme-studio',
    icon: '📊',
    categoryGroup: 'business',
    badge: 'Instant Bank Justification',
    title: 'MSME & வங்கி திட்ட அறிக்கை (DPR Studio)',
    desc: 'PMEGP, UYEGP, NEEDS, MUDRA கடன்களுக்கான 5-வருட நிதி கணிப்புகள் & A4 PDF அறிக்கை.',
    href: '/msme-project',
    accent: 'border-emerald-200 bg-white shadow-sm text-emerald-700'
  },
  {
    id: 'wholesale-b2b',
    icon: '📦',
    categoryGroup: 'agri_market',
    badge: '38 மாவட்டங்கள் • Live AI',
    title: 'A-Z தமிழ்நாடு மொத்த மண்டி & AI B2B',
    desc: 'எந்தப் பொருளையும் தேடுங்கள் — தமிழ்நாட்டின் 38 மாவட்ட மண்டி விலை, GST & நேரடி வாட்ஸ்அப் ஆர்டர்.',
    href: '/wholesale',
    accent: 'border-emerald-200 bg-white shadow-sm text-emerald-700'
  },
  {
    id: 'ai-astrology-legal',
    icon: '🔮',
    categoryGroup: 'land_govt',
    badge: '360° Live AI Tools',
    title: 'திருக்கணித AI ஜோதிடம் & சட்ட ஆலோசனை',
    desc: 'துல்லியமான பஞ்சாங்கம், ஜாதகப் பொருத்தம், வாரிசு NOC & சட்ட மனுக்கள் ஒரே இடத்தில்.',
    href: '/#astrology',
    moduleKey: 'astro',
    accent: 'border-emerald-200 bg-white shadow-sm text-emerald-800'
  },
  {
    id: 'media-promo-studio',
    icon: '🎬',
    categoryGroup: 'business',
    badge: 'HD Poster & AI Copy',
    title: 'AI விளம்பர போஸ்டர் & மீடியா ஸ்டுடியோ',
    desc: 'ரியல் எஸ்டேட், கடைகள் & தொழில்களுக்கு நொடியில் HD தமிழ் போஸ்டர் டவுன்லோட், WhatsApp வாசகம் & Reels Prompts.',
    href: '/#media-studio',
    moduleKey: 'media_studio',
    accent: 'border-emerald-200 bg-white shadow-sm text-emerald-800'
  }
];

const GOVT_PORTALS = [
  {
    sector: '1. நிலம் & 2. பத்திரப்பதிவு',
    categoryGroup: 'land_govt',
    icon: '🏞️',
    links: [
      { label: 'பட்டா / சிட்டா / அ-பதிவேடு (TN e-Services)', url: 'https://eservices.tn.gov.in/' },
      { label: 'வில்லங்கச் சான்று (EC) & வழிகாட்டி மதிப்பு (TNREGINET)', url: 'https://tnreginet.gov.in/' },
      { label: 'தமிழ் நிலம் வரைபடம் (Tamil Nilam)', url: 'https://tamilnilam.tn.gov.in/' }
    ]
  },
  {
    sector: '3. விவசாயம் & 4. தோட்டக்கலை',
    categoryGroup: 'agri_market',
    icon: '🌾',
    links: [
      { label: 'தமிழ்நாடு வேளாண்மைத் துறை (TNAgrisnet)', url: 'https://www.tnagrisnet.tn.gov.in/' },
      { label: 'தோட்டக்கலை & மானியங்கள் (TN Horticulture)', url: 'https://tnhorticulture.tn.gov.in/' },
      { label: 'பி.எம். கிசான் நிதி உதவி (PM-KISAN)', url: 'https://pmkisan.gov.in/' }
    ]
  },
  {
    sector: '5. MSME தொழில் & 6. வங்கி கடன்',
    categoryGroup: 'business',
    icon: '🏭',
    links: [
      { label: 'உத்யம் MSME பதிவு (Udyam Registration)', url: 'https://udyamregistration.gov.in/' },
      { label: 'தமிழ்நாடு MSME மானியக் கடன்கள் (UYEGP / NEEDS)', url: 'https://www.msmeonline.tn.gov.in/' },
      { label: 'PMEGP கடன் விண்ணப்பம் (KVIC Online)', url: 'https://www.kviconline.gov.in/pmegpeportal/' }
    ]
  },
  {
    sector: '7. மொத்த மண்டி & 8. GST வரி',
    categoryGroup: 'agri_market',
    icon: '⚖️',
    links: [
      { label: 'தினசரி காய்கறி & மண்டி விலை (Agmarknet)', url: 'https://agmarknet.gov.in/' },
      { label: 'தேசிய வேளாண் சந்தை (e-NAM)', url: 'https://www.enam.gov.in/' },
      { label: 'GST போர்ட்டல் (GST Official)', url: 'https://www.gst.gov.in/' }
    ]
  },
  {
    sector: '9. சட்ட மனுக்கள் & 10. இ-சேவை',
    categoryGroup: 'land_govt',
    icon: '🏛️',
    links: [
      { label: 'முதலமைச்சர் தனிப்பிரிவு (CM Helpline)', url: 'https://cmhelpline.tnega.org/' },
      { label: 'தமிழ்நாடு அரசு இ-சேவை (TNeGA e-Sevai)', url: 'https://www.tnesevai.tn.gov.in/' },
      { label: 'இலவச சட்ட உதவி ஆணையம் (TNSLSA)', url: 'https://www.tnlegalservices.tn.gov.in/' }
    ]
  },
  {
    sector: '11. வேலைவாய்ப்பு & 12. உரிமங்கள்',
    categoryGroup: 'business',
    icon: '🚀',
    links: [
      { label: 'தமிழ்நாடு அரசு வேலைவாய்ப்பு பதிவு', url: 'https://tnvelaivaaippu.gov.in/' },
      { label: 'உணவு பாதுகாப்பு உரிமம் (FSSAI FoSCoS)', url: 'https://foscos.fssai.gov.in/' },
      { label: 'கட்டிட வரைபட அனுமதி (TN Single Window)', url: 'https://onlineppa.tn.gov.in/' }
    ]
  }
];

const CATEGORY_TABS = [
  { id: 'all', label: 'அனைத்தும் (All)' },
  { id: 'land_govt', label: '🏞️ நிலம், சட்டம் & அரசு' },
  { id: 'agri_market', label: '🌾 விவசாயம் & மண்டி' },
  { id: 'business', label: '🏭 தொழில், கடன் & வேலை' }
];

export default function SuperAppHubGrid({ onSelectModule }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredStudios = useMemo(() => {
    return DIRECT_STUDIOS.filter((studio) => {
      const matchesCat = activeCategory === 'all' || studio.categoryGroup === activeCategory;
      if (!matchesCat) return false;
      if (!normalizedQuery) return true;
      return (
        studio.title.toLowerCase().includes(normalizedQuery) ||
        studio.desc.toLowerCase().includes(normalizedQuery) ||
        studio.badge.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeCategory, normalizedQuery]);

  const filteredPortals = useMemo(() => {
    return GOVT_PORTALS.map((group) => {
      const matchesCat = activeCategory === 'all' || group.categoryGroup === activeCategory;
      if (!matchesCat) return null;

      if (!normalizedQuery) return group;

      const sectorMatches = group.sector.toLowerCase().includes(normalizedQuery);
      const matchingLinks = group.links.filter((l) =>
        l.label.toLowerCase().includes(normalizedQuery)
      );

      if (sectorMatches) return group;
      if (matchingLinks.length > 0) return { ...group, links: matchingLinks };
      return null;
    }).filter(Boolean);
  }, [activeCategory, normalizedQuery]);

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 space-y-8 border-t border-slate-200 mt-8">
      {/* Quick Search & 4 Category Tabs Bar */}
      <div className="bg-white shadow-sm border border-slate-200 rounded-2xl p-4 md:p-5 space-y-4 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
              ⚡ Namma Boomi 360° Smart Hub
            </span>
            <h2 className="text-lg md:text-xl font-black text-slate-900 mt-0.5">
              தேவையான சேவை அல்லது அரசுத் துறையை உடனே கண்டறியுங்கள்
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="பட்டா, EC, மண்டி, கடன், வேலை..."
              className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-200 rounded-xl pl-9 pr-8 py-2 text-xs text-slate-900 outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-slate-500 hover:text-slate-900 absolute right-2.5 top-1/2 -translate-y-1/2"
                title="தேடலை அழி"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 4 Clean Category Tabs */}
        <div className="flex flex-wrap gap-2 pt-1">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-emerald-500 text-slate-950 shadow'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Direct AI Studios Launcher */}
      {filteredStudios.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                ⚡ Namma Boomi 360° Pro Studios
              </span>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
                கூடுதல் நேரடி AI வணிகம், மீடியா & மொத்த மண்டி ஸ்டுடியோக்கள்
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              ஒரே கிளிக்கில் முழுமையான கருவிகளைத் திறக்கவும்
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredStudios.map((studio) => {
              const cardContent = (
                <>
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{studio.icon}</span>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-50 border border-white/10">
                        {studio.badge}
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold text-slate-900 mt-3 group-hover:underline">
                      {studio.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {studio.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 text-xs font-bold flex items-center justify-between">
                    <span>இப்போதே திறக்கவும்</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </>
              );

              if (studio.moduleKey) {
                return (
                  <button
                    key={studio.id}
                    type="button"
                    onClick={() => {
                      if (onSelectModule) onSelectModule(studio.moduleKey);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`group text-left rounded-2xl border p-5 transition-all hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between cursor-pointer ${studio.accent}`}
                  >
                    {cardContent}
                  </button>
                );
              }

              return (
                <Link
                  key={studio.id}
                  href={studio.href}
                  className={`group rounded-2xl border p-5 transition-all hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between ${studio.accent}`}
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Official Government Portals Directory */}
      <div className="bg-white shadow-sm border border-slate-200 rounded-3xl p-5 md:p-7 space-y-5 shadow-2xl">
        <div>
          <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
            🏛️ Verified Official Portals • நம்பகமான அரசு இணையதளங்கள்
          </span>
          <h3 className="text-lg md:text-xl font-extrabold text-slate-900 mt-1">
            12 துறைகளுக்கான நேரடி அரசு இணையதள இணைப்புகள் (Direct Govt Links)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            பட்டா, EC, உத்யம் பதிவு, வேளாண் மானியம், மண்டி விலை மற்றும் இ-சேவை விண்ணப்பங்களுக்கு அதிகாரப்பூர்வ தளங்களுக்கு நேரடியாகச் செல்லுங்கள்.
          </p>
        </div>

        {filteredPortals.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center text-xs text-slate-500">
            &ldquo;{searchQuery}&rdquo; தொடர்பான இணைப்புகள் எதுவும் கிடைக்கவில்லை. வேறு சொல்லைத் தேடிப் பாருங்கள்.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPortals.map((group) => (
              <div
                key={group.sector}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3"
              >
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                  <span className="text-lg">{group.icon}</span>
                  <h4 className="text-sm font-bold text-slate-900">{group.sector}</h4>
                </div>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.url}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 text-xs text-slate-600 hover:text-emerald-700 bg-white shadow-sm hover:bg-white shadow-sm border border-slate-200 px-3 py-2 rounded-xl transition"
                      >
                        <span className="leading-snug">{link.label}</span>
                        <span className="text-emerald-700 font-bold shrink-0">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}