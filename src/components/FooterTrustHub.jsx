import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Info, MessageSquare, CheckCircle2, FileText, Mail } from 'lucide-react';

export default function FooterTrustHub() {
  const [feedback, setFeedback] = useState({ name: '', district: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.message.trim()) return;

    try {
      await fetch('/api/track-install', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'user_feedback',
          ...feedback,
          timestamp: new Date().toISOString()
        })
      });
    } catch (err) {}

    setSent(true);
    setFeedback({ name: '', district: '', message: '' });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <footer className="w-full bg-slate-50 border-t border-slate-200 text-slate-600 mt-10 pb-24 sm:pb-10">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* 1. நம்மைப் பற்றி (About Us) */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
            <span>🌱 நம்ம பூமி 360°</span>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">
              SUPER APP
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            தமிழ்நாடு மக்களுக்கான ஒருங்கிணைந்த நிலம், விவசாயம், அரசு ஆவண வழிகாட்டல், வங்கி கடன் திட்ட அறிக்கை (DPR) மற்றும் AI நிதி வாழ்வியல் டிஜிட்டல் தளம்.
          </p>
          <p className="text-[11px] text-slate-500">
            📍 தலைமையகம்: காஞ்சிபுரம் மாவட்டம், தமிழ்நாடு.<br />
            🤝 நிறுவனர் & நிர்வாகம்: <span className="text-slate-700 font-medium">S. உதயகுமார் (நம்ம பூமி டிஜிட்டல் குழுமம்)</span>
          </p>
        </div>

        {/* 2. சட்ட திட்டம் & AdSense Policy Links */}
        <div className="space-y-2.5">
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-700" /> சட்ட திட்டம் & வெளிப்படைத்தன்மை
          </h4>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            <strong className="text-slate-700">பொறுப்புத் துறப்பு (Disclaimer):</strong> இது பொதுமக்கள் பயன்பாட்டிற்கான தனியார் தகவல் மற்றும் வழிகாட்டி தளம் மட்டுமே; எந்த அரசுத் துறையின் அதிகாரப்பூர்வ இணையதளமும் அல்ல.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              href="/about"
              className="text-[11px] bg-white shadow-sm hover:bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg text-emerald-800 flex items-center gap-1"
            >
              <Info className="w-3 h-3" /> நம்மைப் பற்றி
            </Link>
            <Link
              href="/privacy-policy"
              className="text-[11px] bg-white shadow-sm hover:bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg text-emerald-700 flex items-center gap-1"
            >
              <ShieldCheck className="w-3 h-3" /> தனியுரிமைக் கொள்கை
            </Link>
            <Link
              href="/terms"
              className="text-[11px] bg-white shadow-sm hover:bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg text-slate-600 flex items-center gap-1"
            >
              <FileText className="w-3 h-3" /> விதிமுறைகள்
            </Link>
            <Link
              href="/contact"
              className="text-[11px] bg-white shadow-sm hover:bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg text-emerald-700 flex items-center gap-1"
            >
              <Mail className="w-3 h-3" /> தொடர்பு கொள்ள
            </Link>
          </div>
        </div>

        {/* 3. மக்கள் கருத்து & ஆலோசனைப் படிவம் */}
        <div className="bg-white shadow-sm border border-slate-200 rounded-2xl p-4 space-y-2.5">
          <h4 className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4" /> உங்கள் கருத்து & ஆலோசனைகள்
          </h4>

          {sent ? (
            <div className="py-4 text-center space-y-1">
              <CheckCircle2 className="w-7 h-7 text-emerald-700 mx-auto" />
              <p className="text-xs font-semibold text-emerald-700">நன்றி! உங்கள் கருத்து எங்களுக்குக் கிடைத்தது.</p>
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="உங்கள் பெயர்"
                  value={feedback.name}
                  onChange={(e) => setFeedback({ ...feedback, name: e.target.value })}
                  className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-900 focus:outline-none focus:border-emerald-200"
                />
                <input
                  type="text"
                  placeholder="மாவட்டம்"
                  value={feedback.district}
                  onChange={(e) => setFeedback({ ...feedback, district: e.target.value })}
                  className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-900 focus:outline-none focus:border-emerald-200"
                />
              </div>
              <textarea
                rows="2"
                required
                placeholder="நம்ம பூமி 360° ஆப் பற்றிய உங்கள் கருத்து அல்லது புதிய சேவைத் தேவையை எழுதுங்கள்..."
                value={feedback.message}
                onChange={(e) => setFeedback({ ...feedback, message: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-900 focus:outline-none focus:border-emerald-200"
              />
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-1.5 rounded-lg transition"
              >
                கருத்தை அனுப்புக →
              </button>
            </form>
          )}
        </div>
      </div>

      {/* அடிப்பக்க காப்புரிமை வரி */}
      <div className="border-t border-slate-200 pt-4 px-4 text-center text-[11px] text-slate-500">
        © 2026 நம்ம பூமி 360° (Namma Bhoomi 360°). அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. • இந்திய டிஜிட்டல் தரவு பாதுகாப்புச் சட்டத்திற்கு (DPDP Act 2023) உட்பட்டது.
      </div>
    </footer>
  );
}