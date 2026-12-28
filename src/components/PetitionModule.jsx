import React, { useState, useRef, useEffect } from 'react';
import { FileText, Mic, Square, Download, Printer, Sparkles, Building2, UserCheck, ShieldAlert, Award } from 'lucide-react';

const PETITION_MODULES = [
  { 
    id: 'commercial_rent', title: '🏬 வணிகக் கடை & வீட்டு வாடகை ஒப்பந்தம்', desc: 'வாடகை ஒப்பந்தப் பத்திரம், குத்தகை & காலி செய்யக் கோரும் நோட்டீஸ்', placeholder: 'எ.கா: வாடகை மாதம் 10,000, அட்வான்ஸ் 1 லட்சம், 11 மாத ஒப்பந்தம்...',
    senderLabel: 'சொத்து உரிமையாளர் (Landlord)', receiverLabel: 'வாடகைதாரர் (Tenant)',
    senderPlaceholder: 'உரிமையாளரின் பெயர், முகவரி, தொடர்பு எண்...', receiverPlaceholder: 'வாடகைதாரரின் பெயர், தற்போதைய முகவரி, போன் நம்பர்...',
    subCategories: [
      { id: 'house', label: '🏠 வீடு' },
      { id: 'shop', label: '🏬 வணிகக் கடை' },
      { id: 'office', label: '🏢 அலுவலகம்' }
    ]
  },
  { 
    id: 'post_death_transfer', title: '🪦 இறந்தவர் சொத்து & பட்டா பெயர் மாற்றம்', desc: 'வாரிசுகளுக்கான பட்டா, மின் இணைப்பு, சொத்துவரி பெயர் மாற்ற மனு', placeholder: 'எ.கா: என் தந்தை சுப்பையா மறைந்துவிட்டார். எங்கள் கடையில் எனது பெயர் பட்டாவில் மாற வேண்டும்...',
    senderLabel: 'விண்ணப்பதாரர் / வாரிசுதாரர் (Applicant)', receiverLabel: 'வட்டாட்சியர் / அதிகாரி (Tahsildar/Officer)',
    senderPlaceholder: 'உங்கள் பெயர், கதவு எண், தெரு, ஊர், பின்கோடு...', receiverPlaceholder: 'வட்டாட்சியர் / அதிகாரி பெயர், அலுவலக முகவரி...',
    subCategories: [
      { id: 'patta', label: '📄 பட்டா மாற்றம்' },
      { id: 'eb', label: '⚡ மின் இணைப்பு மாற்றம்' },
      { id: 'tax', label: '🏠 சொத்து வரி மாற்றம்' }
    ]
  },
  { 
    id: 'heirship_noc', title: '📜 வாரிசு உரிமை & ஆட்சேபனையின்மை NOC', desc: 'வாரிசுகளின் NOC, உரிமைத் துறப்புப் பத்திரம் & பாகப்பிரிவினை இசைவு', placeholder: 'எ.கா: எனது தந்தை பெயரில் உள்ள நிலத்தை என் பெயருக்கு மாற்ற, என் தம்பி மற்றும் தங்கை ஆட்சேபனையின்மை NOC தருகிறார்கள்...',
    senderLabel: 'NOC வழங்குபவர் / உரிமைத் துறப்பவர்', receiverLabel: 'NOC பெறுபவர் / முதன்மை வாரிசு',
    senderPlaceholder: 'உங்கள் பெயர், உறவு முறை, முகவரி, தொடர்பு எண்...', receiverPlaceholder: 'முதன்மை வாரிசின் பெயர், உறவு முறை, வீட்டு முகவரி...',
    subCategories: [
      { id: 'heir_noc', label: '👥 வாரிசு NOC' },
      { id: 'release_deed', label: '📝 உரிமைத் துறப்பு (Release Deed)' }
    ]
  },
  { 
    id: 'govt_civic', title: '🏛️ அரசு, உள்ளாட்சி & பட்டா மனுக்கள்', desc: 'வட்டாட்சியர், பஞ்சாயத்து, குடிநீர் & தெருவிளக்கு மனுக்கள்', placeholder: 'எ.கா: எங்கள் தெருவில் கடந்த ஒரு வாரமாக குடிநீர் வரவில்லை. உடனடியாக சரிசெய்ய வேண்டி மனு...',
    senderLabel: 'மனுதாரர் / பொதுமக்கள் (Petitioner)', receiverLabel: 'சம்பந்தப்பட்ட துறை அதிகாரி (Officer)',
    senderPlaceholder: 'உங்கள் பெயர், முகவரி, தொடர்பு எண்...', receiverPlaceholder: 'அதிகாரியின் பதவி, அலுவலக முகவரி (எ.கா: ஆணையர், நகராட்சி)...',
    subCategories: [
      { id: 'water', label: '💧 குடிநீர் பிரச்சனை' },
      { id: 'street_light', label: '💡 தெரு விளக்கு' },
      { id: 'road', label: '🛣️ சாலை வசதி' }
    ]
  },
  { 
    id: 'police_legal', title: '🛡️ காவல்துறைப் புகார் & காணாமல் போன NOC', desc: 'நில ஆக்கிரமிப்பு புகார், காணாமல் போன பத்திரங்கள் NOC, சட்ட அறிவிப்பு', placeholder: 'எ.கா: எனது அசல் நிலப்பத்திரம் பேருந்தில் பயணம் செய்யும்போது காணாமல் போய்விட்டது. FIR பதிவு செய்ய மனு...',
    senderLabel: 'புகார்தாரர் (Complainant)', receiverLabel: 'காவல் ஆய்வாளர் (Inspector of Police)',
    senderPlaceholder: 'உங்கள் பெயர், முகவரி, தொடர்பு எண்...', receiverPlaceholder: 'காவல் ஆய்வாளர், காவல் நிலையத்தின் பெயர், முகவரி...',
    subCategories: [
      { id: 'missing_doc', label: '📄 ஆவணம் காணவில்லை (Missing)' },
      { id: 'land_grab', label: '🚧 நில ஆக்கிரமிப்பு' },
      { id: 'theft', label: '🕵️ திருட்டு புகார்' }
    ]
  },
  { 
    id: 'banking_education', title: '🏦 வங்கி, கல்வி & அனைத்து வகை NOC', desc: 'வங்கி கடன் தள்ளுபடி, CIBIL, கல்விக்கடன், TC & தீயணைப்பு/மாசு NOC', placeholder: 'எ.கா: எனது விவசாய கடனை தள்ளுபடி செய்யக் கோரி வங்கி மேலாளருக்கு மனு...',
    senderLabel: 'விண்ணப்பதாரர் / வாடிக்கையாளர் (Applicant)', receiverLabel: 'கிளை மேலாளர் / முதல்வர் (Manager/Principal)',
    senderPlaceholder: 'உங்கள் பெயர், கணக்கு எண் / பதிவு எண், முகவரி...', receiverPlaceholder: 'மேலாளர் / முதல்வர், வங்கி / கல்லூரி பெயர், முகவரி...',
    subCategories: [
      { id: 'bank_loan', label: '💰 வங்கி கடன்' },
      { id: 'education_tc', label: '🎓 கல்வி / TC' },
      { id: 'pollution_noc', label: '🏭 மாசு கட்டுப்பாட்டு NOC' }
    ]
  }
];

