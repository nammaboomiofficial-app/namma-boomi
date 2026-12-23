import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Palette, Sparkles, Copy, Check, RefreshCw, Smartphone, Volume2, Image as ImageIcon } from 'lucide-react';

export default function MediaStudioPage() {
  const [category, setCategory] = useState('realestate'); // 'realestate', 'shop', 'hotel', 'offer'
  const [businessName, setBusinessName] = useState('');
  const [offerText, setOfferText] = useState('');
  const [contactNo, setContactNo] = useState('');
  const [locationText, setLocationText] = useState('');
  const [themeColor, setThemeColor] = useState('from-indigo-600 to-purple-600');
  
  const [adResult, setAdResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!businessName.trim()) return;
    setLoading(true);

    try {
      const res = await fetch('/api/generate-media-ad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, businessName, offerText, contactNo, locationText }),
      });

      const data = await res.json();
      if (data) {
        setAdResult(data);
      }
    } catch (error) {
      alert('விளம்பரம் உருவாக்குவதில் சிக்கல் ஏற்பட்டது.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyText = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        
        <Link 
          href="/ai-hub" 
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-sm transition"
        >
          <ArrowLeft className="w-4 h-4" /> AI சூப்பர் ஸ்டுடியோவிற்குத் திரும்ப
        </Link>

        {/* ஹெடர் */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-rose-500/20 rounded-2xl border border-rose-500/30">
              <Palette className="w-7 h-7 text-rose-400" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold">AI விளம்பர போஸ்டர் & மீடியா ஸ்டுடியோ 🎨</h1>
              <p className="text-xs text-slate-400 mt-1">HD விளம்பரப் போஸ்டர்கள், WhatsApp உரைகள் மற்றும் குரல் விளம்பரங்களை நொடியில் உருவாக்குங்கள்.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* படிவம் (Inputs) */}
          <form onSubmit={handleGenerate} className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">தொழில் வகையைத் தேர்ந்தெடுக்கவும்:</label>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setCategory('realestate')}
                  className={`py-2 rounded-lg transition ${category === 'realestate' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  🏡 ரியல் எஸ்டேட்
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('shop')}
                  className={`py-2 rounded-lg transition ${category === 'shop' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  🛒 கடை / ஸ்டோர்
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('hotel')}
                  className={`py-2 rounded-lg transition ${category === 'hotel' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  🍔 உணவகம்
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('offer')}
                  className={`py-2 rounded-lg transition ${category === 'offer' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  🎉 சிறப்புச் சலுகை
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">நிறுவனம் / கடை பெயர்</label>
              <input 
                type="text" 
                value={businessName} 
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="எ.கா: பூமி ரியல் எஸ்டேட் / சக்தி டெக்ஸ்டைல்ஸ்"
                className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">சலுகை / சிறப்பு விவரங்கள்</label>
              <textarea 
                rows="3" 
                value={offerText} 
                onChange={(e) => setOfferText(e.target.value)}
                placeholder="எ.கா: DTCP மனைகள் விற்பனைக்கு / தீபாவளி 20% தள்ளுபடி..."
                className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">தொடர்பு எண்</label>
                <input 
                  type="text" 
                  value={contactNo} 
                  onChange={(e) => setContactNo(e.target.value)}
                  placeholder="9876543210"
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ஊர் / இடம்</label>
                <input 
                  type="text" 
                  value={locationText} 
                  onChange={(e) => setLocationText(e.target.value)}
                  placeholder="செங்கல்பட்டு"
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                />
              </div>
            </div>

            {/* போஸ்டர் தீம் கலர் */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">போஸ்டர் வண்ணம் (Theme):</label>
              <div className="flex items-center gap-2">
                {[
                  { name: 'Royal Purple', class: 'from-indigo-600 to-purple-600' },
                  { name: 'Bright Crimson', class: 'from-rose-600 to-red-600' },
                  { name: 'Emerald Green', class: 'from-emerald-600 to-teal-600' },
                  { name: 'Sunset Gold', class: 'from-amber-500 to-orange-600' },
                ].map((t) => (
                  <button
                    key={t.class}
                    type="button"
                    onClick={() => setThemeColor(t.class)}
                    className={`w-7 h-7 rounded-full bg-gradient-to-r ${t.class} border-2 ${themeColor === t.class ? 'border-slate-900 scale-110' : 'border-transparent'}`}
                  />
                ))}
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition shadow-md flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? 'AI விளம்பரம் உருவாக்குகிறது...' : 'AI விளம்பரம் உருவாக்கு 🎨'}
            </button>
          </form>

          {/* முடிவுகள் (Preview & Results) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* 1. லைவ் போஸ்டர் கார்டு */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-rose-600" /> HD டிஜிட்டல் போஸ்டர் கார்டு
              </h2>
              
              <div className={`p-6 rounded-2xl bg-gradient-to-br ${themeColor} text-white shadow-lg space-y-4 text-center relative overflow-hidden`}>
                <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-md text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  {category}
                </div>
                <h3 className="text-2xl font-black tracking-tight">{businessName || 'நிறுவனத்தின் பெயர்'}</h3>
                <p className="text-sm font-medium bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/20">
                  {offerText || 'உங்கள் சிறப்புச் சலுகைகள் மற்றும் விவரங்கள் இங்கே தோன்றும்.'}
                </p>
                <div className="flex items-center justify-center gap-4 text-xs font-bold pt-2 border-t border-white/20">
                  <span>📍 {locationText || 'இடம்'}</span>
                  <span>📞 {contactNo || 'தொடர்பு எண்'}</span>
                </div>
              </div>
            </div>

            {/* 2. WhatsApp விளம்பர உரை */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-emerald-600" /> WhatsApp விளம்பர உரை
                </h2>
                {adResult?.whatsappText && (
                  <button 
                    onClick={() => handleCopyText(adResult.whatsappText)}
                    className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'காப்பி செய்யப்பட்டது' : 'காப்பி செய்'}
                  </button>
                )}
              </div>
              <pre className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200 min-h-[100px]">
                {adResult?.whatsappText || 'விவரங்களை உள்ளிட்டு பட்டனை அழுத்தவும்...'}
              </pre>
            </div>

            {/* 3. குரல் விளம்பர வசனம் (Audio Script) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <h2 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-purple-600" /> 15-செகண்ட் குரல் விளம்பர வசனம் (Voice Script)
              </h2>
              <pre className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed bg-purple-50/50 p-3 rounded-xl border border-purple-100 min-h-[80px]">
                {adResult?.voiceScript || 'குரல் விளம்பர வசனம் இங்கே தோன்றும்...'}
              </pre>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
