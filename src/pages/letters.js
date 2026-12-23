import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, Copy, Check, Sparkles, Languages, RefreshCw } from 'lucide-react';

export default function LettersPage() {
  const [outputLang, setOutputLang] = useState('ta');
  const [senderName, setSenderName] = useState('');
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/generate-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderName,
          recipient,
          subject,
          details,
          outputLang,
        }),
      });

      const data = await res.json();
      if (data.letter) {
        setGeneratedLetter(data.letter);
      } else {
        setGeneratedLetter('கடிதம் உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.');
      }
    } catch (error) {
      setGeneratedLetter('தொடர்பு கொள்வதில் சிக்கல் ஏற்பட்டது.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        
        <Link 
          href="/ai-hub" 
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-sm transition"
        >
          <ArrowLeft className="w-4 h-4" /> AI சூப்பர் ஸ்டுடியோவிற்குத் திரும்ப
        </Link>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-500/20 rounded-2xl border border-indigo-500/30">
              <Mail className="w-7 h-7 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold">AI ஸ்மார்ட் வணிகக் கடிதங்கள் ✉️</h1>
              <p className="text-xs text-slate-400 mt-1">தமிழ், Tanglish, அல்லது English-ல் உள்ளிடுங்கள் — AI 100% முறையான கடிதமாக மாற்றும்.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* படிவம் */}
          <form onSubmit={handleGenerate} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            
            {/* இறுதி கடித மொழி */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                <Languages className="w-3.5 h-3.5 text-indigo-600" /> நீங்கள் உருவாக்க விரும்பும் கடித மொழி:
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setOutputLang('ta')}
                  className={`py-2 rounded-lg transition flex items-center justify-center gap-1.5 ${outputLang === 'ta' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  🇮🇳 தமிழ் கடிதம்
                </button>
                <button
                  type="button"
                  onClick={() => setOutputLang('en')}
                  className={`py-2 rounded-lg transition flex items-center justify-center gap-1.5 ${outputLang === 'en' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  🇬🇧 English Letter
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">உங்கள் பெயர் (Name)</label>
              <input 
                type="text" 
                value={senderName} 
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="எ.கா: S. Udayakumar / உதயகுமார்"
                className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">பெறுநர் (Recipient)</label>
              <input 
                type="text" 
                value={recipient} 
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="எ.கா: Indian Bank Manager / வட்டாட்சியர்"
                className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">பொருள் (Subject)</label>
              <input 
                type="text" 
                value={subject} 
                onChange={(e) => setSubject(e.target.value)}
                placeholder="எ.கா: Mobile bank and online bank / Patta maatram"
                className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">சுருக்கமான விவரங்கள் (Details in Tamil / Tanglish / English)</label>
              <textarea 
                rows="4" 
                value={details} 
                onChange={(e) => setDetails(e.target.value)}
                placeholder="எ.கா: enathu vangi ennirkku mobil bank matrum online bank work aaga vendum..."
                className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition shadow-md flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? 'AI கடிதம் உருவாக்குகிறது...' : 'AI கடிதம் உருவாக்கு ✉️'}
            </button>
          </form>

          {/* உருவாக்கப்பட்ட கடிதம் */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b pb-2 mb-3">
                <h2 className="text-sm font-extrabold text-slate-900">
                  தயாரான கடிதம் ({outputLang === 'ta' ? 'தமிழ்' : 'ENGLISH'})
                </h2>
                {generatedLetter && (
                  <button 
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-2.5 py-1 rounded-lg transition"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'காப்பி செய்யப்பட்டது' : 'காப்பி செய்'}
                  </button>
                )}
              </div>
              <pre className="text-xs text-slate-800 font-sans whitespace-pre-wrap leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 min-h-[260px]">
                {generatedLetter || 'இடதுபுறம் தகவல்களை டைப் செய்து "AI கடிதம் உருவாக்கு" பட்டனை அழுத்தவும்...'}
              </pre>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
