import React from 'react';
import Link from 'next/link';
import { 
  Sparkles, Briefcase, FileText, Store, 
  Compass, Palette, Mail, FileSearch, ArrowLeft, ArrowRight 
} from 'lucide-react';

export default function AIHubPage() {
  const aiTools = [
    {
      id: 'resume',
      title: 'ATS Resume Studio',
      desc: 'முன்னணி நிறுவனங்கள் ஏற்கும் உலகத்தரம் வாய்ந்த ஒற்றைப்பக்க ATS ரெஸ்யூம்களை உருவாக்குங்கள்.',
      tag: 'HARVARD ATS 1-PAGE',
      tagBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      icon: <Briefcase className="w-6 h-6 text-emerald-600" />,
      link: '/resume',
      btnText: 'ரெஸ்யூம் உருவாக்க'
    },
    {
      id: 'dpr',
      title: 'வங்கி கடன் திட்ட அறிக்கை (DPR Studio)',
      desc: 'PMEGP, UYEGP, NEEDS, MUDRA கடன்களுக்கான 5-வருட நிதி கணிப்புடன் A4 PDF அறிக்கை.',
      tag: 'PMEGP • UYEGP • MUDRA',
      tagBg: 'bg-sky-50 text-sky-800 border-sky-200',
      icon: <FileText className="w-6 h-6 text-sky-600" />,
      link: '/dpr',
      btnText: 'அறிக்கை உருவாக்க'
    },
    {
      id: 'wholesale',
      title: 'A-Z தமிழ்நாடு மொத்த மண்டி & AI B2B',
      desc: 'தமிழ்நாட்டின் 38 மாவட்ட மண்டி விலை, GST & நேரடி வாட்ஸ்அப் ஆர்டர் வசதி.',
      tag: 'DAILY MANDI & GST',
      tagBg: 'bg-amber-50 text-amber-800 border-amber-200',
      icon: <Store className="w-6 h-6 text-amber-600" />,
      link: '/wholesale',
      btnText: 'மண்டி திறக்க'
    },
    {
      id: 'astrology',
      title: 'திருக்கணித AI ஜோதிடம் & சட்ட ஆலோசனை',
      desc: 'துல்லியமான பஞ்சாங்கம், ஜாதகப் பொருத்தம், வாரிசு NOC & சட்ட மனுக்கள் ஒரே இடத்தில்.',
      tag: 'PANCHANGAM & LEGAL',
      tagBg: 'bg-purple-50 text-purple-800 border-purple-200',
      icon: <Compass className="w-6 h-6 text-purple-600" />,
      link: '#',
      btnText: 'ஆலோசனை பெற'
    },
    {
      id: 'media',
      title: 'AI விளம்பர போஸ்டர் & மீடியா ஸ்டுடியோ',
      desc: 'ரியல் எஸ்டேட், கடைகள் & தொழில்களுக்கு நொடியில் HD தமிழ் போஸ்டர் & WhatsApp வாசகம்.',
      tag: 'HD POSTER & ADS',
      tagBg: 'bg-rose-50 text-rose-800 border-rose-200',
      icon: <Palette className="w-6 h-6 text-rose-600" />,
      link: '/media-studio',
      btnText: 'போஸ்டர் உருவாக்க'
    },
    {
      id: 'letters',
      title: 'AI தமிழ் வணிகக் கடிதங்கள்',
      desc: 'அரசு மனுக்கள், வங்கி விண்ணப்பங்கள் மற்றும் வணிகக் கடிதங்களைச் சரியான தமிழில் நொடியில் உருவாக்க.',
      tag: 'OFFICIAL LETTERS',
      tagBg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
      icon: <Mail className="w-6 h-6 text-indigo-600" />,
      link: '/letters',
      btnText: 'கடிதம் உருவாக்க'
    },
    {
      id: 'doc-summary',
      title: 'AI ஆவண விளக்கவுரை',
      desc: 'சிக்கலான நிலப் பத்திரங்கள், வில்லங்கச் சான்றுகள் (EC) மற்றும் அரசு ஆவணங்களை எளிய தமிழில் புரிந்துகொள்ள.',
      tag: 'LEGAL & LAND DOCS',
      tagBg: 'bg-teal-50 text-teal-800 border-teal-200',
      icon: <FileSearch className="w-6 h-6 text-teal-600" />,
      link: '/doc-summary',
      btnText: 'ஆவணம் அறிய'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* தலைப்பு & பின்செல்லும் பட்டன் */}
        <div className="flex items-center justify-between">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-sm transition"
          >
            <ArrowLeft className="w-4 h-4" /> முகப்புப் பக்கம்
          </Link>
        </div>

        {/* பிரதான பேனர் */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-purple-500/20 rounded-xl border border-purple-500/30">
              <Sparkles className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-xs font-extrabold text-purple-400 uppercase tracking-wider">
              All-In-One Digital AI Suite
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            நம்ம பூமி AI சூப்பர் ஸ்டுடியோ மையம் 🧠
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">
            உங்கள் தொழில், வேலைவாய்ப்பு, ஆவணங்கள், ஜோதிடம் மற்றும் விளம்பரத் தேவைகளுக்கான அனைத்து AI கருவிகளும் ஒரே இடத்தில்!
          </p>
        </div>

        {/* 7 AI கருவிகள் பட்டியல் */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {aiTools.map((tool) => (
            <div 
              key={tool.id} 
              className="bg-white border border-slate-200 hover:border-purple-300 rounded-2xl p-5 shadow-sm hover:shadow-md flex flex-col justify-between transition group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    {tool.icon}
                  </div>
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${tool.tagBg}`}>
                    {tool.tag}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 group-hover:text-purple-700 transition">
                  {tool.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {tool.desc}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href={tool.link}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-purple-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition"
                >
                  {tool.btnText} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
