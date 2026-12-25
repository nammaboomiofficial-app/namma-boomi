import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, RefreshCw, Compass, Star, MessageSquare, Send, Check, Copy } from 'lucide-react';

export default function AstrologyPage() {
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    tob: '',
    unknownTime: false,
    place: '',
    whatsapp: ''
  });

  const [question, setQuestion] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleCalculate = async (e) => {
    if (e) e.preventDefault();
    if (!formData.name || !formData.dob) return;
    setLoading(true);

    try {
      const res = await fetch('/api/generate-astrology', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userQuestion: question }),
      });

      const data = await res.json();
      if (data) {
        setResult(data);
      }
    } catch (error) {
      alert('ஜாதகம் கணக்கிடுவதில் சிக்கல் ஏற்பட்டது.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    const textToCopy = `ராசி: ${result.rasi}\nலக்னம்: ${result.lagnam}\nநட்சத்திரம்: ${result.nakshatram}\nதசா புத்தி: ${result.dasa}\n\nபலன்கள்/பதில்:\n${result.answer}`;
    navigator.clipboard.writeText(textToCopy);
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

        {/* ஹெடர் */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-500/20 rounded-2xl border border-amber-500/30">
              <Compass className="w-7 h-7 text-amber-400" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold">360° திருக்கணித AI ஜோதிடம் 🔮</h1>
              <p className="text-xs text-slate-400 mt-1">துல்லியமான ராசி, நட்சத்திரக் கணிப்பு மற்றும் AI ஜோதிடர் கேள்வி-பதில்.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* படிவம் */}
          <form onSubmit={handleCalculate} className="md:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">பெயர்</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="உங்கள் பெயர்"
                className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">பிறந்த தேதி</label>
                <input 
                  type="date" 
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">பிறந்த நேரம்</label>
                <input 
                  type="time" 
                  name="tob"
                  value={formData.tob}
                  onChange={handleChange}
                  disabled={formData.unknownTime}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none disabled:bg-slate-100"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="unknownTime"
                name="unknownTime"
                checked={formData.unknownTime}
                onChange={handleChange}
                className="rounded text-amber-600 focus:ring-amber-500"
              />
              <label htmlFor="unknownTime" className="text-xs text-slate-600 font-medium">பிறந்த நேரம் துல்லியமாகத் தெரியாது</label>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">பிறந்த ஊர்</label>
              <input 
                type="text" 
                name="place"
                value={formData.place}
                onChange={handleChange}
                placeholder="எ.கா: சென்னை, செங்கல்பட்டு"
                className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl transition shadow-md flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? 'ஜாதகம் கணக்கிடப்படுகிறது...' : 'ஜாதகம் கணக்கிடு (Calculate 360°) 🌟'}
            </button>
          </form>

          {/* முடிவுகள் மற்றும் AI கேள்வி-பதில் */}
          <div className="md:col-span-7 space-y-4">
            
            {/* 1. ஜாதகக் குறிப்பு அட்டவணைகள் (Basic Details Cards) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl text-center">
                <p className="text-[10px] font-bold text-amber-700 uppercase">ராசி</p>
                <p className="text-sm font-extrabold text-slate-900 mt-1">{result?.rasi || '-'}</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 p-3 rounded-2xl text-center">
                <p className="text-[10px] font-bold text-purple-700 uppercase">லக்னம்</p>
                <p className="text-sm font-extrabold text-slate-900 mt-1">{result?.lagnam || '-'}</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 p-3 rounded-2xl text-center">
                <p className="text-[10px] font-bold text-blue-700 uppercase">நட்சத்திரம்</p>
                <p className="text-sm font-extrabold text-slate-900 mt-1">{result?.nakshatram || '-'}</p>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl text-center">
                <p className="text-[10px] font-bold text-emerald-700 uppercase">நடப்பு தசா</p>
                <p className="text-[11px] font-extrabold text-slate-900 mt-1 truncate">{result?.dasa || '-'}</p>
              </div>
            </div>

            {/* 2. பலன்கள் & பதில் பெட்டி */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b pb-2">
                <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-500" /> AI ஜாதக பலன்கள் & பதில்கள்
                </h2>
                {result && (
                  <button 
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-[11px] font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'காப்பி செய்யப்பட்டது' : 'காப்பி செய்'}
                  </button>
                )}
              </div>

              <div className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 min-h-[140px] whitespace-pre-wrap">
                {result?.answer || 'உங்கள் விவரங்களை உள்ளிட்டு "ஜாதகம் கணக்கிடு" பட்டனை அழுத்தவும். அதன் பிறகு உங்கள் கேள்விகளை கீழே கேட்கலாம்...'}
              </div>

              {/* 3. AI ஜோதிடரிடம் கேள்வி கேட்கும் பெட்டி (Chat Input) */}
              <div className="pt-2">
                <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-600" /> AI ஜோதிடரிடம் நேரடியாகக் கேள்வி கேட்க:
                </label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="எ.கா: எனக்கு சொந்த வீடு எப்போது அமையும்? / தொழில் பலன் எப்படி?"
                    className="flex-1 p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleCalculate}
                    disabled={loading || !formData.name}
                    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0"
                  >
                    {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5 text-amber-400" />}
                    கேள்
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
