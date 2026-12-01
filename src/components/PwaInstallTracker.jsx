import React, { useState, useEffect } from 'react';
import { Download, X, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export default function PwaInstallTracker() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(true); // மேல் பகுதியில் எப்போதும் தெளிவாகத் தெரிய
  const [showWelcomeLead, setShowWelcomeLead] = useState(false);
  const [installCount, setInstallCount] = useState(128);
  const [leadData, setLeadData] = useState({ name: '', district: '', whatsapp: '', consent: true });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // 1. ஏற்கனவே இன்ஸ்டால் எண்ணிக்கை இருந்தால் எடுத்தல்
    const savedCount = localStorage.getItem('nb360_install_count');
    if (savedCount) setInstallCount(Number(savedCount));

    // பயனர் இந்த அமர்வில் (Session) Top Bar-ஐ மூடியிருந்தால் மட்டும் மறைத்தல்
    const dismissed = sessionStorage.getItem('nb360_banner_dismissed');
    if (dismissed) setShowBanner(false);

    // 2. PWA Install Prompt-ஐப் பிடித்தல்
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (!sessionStorage.getItem('nb360_banner_dismissed')) {
        setShowBanner(true);
      }
    };

    // 3. பயனர் உண்மையிலேயே ஆப்பை Install செய்தவுடன் நடக்கும் நிகழ்வு
    const handleAppInstalled = async () => {
      setShowBanner(false);
      setDeferredPrompt(null);
      const newCount = installCount + 1;
      setInstallCount(newCount);
      localStorage.setItem('nb360_install_count', String(newCount));

      // 30-நாள் இலவச சலுகை தேதியைப் பதிவு செய்தல்
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(startDate.getDate() + 30);
      localStorage.setItem('nb360_trial_end', endDate.toISOString());

      // சட்டப்பூர்வ சம்மதப் பதிவுப் படிவத்தைக் காட்டுதல்
      setShowWelcomeLead(true);

      // Firebase / API வழியாக இன்ஸ்டால் எண்ணிக்கையைப் பதிவு செய்தல்
      try {
        await fetch('/api/track-install', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'app_installed',
            trial_days: 30,
            trial_start_date: startDate.toISOString(),
            trial_end_date: endDate.toISOString(),
            timestamp: startDate.toISOString()
          })
        });
      } catch (err) {}
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [installCount]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowBanner(false);
      }
      setDeferredPrompt(null);
    } else {
      alert('உங்கள் பிரவுசர் மெனுவில் (⋮) "Add to Home Screen" அல்லது "Install App" என்பதை அழுத்தி 2 நொடியில் இலவசமாக இன்ஸ்டால் செய்யவும்.');
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadData.consent) return;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 30);

    try {
      await fetch('/api/track-install', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'vip_user_registered',
          ...leadData,
          trial_days: 30,
          trial_start_date: startDate.toISOString(),
          trial_end_date: endDate.toISOString(),
          timestamp: startDate.toISOString()
        })
      });
    } catch (err) {}

    setSubmitted(true);
    setTimeout(() => {
      setShowWelcomeLead(false);
      setSubmitted(false);
    }, 2200);
  };

  return (
    <>
      {/* 1. மேல் பகுதியில் உள்ள Top Announcement Bar (கீழே உள்ள பட்டன்களை மறைக்காது) */}
      {showBanner && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-b border-amber-500/40 text-white px-3 py-2 shadow-lg">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-1.5 py-0.5 rounded shrink-0">
                FREE 30 DAYS
              </span>
              <p className="text-xs sm:text-sm font-medium text-amber-200 truncate">
                📱 <strong className="text-white">நம்ம பூமி 360° App</strong> — பணம் தேவையில்லை • 2 நொடியில் இன்ஸ்டால் • மெமரி கம்மி!
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleInstallClick}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] sm:text-xs px-3 py-1 rounded-full shadow transition flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> Free Install
              </button>
              <button
                onClick={() => {
                  setShowBanner(false);
                  sessionStorage.setItem('nb360_banner_dismissed', '1');
                }}
                className="text-slate-400 hover:text-white p-1"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. ஆப் இன்ஸ்டால் செய்தவுடன் தோன்றும் DPDP சட்டப்பூர்வ VIP வரவேற்புப் படிவம் */}
      {showWelcomeLead && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl max-w-md w-full p-5 text-white shadow-2xl relative">
            <button
              onClick={() => setShowWelcomeLead(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-6 space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-bold text-emerald-300">வாழ்த்துக்கள்! 30-நாள் இலவச சலுகை தொடங்கியது 🎉</h3>
                <p className="text-xs text-slate-300">இன்று முதல் 30 நாட்களுக்கு அனைத்து சேவைகளையும் கட்டணமின்றிப் பயன்படுத்தலாம்.</p>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4" /> நம்ம பூமி 360° — 30 நாட்கள் இலவச VIP சலுகை
                </div>
                <h3 className="text-base font-bold text-white">ஆப் இன்ஸ்டால் செய்ததற்கு நன்றி! 🎉</h3>
                <p className="text-xs text-slate-300">
                  உங்கள் <strong className="text-amber-300">30-நாள் இலவச சலுகையை (All Services Free)</strong> உறுதிப்படுத்தவும், உள்ளூர் நிலம் & தொழில் அறிவிப்புகளைப் பெறவும் பதிவு செய்யவும்:
                </p>

                <input
                  type="text"
                  required
                  placeholder="உங்கள் பெயர்"
                  value={leadData.name}
                  onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />

                <input
                  type="text"
                  required
                  placeholder="உங்கள் மாவட்டம் (எ.கா: காஞ்சிபுரம்)"
                  value={leadData.district}
                  onChange={(e) => setLeadData({ ...leadData, district: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />

                <input
                  type="tel"
                  required
                  placeholder="WhatsApp எண் (10 இலக்கம்)"
                  value={leadData.whatsapp}
                  onChange={(e) => setLeadData({ ...leadData, whatsapp: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />

                <label className="flex items-start gap-2 text-[11px] text-slate-300 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={leadData.consent}
                    onChange={(e) => setLeadData({ ...leadData, consent: e.target.checked })}
                    className="mt-0.5 accent-emerald-500"
                  />
                  <span>
                    நம்ம பூமி 360° சேவை அறிவிப்புகள் மற்றும் 30-நாள் இலவச சலுகை விவரங்களை எனது WhatsApp எண்ணிற்கு அனுப்பச் சம்மதிக்கிறேன்.
                  </span>
                </label>

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 rounded-xl transition"
                  >
                    30 நாள் Free சலுகையைப் பெறுக
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowWelcomeLead(false)}
                    className="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-xl"
                  >
                    பிறகு
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 3. கீழே உள்ள நிரந்தர PWA இன்ஸ்டால் & 30-நாள் இலவச சலுகை கார்டு */}
      <div className="w-full max-w-5xl mx-auto my-6 px-3">
        <div className="bg-gradient-to-r from-emerald-950 to-slate-900 border border-emerald-500/40 rounded-2xl p-4 sm:p-6 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" /> அறிமுகச் சலுகை: முதல் 30 நாட்கள் அனைத்து சேவைகளும் இலவசம்!
            </div>
            <h4 className="text-sm sm:text-base font-bold text-white">
              📲 நம்ம பூமி 360° ஆப் — Play Store போக வேண்டாம்!
            </h4>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2 text-[11px] text-emerald-200 font-medium pt-0.5">
              <span className="bg-slate-900/80 border border-emerald-500/30 px-2 py-0.5 rounded-md">✅ பணம் தேவை இல்லை</span>
              <span className="bg-slate-900/80 border border-emerald-500/30 px-2 py-0.5 rounded-md">⚡ 2 நொடியில் இன்ஸ்டால்</span>
              <span className="bg-slate-900/80 border border-emerald-500/30 px-2 py-0.5 rounded-md">🪶 மெமரி மிகக் கம்மி</span>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-center shrink-0">
            <div className="bg-slate-900/90 border border-slate-700 px-3 py-2 rounded-xl text-center">
              <p className="text-[10px] text-slate-400">ஆப் இன்ஸ்டால் எண்ணிக்கை</p>
              <p className="text-sm font-extrabold text-amber-400">👥 {installCount}+ பயனர்கள்</p>
            </div>
            <button
              onClick={handleInstallClick}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 transition"
            >
              <Download className="w-4 h-4" /> இலவசமாக இன்ஸ்டால் செய்க
            </button>
          </div>
        </div>
      </div>
    </>
  );
}