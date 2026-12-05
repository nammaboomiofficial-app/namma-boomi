import React, { useState, useEffect } from 'react';
import { Download, X, CheckCircle2, ShieldCheck, Sparkles, Gift, Bell } from 'lucide-react';

const TN_DISTRICTS = [
  'செங்கல்பட்டு', 'காஞ்சிபுரம்', 'சென்னை', 'திருவள்ளூர்', 'கோயம்புத்தூர்',
  'மதுரை', 'திருச்சிராப்பள்ளி', 'சேலம்', 'திருநெல்வேலி', 'திருப்பூர்',
  'ஈரோடு', 'வேலூர்', 'தூத்துக்குடி', 'திண்டுக்கல்', 'தஞ்சாவூர்',
  'ராணிப்பேட்டை', 'விருதுநகர்', 'கரூர்', 'நீலகிரி', 'கடலூர்',
  'விழுப்புரம்', 'கள்ளக்குறிச்சி', 'திருவண்ணாமலை', 'நாமக்கல்',
  'தர்மபுரி', 'கிருஷ்ணகிரி', 'நாகப்பட்டினம்', 'மயிலாடுதுறை',
  'திருவாரூர்', 'புதுக்கோட்டை', 'சிவகங்கை', 'ராமநாதபுரம்',
  'தேனி', 'தென்காசி', 'கன்னியாகுமரி', 'அரியலூர்', 'பெரம்பலூர்', 'திருப்பத்தூர்'
];

