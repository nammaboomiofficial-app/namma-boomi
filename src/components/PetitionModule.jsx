import React, { useState, useRef } from 'react';
import { FileText, Mic, Square, Download, Printer, Sparkles, Building2, UserCheck, ShieldAlert, Award } from 'lucide-react';

const PETITION_MODULES = [
  { id: 'commercial_rent', title: '🏬 வணிகக் கடை & வீட்டு வாடகை ஒப்பந்தம்', desc: 'வாடகை ஒப்பந்தப் பத்திரம், குத்தகை & காலி செய்யக் கோரும் நோட்டீஸ்' },
  { id: 'post_death_transfer', title: '🪦 இறந்தவர் சொத்து & பட்டா பெயர் மாற்றம்', desc: 'வாரிசுகளுக்கான பட்டா, மின் இணைப்பு, சொத்துவரி பெயர் மாற்ற மனு' },
  { id: 'heirship_noc', title: '📜 வாரிசு உரிமை & ஆட்சேபனையின்மை NOC', desc: 'வாரிசுகளின் NOC, உரிமைத் துறப்புப் பத்திரம் & பாகப்பிரிவினை இசைவு' },
  { id: 'govt_civic', title: '🏛️ அரசு, உள்ளாட்சி & பட்டா மனுக்கள்', desc: 'வட்டாட்சியர், பஞ்சாயத்து, குடிநீர் & தெருவிளக்கு மனுக்கள்' },
  { id: 'police_legal', title: '🛡️ காவல்துறைப் புகார் & காணாமல் போன NOC', desc: 'நில ஆக்கிரமிப்பு புகார், காணாமல் போன பத்திரங்கள் NOC, சட்ட அறிவிப்பு' },
  { id: 'banking_education', title: '🏦 வங்கி, கல்வி & அனைத்து வகை NOC', desc: 'வங்கி கடன் தள்ளுபடி, CIBIL, கல்விக்கடன், TC & தீயணைப்பு/மாசு NOC' }
];

export default function PetitionModule() {
  const [selectedCategory, setSelectedCategory] = useState('commercial_rent');
  const [language, setLanguage] = useState('ta-IN');
  const [voiceText, setVoiceText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [docData, setDocData] = useState(null);

  const recognitionRef = useRef(null);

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
      alert('தயவுசெய்து உங்கள் பிரச்சனை அல்லது விவரங்களை டைப் செய்யவும் அல்லது மைக்கில் பேசவும்.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/generate-petition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: selectedCategory,
          voiceText,
          language
        })
      });

      const result = await res.json();
      if (result.success && result.data) {
        setDocData(result.data);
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

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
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

      {/* Module Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {PETITION_MODULES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelectedCategory(m.id)}
            className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between ${
              selectedCategory === m.id
                ? 'bg-emerald-50 border-emerald-500 shadow-md ring-2 ring-emerald-500/30'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <div>
              <h4 className="text-sm font-extrabold text-slate-900">{m.title}</h4>
              <p className="text-xs text-slate-600 mt-1">{m.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Input Section - தற்காலிகமாக மறைக்கப்பட்டுள்ளது */}
       
      <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <label className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-emerald-600" /> உங்கள் தேவையை மைக்கில் பேசுங்கள் அல்லது டைப் செய்யுங்கள்
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(language === 'ta-IN' ? 'en-US' : 'ta-IN')}
              className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 border text-slate-700"
            >
              🌐 மொழி: {language === 'ta-IN' ? 'தமிழ்' : 'English'}
            </button>
          </div>
        </div>

        <textarea
          rows={4}
          value={voiceText}
          onChange={(e) => setVoiceText(e.target.value)}
          placeholder="எடுத்துக்காட்டு: என் தந்தை சுப்பையா மறைந்துவிட்டார். எங்கள் கடையில் எனது பெயர் பட்டாவில் மாற வேண்டும். எனது தம்பி வேலன் ஆட்சேபனையின்மை NOC தருகிறார்..."
          className="w-full p-3.5 border border-slate-300 rounded-2xl text-xs md:text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
        />

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <button
            type="button"
            onClick={handleToggleRecording}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 transition ${
              isRecording ? 'bg-red-600 text-white animate-pulse' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
            }`}
          >
            {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4 text-emerald-600" />}
            {isRecording ? 'பதிவை நிறுத்து...' : '🎙️ மைக்கில் பேசுக (Zero-Typing)'}
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={handleGenerate}
            className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/20 transition disabled:opacity-50"
          >
            {loading ? '✨ AI மனு தயார் செய்கிறது...' : '⚡ A4 சட்ட மனுவை உருவாக்கு'}
          </button>
        </div>
      </div>
      

      {/* Printable A4 PDF Preview */}
      {docData && (
        <div className="bg-slate-100 p-4 rounded-3xl space-y-4">
          <div className="flex justify-between items-center px-2">
            <h3 className="text-sm font-extrabold text-slate-800">📄 தயார் செய்யப்பட்ட A4 மனு படிவம்</h3>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-slate-800"
            >
              <Printer className="w-4 h-4" /> அச்சிடு / A4 PDF டவுன்லோடு
            </button>
          </div>

          <div className="bg-white border border-slate-300 rounded-2xl p-8 max-w-3xl mx-auto shadow-xl text-slate-900 font-serif space-y-6">
            <div className="text-center border-b pb-4">
              <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wide">
                {docData.documentTitle || 'அதிகாரப்பூர்வ மனு / சான்றிதழ்'}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-bold text-slate-700">அனுப்புநர் / முதன்மை தரப்பு:</p>
                <p className="whitespace-pre-line mt-1">{docData.senderInfo || '-'}</p>
              </div>
              <div>
                <p className="font-bold text-slate-700">பெறுநர் / பெறுகின்ற அதிகாரி:</p>
                <p className="whitespace-pre-line mt-1">{docData.recipientInfo || '-'}</p>
              </div>
            </div>

            <div className="text-xs font-bold bg-slate-50 p-3 rounded-xl border border-slate-200">
              <p>{docData.subjectLine || '-'}</p>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              {docData.bodyParagraphs?.map((p, idx) => (
                <p key={idx} className="text-justify">{p}</p>
              ))}
            </div>

            {docData.termsOrConditions?.length > 0 && (
              <div className="space-y-2 text-xs border-t pt-3">
                <p className="font-bold">நிபந்தனைகள் & ஆட்சேபனையின்மை வரிகள்:</p>
                <ul className="list-disc pl-5 space-y-1">
                  {docData.termsOrConditions.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="text-xs pt-4 text-slate-700">
              <p>{docData.declarationText || 'மேற்கண்ட விவரங்கள் உண்மை என உறுதி கூறுகிறேன்.'}</p>
            </div>

            <div className="pt-8 flex justify-between items-end text-xs font-bold">
              <div>
                <p>சாட்சிகள்:</p>
                <p className="font-normal mt-1">1. ........................................</p>
                <p className="font-normal">2. ........................................</p>
              </div>
              <div className="text-right">
                <p className="mb-8">இப்படிக்கு,</p>
                <p>(கையொப்பம் / கையொப்பமிடுபவர்)</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
