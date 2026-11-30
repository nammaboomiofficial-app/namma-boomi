import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { supabase } from '../lib/supabase';

const MODULE_OPTIONS = [
  { key: 'realestate', label: '🏡 நிலம் & சொத்துப் பரிவர்த்தனை (Real Estate)' },
  { key: 'building', label: '🏗️ கட்டுமானம் & பொருட்கள் (Construction)' },
  { key: 'agriculture', label: '🌾 விவசாயம் & கால்நடை (Agriculture)' },
  { key: 'wholesale', label: '🏬 மொத்த விற்பனை & கடைகள் (Wholesale / B2B)' },
  { key: 'jobs', label: '👔 உள்ளூர் வேலைவாய்ப்பு (Jobs)' },
  { key: 'education', label: '📚 படிப்பு & திறன் மேம்பாடு (Education)' },
  { key: 'finance', label: '💼 தொழில், கடன் & நிதி (Business & Finance)' },
  { key: 'tourism', label: '🏖️ சுற்றுலா & பயணச் சேவை (Tourism)' },
  { key: 'spiritual', label: '🛕 ஆன்மிகம் & கோவில் சேவைகள் (Spiritual)' },
  { key: 'heritage', label: '🏛️ தமிழர் மரபு & பண்பாடு (Heritage)' },
];