export default function PetitionModule() {
  const [selectedCategory, setSelectedCategory] = useState('commercial_rent');
  const [selectedSubCategory, setSelectedSubCategory] = useState('house'); // புதிய Sub-category State
  const [language, setLanguage] = useState('ta-IN');
  const [senderInfo, setSenderInfo] = useState('');
  const [receiverInfo, setReceiverInfo] = useState('');
  const [voiceText, setVoiceText] = useState(''); 
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [docData, setDocData] = useState(null);

  const recognitionRef = useRef(null);
  const inputSectionRef = useRef(null);

  const handleCategoryClick = (id) => {
    setSelectedCategory(id);
    const module = PETITION_MODULES.find(m => m.id === id);
    if (module && module.subCategories) {
      setSelectedSubCategory(module.subCategories[0].id); // முதல் sub-category-ஐத் தானாகத் தேர்ந்தெடுக்க
    }
    setVoiceText('');
    setSenderInfo('');
    setReceiverInfo('');
    setTimeout(() => {
      inputSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 150);
  };

  const handleToggleRecording = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('உங்கள் உலாவியில் குரல் பதிவு வசதி ஆதரிக்கப்படவில்லை.');
      return;
    }

    if (isRecording) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsRecording(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = language === 'ta-IN' ? 'ta-IN' : 'en-US';
    rec.continuous = true;
    rec.interimResults = true;

    rec.onresult = (e) => {
      let transcript = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript;
      }
      if (transcript) setVoiceText(transcript);
    };

    rec.onerror = () => setIsRecording(false);
    rec.onend = () => setIsRecording(false);

    rec.start();
    recognitionRef.current = rec;
    setIsRecording(true);
  };

  const handleGenerate = async () => {
    if (!voiceText.trim()) {
      alert('தயவுசெய்து உங்கள் கோரிக்கை விவரங்களை டைப் செய்யவும் அல்லது மைக்கில் பேசவும்.');
      return;
    }

    setLoading(true);
    
    // Sub-category-ன் முழுப் பெயரைக் கண்டுபிடிப்பது (எ.கா: "🏠 வீடு")
    const activeMod = PETITION_MODULES.find(m => m.id === selectedCategory);
    const activeSubMod = activeMod?.subCategories?.find(s => s.id === selectedSubCategory);
    const subCategoryLabel = activeSubMod ? activeSubMod.label : '';

    try {
      const res = await fetch('/api/generate-petition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory,
          subCategory: subCategoryLabel, // புதிய தகவலை AI-க்கு அனுப்புகிறோம்
          senderInfo,     
          receiverInfo,   
          voiceText,      
          language
        })
      });

      const result = await res.json();
      if (result.success && result.data) {
        setDocData(result.data);
        setTimeout(() => window.scrollBy({ top: 400, behavior: 'smooth' }), 200);
      } else {
        alert(result.error || 'மனுவை உருவாக்க முடியவில்லை.');
      }
    } catch (err) {
      alert('பிழை: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') window.print();
  };

  const activeModule = PETITION_MODULES.find(m => m.id === selectedCategory) || PETITION_MODULES[0];

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          @media print {
            header, footer, nav, aside { display: none !important; }
            #hide-ui-on-print { display: none !important; }
            body, html, #__next, main { background: white !important; margin: 0 !important; padding: 0 !important; }
            #print-document-only { display: block !important; position: absolute !important; top: 0 !important; left: 0 !important; width: 100% !important; background: white !important; margin: 0 !important; border: none !important; box-shadow: none !important; }
            @page { size: A4 portrait; margin: 15mm; }
          }
        `
      }} />

      <div id="hide-ui-on-print" className="py-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-extrabold text-slate-900">A to Z மனுக்கள் & NOC மையம்</h1>
          <p className="text-slate-600 mt-2">உங்கள் தேவையைத் தேர்ந்தெடுத்து மனுவை உருவாக்குங்கள்</p>
        </div>

        <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
          <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-indigo-950 rounded-3xl p-6 text-white shadow-xl border border-emerald-500/30">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/20 rounded-2xl border border-emerald-400/40">
                <Sparkles className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold tracking-wide text-white">
                  நம்ம பூமி 360 AI — A to Z மனுக்கள் & NOC மையம்
                </h2>
                <p className="text-xs md:text-sm text-emerald-300/90 mt-1">
                  தமிழ்நாட்டின் 38 மாவட்ட மக்களுக்கான 360° அரசு மனுக்கள், வாரிசு NOC & வாடகை ஒப்பந்தங்கள்
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {PETITION_MODULES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleCategoryClick(m.id)}
                className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                  selectedCategory === m.id
                    ? 'bg-emerald-50 border-emerald-500 shadow-md ring-2 ring-emerald-500/30 transform scale-[1.02]'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div>
                  <h4 className={`text-sm font-extrabold ${selectedCategory === m.id ? 'text-emerald-800' : 'text-slate-900'}`}>
                    {m.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">{m.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <div ref={inputSectionRef} className="bg-white border border-emerald-100 rounded-3xl p-5 md:p-7 shadow-sm space-y-5">
            
            {/* Sub-categories Choice Chips */}
            {activeModule.subCategories && (
              <div className="mb-4 space-y-2">
                <label className="text-xs font-bold text-slate-600">சரியான வகையைத் தேர்ந்தெடுக்கவும்:</label>
                <div className="flex flex-wrap gap-2">
                  {activeModule.subCategories.map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => setSelectedSubCategory(sub.id)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                        selectedSubCategory === sub.id 
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' 
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <hr className="border-slate-100 pb-2" />

            <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
              <label className="text-sm font-extrabold text-emerald-800 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-emerald-600" /> 
                {activeModule.title} - விவரங்களை உள்ளிடுக
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLanguage(language === 'ta-IN' ? 'en-US' : 'ta-IN')}
                  className="text-xs font-bold px-3 py-1.5 rounded-full bg-slate-100 border text-slate-700 hover:bg-slate-200"
                >
                  🌐 மொழி: {language === 'ta-IN' ? 'தமிழ்' : 'English'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">{activeModule.senderLabel} - டைப் செய்யவும்</label>
                <textarea
                  rows={3}
                  value={senderInfo}
                  onChange={(e) => setSenderInfo(e.target.value)}
                  placeholder={activeModule.senderPlaceholder}
                  className="w-full p-3 border-2 border-slate-200 rounded-xl text-xs md:text-sm text-slate-900 focus:outline-none focus:border-emerald-500 bg-slate-50 resize-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">{activeModule.receiverLabel} - டைப் செய்யவும்</label>
                <textarea
                  rows={3}
                  value={receiverInfo}
                  onChange={(e) => setReceiverInfo(e.target.value)}
                  placeholder={activeModule.receiverPlaceholder}
                  className="w-full p-3 border-2 border-slate-200 rounded-xl text-xs md:text-sm text-slate-900 focus:outline-none focus:border-emerald-500 bg-slate-50 resize-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">மனுவின் முக்கிய விவரங்கள் / கோரிக்கை</label>
              <textarea
                rows={4}
                value={voiceText}
                onChange={(e) => setVoiceText(e.target.value)}
                placeholder={activeModule.placeholder}
                className="w-full p-4 border-2 border-slate-200 rounded-2xl text-xs md:text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 bg-slate-50 resize-none"
              />
            </div>

            <div className="flex items-center justify-between gap-3 flex-wrap pt-2">
              <button
                type="button"
                onClick={handleToggleRecording}
                className={`px-4 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 transition ${
                  isRecording ? 'bg-red-600 text-white animate-pulse shadow-lg shadow-red-600/30' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                }`}
              >
                {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4 text-emerald-600" />}
                {isRecording ? 'பதிவை நிறுத்து...' : '🎙️ மைக்கில் பேசுக (Zero-Typing)'}
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={handleGenerate}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/30 transition disabled:opacity-50 flex items-center gap-2"
              >
                {loading ? (
                  <span className="animate-pulse">✨ AI மனு தயார் செய்கிறது...</span>
                ) : (
                  <>⚡ A4 சட்ட மனுவை உருவாக்கு</>
                )}
              </button>
            </div>
            
            {docData && (
              <div className="flex justify-between items-center px-2 mt-8 pt-6 border-t border-slate-200">
                <h3 className="text-sm font-extrabold text-slate-800">📄 தயார் செய்யப்பட்ட A4 மனு படிவம் கீழே உள்ளது 👇</h3>
                <button
                  onClick={handlePrint}
                  className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-slate-800 shadow-md cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> அச்சிடு / PDF டவுன்லோடு
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {docData && (
        <div id="print-document-only" className="bg-white border border-slate-300 rounded-2xl p-8 max-w-3xl mx-auto shadow-xl text-slate-900 font-serif space-y-6 mt-4">
          <div className="text-center border-b border-slate-300 pb-4">
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wide">
              {docData.documentTitle || 'அதிகாரப்பூர்வ மனு / சான்றிதழ்'}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm print:text-[12pt]">
            <div>
              <p className="font-bold text-slate-700 print:text-black">{activeModule.senderLabel}:</p>
              <p className="whitespace-pre-line mt-1">{docData.senderInfo || '-'}</p>
            </div>
            <div>
              <p className="font-bold text-slate-700 print:text-black">{activeModule.receiverLabel}:</p>
              <p className="whitespace-pre-line mt-1">{docData.recipientInfo || '-'}</p>
            </div>
          </div>

          <div className="text-sm print:text-[12pt] font-bold bg-slate-50 print:bg-transparent p-3 print:p-0 rounded-xl border border-slate-200 print:border-none">
            <p>{docData.subjectLine || '-'}</p>
          </div>

          <div className="space-y-4 text-sm print:text-[12pt] leading-relaxed">
            {docData.bodyParagraphs?.map((p, idx) => (
              <p key={idx} className="text-justify">{p}</p>
            ))}
          </div>

          {docData.termsOrConditions?.length > 0 && (
            <div className="space-y-2 text-sm print:text-[12pt] border-t border-slate-300 pt-4 mt-4">
              <p className="font-bold">நிபந்தனைகள் & விவரங்கள்:</p>
              <ul className="list-disc pl-5 space-y-2">
                {docData.termsOrConditions.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="text-sm print:text-[12pt] pt-4 mt-4 text-slate-700 print:text-black text-justify">
            <p>{docData.declarationText || 'மேற்கண்ட விவரங்கள் உண்மை என உறுதி கூறுகிறேன்.'}</p>
          </div>

          <div className="pt-16 flex justify-between items-end text-sm print:text-[12pt] font-bold">
            <div>
              <p>சாட்சிகள்:</p>
              <p className="font-normal mt-6">1. ........................................</p>
              <p className="font-normal mt-5">2. ........................................</p>
            </div>
            <div className="text-right">
              <p className="mb-10">இப்படிக்கு,</p>
              <p>(கையொப்பம் / கையொப்பமிடுபவர்)</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