// மேல்/நடுப் பகுதியில் வைக்கக்கூடிய தனி பேனர் காம்போனென்ட்
// வெப்சைட்டின் மிக மேல் பகுதியில் (Header-க்கு மேலே) ஒட்டியவாறு வரும் Top Announcement Bar
export function AppInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('nb360_banner_dismissed');
    if (dismissed) setShowBanner(false);

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (!sessionStorage.getItem('nb360_banner_dismissed')) {
        setShowBanner(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') setShowBanner(false);
      setDeferredPrompt(null);
    } else {
      alert('உங்கள் பிரவுசர் மெனுவில் (⋮) "Add to Home Screen" அல்லது "Install App" என்பதை அழுத்தி 2 நொடியில் இலவசமாக இன்ஸ்டால் செய்யவும்.');
    }
  };

  if (!showBanner) return null;

  return (
    <div className="w-full bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-b border-amber-500/40 text-white px-3 py-2 shadow-md relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-left overflow-hidden">
          <span className="bg-amber-500 text-slate-950 text-[10px] sm:text-[11px] font-extrabold px-2 py-0.5 rounded shrink-0">
            FREE 30 DAYS
          </span>
          <p className="text-[11px] sm:text-xs font-medium text-amber-200 truncate">
            📱 <strong className="text-white">நம்ம பூமி 360° App</strong> — 30 நாட்கள் இலவசம் • 2 நொடியில் இன்ஸ்டால்!
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={handleInstallClick}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] px-3 py-1 rounded-full shadow transition flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3 h-3" /> Install
          </button>
          <button
            onClick={() => {
              setShowBanner(false);
              sessionStorage.setItem('nb360_banner_dismissed', '1');
            }}
            className="text-slate-400 hover:text-white p-1 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PwaInstallTracker() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showWelcomeLead, setShowWelcomeLead] = useState(false);
  const [showVipReminder, setShowVipReminder] = useState(false);
  const [installCount, setInstallCount] = useState(128);
  const [leadData, setLeadData] = useState({ name: '', district: 'செங்கல்பட்டு', whatsapp: '', consent: true });
  const [submitted, setSubmitted] = useState(false);

  // மாவட்ட அறிவிப்பு (District Alert) மாநிலங்கள்
  const [alertDistrict, setAlertDistrict] = useState('செங்கல்பட்டு');
  const [alertsEnabled, setAlertsEnabled] = useState(false);
  const [alertStatusMsg, setAlertStatusMsg] = useState('');

  useEffect(() => {
    const savedCount = localStorage.getItem('nb360_install_count');
    if (savedCount) setInstallCount(Number(savedCount));

    const savedAlertDistrict = localStorage.getItem('nb360_alert_district');
    if (savedAlertDistrict) setAlertDistrict(savedAlertDistrict);

    const savedAlertsEnabled = localStorage.getItem('nb360_alerts_enabled') === 'true';
    if (savedAlertsEnabled) setAlertsEnabled(true);

    // ஆப் இன்ஸ்டால் செய்துவிட்டு இன்னும் VIP பதிவு செய்யாதவர்களுக்கு ரிமைண்டர் காட்டுதல்
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const isInstalledFlag = localStorage.getItem('nb360_installed') === 'true';
    const isVipRegistered = localStorage.getItem('nb360_vip_registered') === 'true';

    if ((isStandalone || isInstalledFlag) && !isVipRegistered) {
      setShowVipReminder(true);
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = async () => {
      setDeferredPrompt(null);
      const newCount = installCount + 1;
      setInstallCount(newCount);
      localStorage.setItem('nb360_install_count', String(newCount));
      localStorage.setItem('nb360_installed', 'true');

      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(startDate.getDate() + 30);
      localStorage.setItem('nb360_trial_end', endDate.toISOString());

      setShowWelcomeLead(true);
      if (localStorage.getItem('nb360_vip_registered') !== 'true') {
        setShowVipReminder(true);
      }

      try {
        await fetch('/api/track-install', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'app_installed',
            district: alertDistrict,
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
  }, [installCount, alertDistrict]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      alert('உங்கள் பிரவுசர் மெனுவில் (⋮) "Add to Home Screen" அல்லது "Install App" என்பதை அழுத்தி 2 நொடியில் இலவசமாக இன்ஸ்டால் செய்யவும்.');
    }
  };

  // மாவட்ட அறிவிப்புகளை இயக்குதல்
  const handleEnableDistrictAlerts = async () => {
    setAlertStatusMsg('');
    localStorage.setItem('nb360_alert_district', alertDistrict);

    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const permission =
          Notification.permission === 'granted'
            ? 'granted'
            : await Notification.requestPermission();

        if (permission === 'granted') {
          setAlertsEnabled(true);
          localStorage.setItem('nb360_alerts_enabled', 'true');
          new Notification(`நம்ம பூமி 360° — ${alertDistrict} மாவட்டம்`, {
            body: `${alertDistrict} மாவட்டத்தின் புதிய நிலம், மண்டி & சிறப்பு அறிவிப்புகள் இப்போது இயக்கப்பட்டுள்ளன!`,
          });
          setAlertStatusMsg(`✅ ${alertDistrict} மாவட்ட அறிவிப்புகள் வெற்றிகரமாக இயக்கப்பட்டுள்ளன!`);
        } else {
          setAlertsEnabled(true);
          localStorage.setItem('nb360_alerts_enabled', 'true');
          setAlertStatusMsg(`✅ ${alertDistrict} மாவட்டம் சேமிக்கப்பட்டது (பிரவுசர் நோட்டிபிகேஷன் அனுமதி மறுக்கப்பட்டாலும் தளத்தில் அறிவிப்புகள் காட்டப்படும்).`);
        }
      } catch {
        setAlertsEnabled(true);
        localStorage.setItem('nb360_alerts_enabled', 'true');
        setAlertStatusMsg(`✅ ${alertDistrict} மாவட்ட அறிவிப்பு விருப்பம் சேமிக்கப்பட்டது!`);
      }
    } else {
      setAlertsEnabled(true);
      localStorage.setItem('nb360_alerts_enabled', 'true');
      setAlertStatusMsg(`✅ ${alertDistrict} மாவட்ட அறிவிப்பு விருப்பம் சேமிக்கப்பட்டது!`);
    }

    try {
      await fetch('/api/track-install', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'district_alert_subscribed',
          district: alertDistrict,
          timestamp: new Date().toISOString()
        })
      });
    } catch (err) {}
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadData.consent) return;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 30);

    if (leadData.district) {
      localStorage.setItem('nb360_alert_district', leadData.district);
      setAlertDistrict(leadData.district);
    }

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

    localStorage.setItem('nb360_vip_registered', 'true');
    setShowVipReminder(false);
    setSubmitted(true);
    setTimeout(() => {
      setShowWelcomeLead(false);
      setSubmitted(false);
    }, 2200);
  };

  return (
    <>
      {/* ஆப் இன்ஸ்டால் செய்து நம்பர் கொடுக்காதவர்களுக்கு இடது கீழ் மூலையில் தோன்றும் ஸ்மார்ட் ரிமைண்டர் */}
      {showVipReminder && !showWelcomeLead && (
        <div className="fixed bottom-4 left-4 z-40">
          <button
            onClick={() => setShowWelcomeLead(true)}
            className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-extrabold text-xs px-3.5 py-2.5 rounded-full shadow-2xl border border-amber-200 flex items-center gap-1.5 animate-bounce cursor-pointer"
          >
            <Gift className="w-4 h-4 text-emerald-950 shrink-0" />
            <span>30-நாள் VIP சலுகை பெறுக</span>
          </button>
        </div>
      )}

      {/* ஆப் இன்ஸ்டால் செய்தவுடன் தோன்றும் DPDP சட்டப்பூர்வ VIP வரவேற்புப் படிவம் */}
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

                <select
                  required
                  value={leadData.district}
                  onChange={(e) => setLeadData({ ...leadData, district: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  {TN_DISTRICTS.map((dist) => (
                    <option key={dist} value={dist}>{dist} மாவட்டம்</option>
                  ))}
                </select>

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

      {/* கீழே உள்ள நிரந்தர PWA இன்ஸ்டால், மாவட்ட அறிவிப்பு & 30-நாள் இலவச சலுகை கார்டு */}
      <div className="w-full max-w-5xl mx-auto my-6 px-3 space-y-3">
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
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 transition cursor-pointer"
            >
              <Download className="w-4 h-4" /> இலவசமாக இன்ஸ்டால் செய்க
            </button>
          </div>
        </div>

        {/* மாவட்ட வாரியான புதிய அறிவிப்புகள் (District Alerts) */}
        <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-amber-400" />
              உங்கள் மாவட்ட புதிய நிலம், மண்டி & விளம்பர அறிவிப்புகள்
            </p>
            <p className="text-[11px] text-slate-400">
              {alertsEnabled
                ? `இயக்கத்தில் உள்ளது: ${alertDistrict} மாவட்டம்`
                : 'உங்கள் மாவட்டத்தைத் தேர்ந்தெடுத்து உடனடி அறிவிப்புகளைப் பெறுங்கள்.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={alertDistrict}
              onChange={(e) => setAlertDistrict(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-emerald-400"
            >
              {TN_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>{dist}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleEnableDistrictAlerts}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition cursor-pointer"
            >
              {alertsEnabled ? '✓ அறிவிப்பு புதுப்பி' : '🔔 அறிவிப்பை இயக்கு'}
            </button>
          </div>
        </div>

        {alertStatusMsg && (
          <div className="bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold px-4 py-2.5 rounded-xl">
            {alertStatusMsg}
          </div>
        )}
      </div>
    </>
  );
}