export default function PartnerPortal() {
  const [partner, setPartner] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('post');
  const [moduleKey, setModuleKey] = useState('realestate');
  const [businessName, setBusinessName] = useState('');
  const [adTitle, setAdTitle] = useState('');
  const [adDescription, setAdDescription] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [priceOrSalary, setPriceOrSalary] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');

  const [myAds, setMyAds] = useState([]);
  const [loadingAds, setLoadingAds] = useState(false);

  // பக்கம் திறக்கும்போதே சேமிக்கப்பட்ட அமர்வை (Session) Supabase-ல் நேரடியாகச் சரிபார்த்தல்
  useEffect(() => {
    const verifySavedSession = async () => {
      const saved = localStorage.getItem('nb360_partner_session');
      if (!saved) {
        setCheckingSession(false);
        return;
      }

      try {
        const parsed = JSON.parse(saved);
        if (!parsed?.id || !parsed?.partner_code) {
          localStorage.removeItem('nb360_partner_session');
          setCheckingSession(false);
          return;
        }

        const { data, error } = await supabase
          .from('taluk_partners')
          .select('id, partner_code, partner_name, phone, district, taluk, taluk_en, username, plan_type, status')
          .eq('id', parsed.id)
          .eq('partner_code', parsed.partner_code)
          .eq('status', 'active')
          .single();

        if (error || !data) {
          localStorage.removeItem('nb360_partner_session');
          setPartner(null);
        } else {
          setPartner(data);
          localStorage.setItem('nb360_partner_session', JSON.stringify(data));
          fetchMyAds(data);
        }
      } catch (e) {
        localStorage.removeItem('nb360_partner_session');
        setPartner(null);
      } finally {
        setCheckingSession(false);
      }
    };

    verifySavedSession();
  }, []);

  const fetchMyAds = async (partnerObj) => {
    setLoadingAds(true);
    try {
      const { data, error } = await supabase
        .from('module_advertisements')
        .select('*')
        .eq('district', partnerObj.district)
        .eq('taluk', partnerObj.taluk)
        .order('created_at', { ascending: false });

      if (!error && data) {
        setMyAds(data);
      }
    } catch (err) {
      console.error('விளம்பரங்கள் பெறுவதில் பிழை:', err);
    } finally {
      setLoadingAds(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    const cleanUsername = username.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanUsername || !cleanPassword) {
      setLoginError('பயனர்பெயர் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.');
      return;
    }

    setLoggingIn(true);
    try {
      const { data, error } = await supabase
        .from('taluk_partners')
        .select('id, partner_code, partner_name, phone, district, taluk, taluk_en, username, plan_type, status')
        .eq('username', cleanUsername)
        .eq('password', cleanPassword)
        .eq('status', 'active')
        .single();

      if (error || !data) {
        setLoginError('தவறான பயனர்பெயர் அல்லது கடவுச்சொல் (அல்லது கணக்கு செயலிழக்கப்பட்டுள்ளது).');
      } else {
        setPartner(data);
        // பாஸ்வேர்டு இல்லாமல் பாதுகாப்பான விவரங்களை மட்டும் சேமித்தல்
        localStorage.setItem('nb360_partner_session', JSON.stringify(data));
        fetchMyAds(data);
      }
    } catch (err) {
      setLoginError('இணைப்புப் பிழை. மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('nb360_partner_session');
    setPartner(null);
    setUsername('');
    setPassword('');
    setMyAds([]);
  };

  const handleAdSubmit = async (e) => {
    e.preventDefault();
    if (!partner) return;
    setSubmitting(true);
    setSubmitMsg('');

    try {
      const payload = {
        module_key: moduleKey,
        district: partner.district,
        taluk: partner.taluk,
        business_name: businessName.trim(),
        ad_title: adTitle.trim(),
        ad_description: adDescription.trim(),
        contact_person: contactPerson.trim() || partner.partner_name,
        phone_number: phoneNumber.trim(),
        whatsapp_number: whatsappNumber.trim() || phoneNumber.trim(),
        ad_tier: 'basic',
        status: 'pending',
        extra_details: {
          submitted_by_partner: partner.partner_code,
          partner_name: partner.partner_name,
          priceOrSalary: priceOrSalary.trim() || null,
        },
      };

      const { error } = await supabase.from('module_advertisements').insert([payload]);

      if (error) {
        setSubmitMsg('❌ பிழை: ' + error.message);
      } else {
        setSubmitMsg('✅ விளம்பரம் வெற்றிகரமாகச் சமர்ப்பிக்கப்பட்டது! அட்மின் ஒப்புதலுக்குப் பிறகு உடனே லைவ் ஆகும்.');
        setBusinessName('');
        setAdTitle('');
        setAdDescription('');
        setContactPerson('');
        setPhoneNumber('');
        setWhatsappNumber('');
        setPriceOrSalary('');
        fetchMyAds(partner);
      }
    } catch (err) {
      setSubmitMsg('❌ சர்வர் பிழை: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-300 flex items-center justify-center p-4">
        <p className="text-sm animate-pulse">பார்ட்னர் கணக்கு சரிபார்க்கப்படுகிறது...</p>
      </div>
    );
  }

  if (!partner) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <Head>
          <title>தாலுகா பார்ட்னர் போர்டல் | நம்ம பூமி 360°</title>
        </Head>

        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl">
          <div className="text-center mb-6">
            <span className="inline-block bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full mb-2">
              நம்ம பூமி 360° — OFFICIAL PARTNER PORTAL
            </span>
            <h1 className="text-xl font-bold text-white">தாலுகா பார்ட்னர் உள்நுழைவு</h1>
            <p className="text-xs text-slate-400 mt-1">
              உங்கள் தாலுகா விளம்பரங்களைப் பதிவிட Username & Password உள்ளிடவும்
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                பயனர்பெயர் (Username)
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="எ.கா: partner_tkk"
                className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                கடவுச்சொல் (Password)
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 pr-16 text-sm text-white outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-slate-400 hover:text-emerald-400"
                >
                  {showPassword ? 'மறை' : 'காண்பி'}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="bg-red-950/50 border border-red-500/40 text-red-300 text-xs p-3 rounded-xl">
                ⚠️ {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold py-2.5 rounded-xl text-sm transition shadow-lg"
            >
              {loggingIn ? 'சரிபார்க்கப்படுகிறது...' : '🔐 போர்டலில் உள்நுழைக'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-800 text-center">
            <p className="text-xs text-slate-400">
              புதிய தாலுகா பார்ட்னராக இணைய விரும்புகிறீர்களா?
            </p>
            <a
              href="/partner-apply"
              className="inline-block mt-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
            >
              → தாலுகா பார்ட்னர் விண்ணப்பம் (₹2,999 சிறப்பு சலுகை)
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <Head>
        <title>{partner.taluk} பார்ட்னர் போர்டல் | நம்ம பூமி 360°</title>
      </Head>

      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/30 rounded-2xl p-4 md:p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded">
                ✓ VERIFIED TALUK PARTNER
              </span>
              <span className="text-xs font-mono text-amber-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
                ID: {partner.partner_code}
              </span>
            </div>
            <h1 className="text-lg md:text-xl font-bold text-white mt-1.5">
              வணக்கம், {partner.partner_name}
            </h1>
            <p className="text-xs text-emerald-300 font-semibold mt-0.5">
              📍 ஒதுக்கப்பட்ட பகுதி: {partner.district} மாவட்டம் — {partner.taluk} தாலுகா (Locked)
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="self-start sm:self-center bg-slate-800 hover:bg-red-950/60 border border-slate-700 hover:border-red-500/40 text-slate-300 hover:text-red-300 text-xs px-3 py-2 rounded-xl transition"
          >
            🚪 வெளியேறு (Logout)
          </button>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('post')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeTab === 'post'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            ➕ புதிய விளம்பரம் பதிவிடு
          </button>
          <button
            onClick={() => setActiveTab('my-ads')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeTab === 'my-ads'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            📋 என் தாலுகா விளம்பரங்கள் ({myAds.length})
          </button>
          <button
            onClick={() => setActiveTab('id-card')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeTab === 'id-card'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'bg-slate-900 text-amber-300 border border-amber-500/30 hover:bg-slate-800'
            }`}
          >
            🪪 பார்ட்னர் ID Card & சான்றிதழ்
          </button>
        </div>

        {activeTab === 'post' && (
          <form onSubmit={handleAdSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between text-xs">
              <span className="text-slate-400">விளம்பரம் வெளியாகும் பகுதி:</span>
              <span className="font-bold text-emerald-400">
                🔒 {partner.district} → {partner.taluk} தாலுகா மட்டுமே
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  வணிகப் பிரிவு (Category) *
                </label>
                <select
                  value={moduleKey}
                  onChange={(e) => setModuleKey(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
                >
                  {MODULE_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  நிறுவனம் / கடை / உரிமையாளர் பெயர் *
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="எ.கா: ஸ்ரீ முருகன் ரியல் எஸ்டேட் / ஹார்டுவேர்ஸ்"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                விளம்பரத் தலைப்பு (Ad Title) *
              </label>
              <input
                type="text"
                required
                value={adTitle}
                onChange={(e) => setAdTitle(e.target.value)}
                placeholder="எ.கா: DTCP அங்கீகாரம் பெற்ற வீட்டு மனைகள் விற்பனைக்கு"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                முழு விவரம் (Description) *
              </label>
              <textarea
                rows={3}
                required
                value={adDescription}
                onChange={(e) => setAdDescription(e.target.value)}
                placeholder="இடம், அளவு, சிறப்பு அம்சங்கள், முகவரி போன்ற முழு விவரங்களை எழுதவும்..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  தொடர்பு நபர் பெயர் (விருப்பம்)
                </label>
                <input
                  type="text"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder={`இயல்புநிலை: ${partner.partner_name}`}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  விலை / சம்பளம் (விருப்பம்)
                </label>
                <input
                  type="text"
                  value={priceOrSalary}
                  onChange={(e) => setPriceOrSalary(e.target.value)}
                  placeholder="எ.கா: ₹1,200 / ச.அடி"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  தொடர்பு எண் (Phone) *
                </label>
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="10 இலக்க மொபைல் எண்"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  WhatsApp எண்
                </label>
                <input
                  type="tel"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="WhatsApp எண்"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {submitMsg && (
              <div className="p-3 rounded-xl text-xs font-semibold bg-slate-950 border border-emerald-500/40 text-emerald-300">
                {submitMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold py-3 rounded-xl text-sm transition shadow-lg"
            >
              {submitting ? 'சமர்ப்பிக்கப்படுகிறது...' : '🚀 விளம்பரத்தை அட்மின் ஒப்புதலுக்கு அனுப்புக'}
            </button>
          </form>
        )}

        {activeTab === 'my-ads' && (
          <div className="space-y-3">
            {loadingAds ? (
              <p className="text-xs text-slate-400 text-center py-8">ஏற்றப்படுகிறது...</p>
            ) : myAds.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-xs text-slate-400">
                உங்கள் தாலுகாவில் இன்னும் விளம்பரங்கள் பதிவிடப்படவில்லை.
              </div>
            ) : (
              myAds.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          item.status === 'approved'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : item.status === 'rejected'
                            ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {item.status === 'approved'
                          ? '✅ லைவ் (Approved)'
                          : item.status === 'rejected'
                          ? '❌ நிராகரிக்கப்பட்டது'
                          : '⏳ அட்மின் ஆய்வில் (Pending)'}
                      </span>
                      <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                        {item.module_key}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white">{item.ad_title}</h3>
                    <p className="text-xs text-slate-400">{item.business_name} • 📞 {item.phone_number}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'id-card' && (
          <div className="max-w-md mx-auto bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/30 border-2 border-amber-400/60 rounded-2xl p-6 text-center shadow-2xl">
            <p className="text-[11px] font-extrabold tracking-widest text-amber-400 uppercase">
              நம்ம பூமி 360° — TAMIL NADU DIGITAL NETWORK
            </p>
            <h2 className="text-lg font-black text-white mt-1">
              OFFICIAL TALUK PARTNER
            </h2>
            <div className="my-4 py-4 px-3 bg-slate-900/90 border border-slate-700 rounded-xl space-y-1.5">
              <p className="text-base font-bold text-emerald-400">{partner.partner_name}</p>
              <p className="text-xs font-semibold text-white">
                📍 {partner.taluk} தாலுகா, {partner.district} மாவட்டம்
              </p>
              <p className="text-[11px] font-mono text-amber-300 pt-1">
                Partner ID: {partner.partner_code}
              </p>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              இவர் <strong>{partner.taluk}</strong> தாலுகாவின் அங்கீகரிக்கப்பட்ட நம்ம பூமி 360° வர்த்தக மற்றும் சொத்துப் பரிவர்த்தனை பார்ட்னர் ஆவார்.
            </p>
            <p className="text-[10px] text-slate-500 mt-3">
              இந்த கார்டை Screenshot எடுத்து உங்கள் WhatsApp Status-ல் பகிரவும்!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}