import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles, X, Mic, FileText, Briefcase, Sprout, Landmark, Bot,
  Link2, ExternalLink, Shield, Handshake
} from 'lucide-react';

export default function AiStudioHub({ onSelectModule }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('ai');

  const aiTools = [
    {
      icon: <Mic className="w-5 h-5 text-emerald-800" />,
      title: '🎙️ Zero-Typing Voice Ad Studio',
      desc: 'தமிழில் பேசியே 1 நிமிடத்தில் கடை விளம்பரம் உருவாக்குங்கள்',
      action: () => {
        setIsOpen(false);
        window.scrollTo({ top: document.body.scrollHeight - 1100, behavior: 'smooth' });
      }
    },
    {
      icon: <FileText className="w-5 h-5 text-emerald-700" />,
      title: '📄 AI வங்கி கடன் DPR ஸ்டுடியோ',
      desc: 'PMEGP, Mudra & விவசாயக் கடன்களுக்கான திட்ட அறிக்கை',
      href: '/dpr'
    },
    {
      icon: <Briefcase className="w-5 h-5 text-emerald-700" />,
      title: '💼 AI ATS Resume Studio',
      desc: 'நவீன வேலைவாய்ப்பு பயோடேட்டா (Resume) தயாரிப்பு',
      action: () => {
        setIsOpen(false);
        if (onSelectModule) onSelectModule('jobs');
      }
    },
    {
      icon: <Sprout className="w-5 h-5 text-lime-400" />,
      title: '🌾 AI விவசாய & மண்டி ஆலோசகர்',
      desc: 'பயிர் வழிகாட்டி & 38 மாவட்ட மண்டி விலை விவரம்',
      action: () => {
        setIsOpen(false);
        if (onSelectModule) onSelectModule('agri');
      }
    },
    {
      icon: <Landmark className="w-5 h-5 text-emerald-800" />,
      title: '🏛️ AI நில ஆவணம் & பத்திரப்பதிவு',
      desc: 'பட்டா, சிட்டா, EC சரிபார்ப்பு வழிகாட்டி',
      href: '/document'
    },
    {
      icon: <Bot className="w-5 h-5 text-emerald-700" />,
      title: '🤖 நம்ம பூமி தமிழ் AI உதவியாளர்',
      desc: 'நிலம், சட்டம், ஜோதிடம் & தொழில் சந்தேகங்களுக்கு உடனடிப் பதில்',
      action: () => {
        setIsOpen(false);
        if (onSelectModule) onSelectModule('astrology');
      }
    }
  ];

  const linkGroups = [
    {
      heading: '🤝 வணிகம் & பார்ட்னர் லிங்க்குகள்',
      links: [
        { label: 'தாலுகா பார்ட்னராக இணைய (75% / 50% கமிஷன்)', href: '/partner-apply' },
        { label: 'வங்கி கடன் DPR மையம்', href: '/dpr' },
        { label: 'பத்திரப்பதிவு & ஆவண மையம்', href: '/document' }
      ]
    },
    {
      heading: '🏛️ அதிகாரப்பூர்வ அரசு போர்டல்கள்',
      links: [
        { label: 'தமிழ்நாடு e-Services (பட்டா / சிட்டா / FMB)', href: 'https://eservices.tn.gov.in', external: true },
        { label: 'பதிவுத் துறை (EC வில்லங்கச் சான்று - TNREGINET)', href: 'https://tnreginet.gov.in', external: true },
        { label: 'உத்யம் MSME பதிவு (Udyam Registration)', href: 'https://udyamregistration.gov.in', external: true }
      ]
    },
    {
      heading: '📜 நிறுவனம் & சட்டப்பூர்வப் பக்கங்கள்',
      links: [
        { label: 'நம்மைப் பற்றி (About Us)', href: '/about' },
        { label: 'தனியுரிமைக் கொள்கை (Privacy Policy)', href: '/privacy-policy' },
        { label: 'விதிமுறைகள் (Terms & Disclaimer)', href: '/terms' },
        { label: 'தொடர்பு கொள்ள (Contact Us)', href: '/contact' }
      ]
    },
    {
      heading: '🛡️ நிர்வாகி மையம் (Admin Only)',
      links: [
        { label: 'அட்மின் CRM & Bulk CSV (/admin)', href: '/admin' },
        { label: 'VIP பயனர்கள் & பார்ட்னர்கள் (/admin-leads)', href: '/admin-leads' },
        { label: 'விளம்பர ஒப்புதல் மையம் (/moderate-ads)', href: '/moderate-ads' }
      ]
    }
  ];

  return (
    <>
      {/* இடது கீழ் மூலையில் சுத்தமான ஒற்றை "AI ஸ்டூடியோ & லிங்க்ஸ்" பட்டன் */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 left-4 z-40 bg-gradient-to-r from-white via-emerald-50/40 to-slate-50 hover:scale-105 border border-emerald-200 text-slate-900 px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 text-xs font-extrabold transition"
      >
        <Sparkles className="w-4 h-4 text-emerald-800" />
        <span>AI ஸ்டூடியோ & லிங்க்ஸ்</span>
      </button>

      {/* AI Studio & All Links Hub Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-slate-50 border border-emerald-200 rounded-3xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden text-slate-900 shadow-2xl">
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-white shadow-sm">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-emerald-800 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" /> நம்ம பூமி 360° — AI ஸ்டூடியோ & விரைவு லிங்க்ஸ்
                </h3>
                <p className="text-[11px] text-slate-500">அனைத்து AI கருவிகளும் முக்கிய லிங்க்குகளும் ஒரே இடத்தில்</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 2 டேப்கள் */}
            <div className="grid grid-cols-2 gap-2 p-3 bg-white shadow-sm border-b border-slate-200">
              <button
                type="button"
                onClick={() => setActiveTab('ai')}
                className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
                  activeTab === 'ai'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Sparkles className="w-4 h-4" /> AI ஸ்டூடியோ (6 கருவிகள்)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('links')}
                className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
                  activeTab === 'links'
                    ? 'bg-emerald-500 text-slate-950 shadow'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Link2 className="w-4 h-4" /> அனைத்து லிங்க்குகள் (All Links)
              </button>
            </div>

            {/* உள்ளடக்கம் */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
              {activeTab === 'ai' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {aiTools.map((tool, idx) =>
                    tool.href ? (
                      <Link
                        key={idx}
                        href={tool.href}
                        onClick={() => setIsOpen(false)}
                        className="p-4 rounded-2xl bg-white shadow-sm border border-slate-200 hover:border-emerald-200 transition flex items-start gap-3"
                      >
                        <div className="p-2.5 rounded-xl bg-slate-100 shrink-0">{tool.icon}</div>
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-900">{tool.title}</h4>
                          <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{tool.desc}</p>
                        </div>
                      </Link>
                    ) : (
                      <button
                        key={idx}
                        type="button"
                        onClick={tool.action}
                        className="text-left p-4 rounded-2xl bg-white shadow-sm border border-slate-200 hover:border-emerald-200 transition flex items-start gap-3"
                      >
                        <div className="p-2.5 rounded-xl bg-slate-100 shrink-0">{tool.icon}</div>
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-900">{tool.title}</h4>
                          <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{tool.desc}</p>
                        </div>
                      </button>
                    )
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {linkGroups.map((group, gIdx) => (
                    <div key={gIdx} className="bg-white shadow-sm border border-slate-200 rounded-2xl p-3.5">
                      <h4 className="text-xs font-extrabold text-emerald-800 mb-2.5">{group.heading}</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {group.links.map((item, lIdx) =>
                          item.external ? (
                            <a
                              key={lIdx}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[11px] text-slate-700 transition"
                            >
                              <span>{item.label}</span>
                              <ExternalLink className="w-3.5 h-3.5 text-emerald-700 shrink-0 ml-2" />
                            </a>
                          ) : (
                            <Link
                              key={lIdx}
                              href={item.href}
                              onClick={() => setIsOpen(false)}
                              className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[11px] text-slate-700 transition"
                            >
                              <span>{item.label}</span>
                              <span className="text-emerald-800 font-bold ml-2">→</span>
                            </Link>
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}