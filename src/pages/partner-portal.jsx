import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { supabase } from '../lib/supabase';

const LEGAL_TERMS_VERSION = 'v1.0-2026';
const SITE_URL = 'https://www.nammaboomi360.com';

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

  // முதல் முறை உள்நுழைவு சட்ட ஒப்பந்த மாநிலங்கள்
  const [agreeChecked, setAgreeChecked] = useState(false);
  const [acceptingTerms, setAcceptingTerms] = useState(false);
  const [termsError, setTermsError] = useState('');

  const [activeTab, setActiveTab] = useState('earnings');
  const [adFilter, setAdFilter] = useState('all');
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
  const [copiedCode, setCopiedCode] = useState(false);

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
          .select('id, partner_code, partner_name, phone, district, taluk, taluk_en, username, plan_type, status, terms_accepted, terms_accepted_at, terms_version')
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
          if (data.terms_accepted) {
            fetchMyAds(data);
          }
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
        .order('created_at', { ascending: false });

      if (!error && data) {
        const filtered = data.filter(
          (ad) =>
            ad?.extra_details?.submitted_by_partner === partnerObj.partner_code ||
            (ad.district === partnerObj.district && ad.taluk === partnerObj.taluk)
        );
        setMyAds(filtered);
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
        .select('id, partner_code, partner_name, phone, district, taluk, taluk_en, username, plan_type, status, terms_accepted, terms_accepted_at, terms_version')
        .eq('username', cleanUsername)
        .eq('password', cleanPassword)
        .eq('status', 'active')
        .single();

      if (error || !data) {
        setLoginError('தவறான பயனர்பெயர் அல்லது கடவுச்சொல் (அல்லது கணக்கு செயலிழக்கப்பட்டுள்ளது).');
      } else {
        setPartner(data);
        localStorage.setItem('nb360_partner_session', JSON.stringify(data));
        if (data.terms_accepted) {
          fetchMyAds(data);
        }
      }
    } catch (err) {
      setLoginError('இணைப்புப் பிழை. மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setLoggingIn(false);
    }
  };

  // முதல் முறை உள்நுழையும்போது சட்ட ஒப்பந்தத்தை டிஜிட்டல் முறையில் ஏற்றுக்கொள்ளுதல்
  const handleAcceptTerms = async (e) => {
    e.preventDefault();
    if (!agreeChecked || !partner) return;

    setAcceptingTerms(true);
    setTermsError('');
    const acceptedTimestamp = new Date().toISOString();

    try {
      const { error } = await supabase
        .from('taluk_partners')
        .update({
          terms_accepted: true,
          terms_accepted_at: acceptedTimestamp,
          terms_version: LEGAL_TERMS_VERSION,
        })
        .eq('id', partner.id);

      if (error) {
        setTermsError('❌ ஒப்புதலைப் பதிவு செய்வதில் பிழை: ' + error.message);
      } else {
        const updatedPartner = {
          ...partner,
          terms_accepted: true,
          terms_accepted_at: acceptedTimestamp,
          terms_version: LEGAL_TERMS_VERSION,
        };
        setPartner(updatedPartner);
        localStorage.setItem('nb360_partner_session', JSON.stringify(updatedPartner));
        fetchMyAds(updatedPartner);
      }
    } catch (err) {
      setTermsError('❌ சர்வர் பிழை: ' + err.message);
    } finally {
      setAcceptingTerms(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('nb360_partner_session');
    setPartner(null);
    setUsername('');
    setPassword('');
    setAgreeChecked(false);
    setMyAds([]);
  };

  const handleCopyPartnerCode = () => {
    if (!partner?.partner_code) return;
    navigator.clipboard?.writeText(partner.partner_code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const referralUrl = partner ? `${SITE_URL}/?partner=${encodeURIComponent(partner.partner_code)}` : SITE_URL;

  const handleShareReferralWhatsApp = () => {
    if (!partner) return;
    const msg =
      `🚀 *நம்ம பூமி 360 — உள்ளூர் வணிக விளம்பர வாய்ப்பு!*\n\n` +
      `வணக்கம்! நான் *${partner.taluk} தாலுகா* அதிகாரப்பூர்வ பார்ட்னர் *${partner.partner_name}*.\n\n` +
      `உங்கள் கடை, நில விற்பனை அல்லது சேவையைத் தமிழில் பேசியே எங்கள் தளத்தில் விளம்பரப்படுத்தலாம்.\n\n` +
      `🌐 இணைப்பு: ${referralUrl}\n` +
      `🆔 பார்ட்னர் ID: *${partner.partner_code}*\n` +
      `(விளம்பரம் பதிவிடும்போது இந்த Partner ID-ஐ உள்ளிடவும்)`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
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
          commission_month1: '75%',
          commission_recurring: '50%',
        },
      };

      const { error } = await supabase.from('module_advertisements').insert([payload]);

      if (error) {
        setSubmitMsg('❌ பிழை: ' + error.message);
      } else {
        setSubmitMsg('✅ விளம்பரம் வெற்றிகரமாகச் சமர்ப்பிக்கப்பட்டது! அட்மின் ஒப்புதலுக்குப் பிறகு லைவ் ஆகும்.');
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
          <title>தாலுகா பார்ட்னர் போர்டல் | நம்ம பூமி 360</title>
        </Head>

        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl">
          <div className="text-center mb-6">
            <span className="inline-block bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full mb-2">
              நம்ம பூமி 360 — OFFICIAL PARTNER PORTAL
            </span>
            <h1 className="text-xl font-bold text-white">தாலுகா பார்ட்னர் உள்நுழைவு</h1>
            <p className="text-xs text-slate-400 mt-1">
              தாலுகா விளம்பரங்கள் & 75% / 50% கமிஷன் கணக்கைப் பார்க்க உள்நுழையவும்
            </p>
          </div>

          <form onSubmit={handleLogin} autoComplete="off" className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                பயனர்பெயர் (Username)
              </label>
              <input
                type="text"
                name="nb_partner_user"
                autoComplete="off"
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
                  name="nb_partner_pass"
                  autoComplete="new-password"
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

          <div className="mt-6 pt-4 border-t border-slate-800 text-center space-y-2">
            <p className="text-xs text-slate-400">
              புதிய தாலுகா பார்ட்னராக இணைய விரும்புகிறீர்களா?
            </p>
            <Link
              href="/partner-apply"
              className="inline-block text-xs font-bold text-amber-400 hover:text-amber-300"
            >
              → தாலுகா பார்ட்னர் விண்ணப்பம் (₹2,999 Founding உரிமம்)
            </Link>
            <div>
              <Link href="/" className="text-[11px] text-slate-500 hover:text-slate-300">
                ← முகப்புப் பக்கத்திற்குச் செல்ல
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // முதல் முறை உள்நுழையும் பார்ட்னருக்கான கட்டாய சட்ட ஒப்பந்தத் திரை
  if (!partner.terms_accepted) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <Head>
          <title>தாலுகா பார்ட்னர் சட்ட ஒப்பந்தம் | நம்ம பூமி 360</title>
        </Head>

        <div className="w-full max-w-2xl bg-slate-900 border border-amber-500/40 rounded-2xl p-5 md:p-8 shadow-2xl space-y-5">
          <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <span className="inline-block bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-1.5">
                DIGITAL LEGAL AGREEMENT ({LEGAL_TERMS_VERSION})
              </span>
              <h1 className="text-lg md:text-xl font-bold text-white">
                தாலுகா பார்ட்னர் சட்டப்பூர்வ ஒப்பந்தம் & விதிமுறைகள்
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                பார்ட்னர்: <strong className="text-emerald-400">{partner.partner_name}</strong> ({partner.partner_code}) • {partner.district} — {partner.taluk}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="text-xs bg-slate-800 hover:bg-red-950/60 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-lg"
            >
              வெளியேறு
            </button>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 h-72 overflow-y-auto space-y-3 text-xs text-slate-300 leading-relaxed">
            <p>
              <strong className="text-amber-300">1. ஒப்பந்தத்தின் தன்மை (Indian Contract Act, 1872):</strong> தாலுகா பார்ட்னர் என்பவர் நம்ம பூமி 360 நிறுவனத்தின் சுயாதீன வணிகப் பிரதிநிதி (Independent Business Associate) மட்டுமே ஆவார். இது வேலைவாய்ப்பு அல்லது கூட்டுப் பங்குதாரர் ஒப்பந்தம் அல்ல.
            </p>
            <p>
              <strong className="text-amber-300">2. ஒதுக்கப்பட்ட தாலுகா வரம்பு:</strong> ஒதுக்கப்பட்ட <strong>{partner.district} மாவட்டம் — {partner.taluk} தாலுகா</strong> எல்லையிற்குள் மட்டுமே விளம்பரங்களைச் சேகரிக்கவும் பதிவிடவும் அனுமதி உண்டு.
            </p>
            <p>
              <strong className="text-amber-300">3. விளம்பர உள்ளடக்கம் & சட்டப் பொறுப்பு (IT Act 2000 Sec 79):</strong> பார்ட்னர் பதிவிடும் அனைத்து நிலம், சொத்து, வணிகம் மற்றும் வேலைவாய்ப்பு விளம்பரங்களின் உண்மைத்தன்மைக்குப் பார்ட்னரே பொறுப்பாவார்.
            </p>
            <p>
              <strong className="text-amber-300">4. இழப்பீட்டுப் பாதுகாப்பு:</strong> தவறான விளம்பரம் அல்லது சட்ட விதிமீறல் காரணமாக நிறுவனத்திற்கு ஏற்படும் சட்டச் செலவுகளையும் இழப்பீடுகளையும் பார்ட்னரே ஏற்க வேண்டும்.
            </p>
            <p>
              <strong className="text-amber-300">5. பதிவுக் கட்டணம் & கமிஷன் விதிகள்:</strong> Founding தாலுகா பார்ட்னர் உரிமக் கட்டணம் திரும்பப் பெற முடியாதது. முதல் மாதம் 75% மற்றும் இரண்டாம் மாதம் முதல் 50% கமிஷன் விதிகள் அதிகாரப்பூர்வ விதிமுறைகளுக்கு உட்பட்டவை.
            </p>
            <p>
              <strong className="text-amber-300">6. தரவுப் பாதுகாப்பு (DPDP Act):</strong> வாடிக்கையாளர்களின் பெயர், மொபைல் எண் மற்றும் விவரங்களைத் தவறாகப் பயன்படுத்தவோ மூன்றாம் நபர்களுக்கு விற்கவோ கூடாது.
            </p>
            <p>
              <strong className="text-amber-300">7. அறிவுசார் சொத்துரிமை:</strong> நம்ம பூமி 360 பெயர், லோகோ, மென்பொருள் மற்றும் ID Card ஆகியவை நிறுவனத்தின் சொத்துக்களாகும்.
            </p>
            <p>
              <strong className="text-amber-300">8. ஒப்பந்த ரத்து:</strong> விதிமுறைகளை மீறினாலோ அல்லது மோசடிப் புகார்கள் வந்தாலோ முன்னறிவிப்பின்றி பார்ட்னர் கணக்கை ரத்து செய்யும் உரிமை நிர்வாகத்திற்கு உண்டு.
            </p>
            <p>
              <strong className="text-amber-300">9. சட்ட வரம்பு:</strong> இந்த ஒப்பந்தம் இந்தியச் சட்டங்களுக்கு உட்பட்டது மற்றும் தமிழ்நாடு நீதிமன்றங்களின் அதிகார வரம்பிற்கு உட்பட்டதாகும்.
            </p>
          </div>

          <form onSubmit={handleAcceptTerms} className="space-y-4">
            <label className="flex items-start gap-3 bg-slate-950/80 border border-emerald-500/30 rounded-xl p-3.5 cursor-pointer select-none">
              <input
                type="checkbox"
                required
                checked={agreeChecked}
                onChange={(e) => setAgreeChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-emerald-500 rounded cursor-pointer shrink-0"
              />
              <span className="text-xs text-slate-200 leading-relaxed">
                நான் <strong className="text-white">{partner.partner_name}</strong> ({partner.partner_code}), மேற்கண்ட சட்ட விதிமுறைகளைப் படித்துப் புரிந்துகொண்டு டிஜிட்டல் முறையில் ஏற்றுக்கொள்கிறேன்.
              </span>
            </label>

            {termsError && (
              <div className="bg-red-950/50 border border-red-500/40 text-red-300 text-xs p-3 rounded-xl">
                {termsError}
              </div>
            )}

            <button
              type="submit"
              disabled={!agreeChecked || acceptingTerms}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold py-3 rounded-xl text-sm transition shadow-lg"
            >
              {acceptingTerms ? 'டிஜிட்டல் ஒப்புதல் பதிவாகிறது...' : '✍️ விதிமுறைகளை ஏற்றுப் போர்டலுக்குள் நுழைக'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // கமிஷன் & விளம்பரக் கணக்கீடுகள்
  const approvedAds = myAds.filter((a) => a.status === 'approved');
  const pendingAds = myAds.filter((a) => a.status === 'pending');
  const paidFeaturedCount = approvedAds.filter((a) => a.ad_tier === 'featured').length;
  const estimatedMonth1Commission = Math.round(paidFeaturedCount * 99 * 0.75);
  const estimatedRecurringCommission = Math.round(paidFeaturedCount * 99 * 0.50);

  const visibleAds = myAds.filter((item) => {
    if (adFilter === 'approved') return item.status === 'approved';
    if (adFilter === 'pending') return item.status === 'pending';
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <Head>
        <title>{partner.taluk} பார்ட்னர் டேஷ்போர்டு | நம்ம பூமி 360</title>
      </Head>

      <div className="max-w-5xl mx-auto">
        {/* Top Partner Header */}
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/30 rounded-2xl p-4 md:p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded">
                VERIFIED TALUK PARTNER
              </span>
              <button
                type="button"
                onClick={handleCopyPartnerCode}
                title="Partner ID-ஐ நகலெடுக்க அழுத்தவும்"
                className="text-xs font-mono text-amber-300 bg-slate-900 hover:bg-slate-800 px-2.5 py-0.5 rounded border border-amber-500/40 cursor-pointer"
              >
                ID: {partner.partner_code} {copiedCode ? '✅ நகலெடுக்கப்பட்டது' : '📋'}
              </button>
              <span className="text-[10px] text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                {partner.terms_version || LEGAL_TERMS_VERSION}
              </span>
            </div>
            <h1 className="text-lg md:text-xl font-bold text-white mt-1.5">
              {partner.partner_name}
            </h1>
            <p className="text-xs text-emerald-300 font-semibold mt-0.5">
              📍 {partner.district} மாவட்டம் — {partner.taluk} தாலுகா
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs px-3.5 py-2 rounded-xl transition"
            >
              Voice Ad Studio
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="bg-slate-800 hover:bg-red-950/60 border border-slate-700 hover:border-red-500/40 text-slate-300 hover:text-red-300 text-xs px-3 py-2 rounded-xl transition"
            >
              வெளியேறு
            </button>
          </div>
        </div>

        {/* 4 Summary Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <p className="text-[11px] text-slate-400">மொத்த விளம்பரங்கள்</p>
            <p className="text-2xl font-black text-white mt-1">{myAds.length}</p>
            <p className="text-[10px] text-emerald-400 mt-1">லைவ்: {approvedAds.length} • ஆய்வு: {pendingAds.length}</p>
          </div>

          <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-4">
            <p className="text-[11px] text-emerald-300 font-semibold">1-ஆம் மாதம் கமிஷன் (75%)</p>
            <p className="text-2xl font-black text-emerald-400 mt-1">₹{estimatedMonth1Commission}</p>
            <p className="text-[10px] text-slate-400 mt-1">Featured விளம்பரங்கள்: {paidFeaturedCount}</p>
          </div>

          <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-4">
            <p className="text-[11px] text-amber-300 font-semibold">2-ஆம் மாதம் முதல் (50%)</p>
            <p className="text-2xl font-black text-amber-300 mt-1">₹{estimatedRecurringCommission}/மாதம்</p>
            <p className="text-[10px] text-slate-400 mt-1">தொடர் வருமானப் பங்கு</p>
          </div>

          <div className="bg-gradient-to-br from-emerald-950 to-slate-900 border border-emerald-500/40 rounded-2xl p-4 flex flex-col justify-between">
            <p className="text-[11px] text-emerald-200 font-bold">வாடிக்கையாளர் இணைப்பு</p>
            <button
              type="button"
              onClick={handleShareReferralWhatsApp}
              className="mt-2 w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-[11px] py-2 px-2.5 rounded-xl transition cursor-pointer"
            >
              WhatsApp-ல் ID பகிர்
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveTab('earnings')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeTab === 'earnings'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            கமிஷன் & வருமானக் கணக்கு
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('my-ads')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeTab === 'my-ads'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            தாலுகா விளம்பரங்கள் ({myAds.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('post')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeTab === 'post'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            புதிய விளம்பரம் பதிவிடு
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('id-card')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeTab === 'id-card'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'bg-slate-900 text-amber-300 border border-amber-500/30 hover:bg-slate-800'
            }`}
          >
            பார்ட்னர் ID Card & QR
          </button>
        </div>

        {/* Tab 1: Commission & Earnings Breakdown */}
        {activeTab === 'earnings' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-amber-300">
                  தாலுகா பார்ட்னர் கமிஷன் & வருமான அறிக்கை
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Partner ID (<span className="font-mono text-emerald-300">{partner.partner_code}</span>) மூலம் இணையும் கட்டண விளம்பரங்களுக்கான பகிர்வு விகிதம்.
                </p>
              </div>
              <button
                type="button"
                onClick={handleShareReferralWhatsApp}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3.5 py-2 rounded-xl self-start"
              >
                வாடிக்கையாளருக்கு அழைப்பு அனுப்பு
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2.5 px-3">திட்டம்</th>
                    <th className="py-2.5 px-3">கட்டணம்</th>
                    <th className="py-2.5 px-3 text-emerald-400">1-ஆம் மாதம் (75%)</th>
                    <th className="py-2.5 px-3 text-amber-300">2-ஆம் மாதம் முதல் (50%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">Featured மாவட்ட பேனர்</td>
                    <td className="py-3 px-3 text-slate-300">₹99 / மாதம்</td>
                    <td className="py-3 px-3 font-extrabold text-emerald-400">₹74.25</td>
                    <td className="py-3 px-3 font-extrabold text-amber-300">₹49.50 / மாதம்</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">பிரீமியம் பிசினஸ் பேனர்</td>
                    <td className="py-3 px-3 text-slate-300">₹499 / மாதம்</td>
                    <td className="py-3 px-3 font-extrabold text-emerald-400">₹374.25</td>
                    <td className="py-3 px-3 font-extrabold text-amber-300">₹249.50 / மாதம்</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-bold text-white">நம்ம பூமி Pro மெம்பர்ஷிப்</td>
                    <td className="py-3 px-3 text-slate-300">₹999 / வருடம்</td>
                    <td className="py-3 px-3 font-extrabold text-emerald-400">₹749.25</td>
                    <td className="py-3 px-3 font-extrabold text-amber-300">₹499.50 / புதுப்பித்தல்</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-xs text-slate-300 space-y-1.5">
              <p className="font-bold text-emerald-300">செயல்பாட்டு வழிகாட்டி</p>
              <p>1. Voice Ad Studio அல்லது விளம்பரப் படிவத்தில் பார்ட்னர் ID <code className="text-amber-300 font-mono">{partner.partner_code}</code> பதிவு செய்யப்பட வேண்டும்.</p>
              <p>2. நிர்வாக ஒப்புதல் மற்றும் கட்டண உறுதிப்பாட்டிற்குப் பிறகு கமிஷன் கணக்கு புதுப்பிக்கப்படும்.</p>
            </div>
          </div>
        )}

        {/* Tab 2: My Taluk Ads */}
        {activeTab === 'my-ads' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setAdFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  adFilter === 'all' ? 'bg-slate-700 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}
              >
                அனைத்தும் ({myAds.length})
              </button>
              <button
                type="button"
                onClick={() => setAdFilter('approved')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  adFilter === 'approved' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}
              >
                லைவ் ({approvedAds.length})
              </button>
              <button
                type="button"
                onClick={() => setAdFilter('pending')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  adFilter === 'pending' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}
              >
                ஆய்வில் ({pendingAds.length})
              </button>
            </div>

            {loadingAds ? (
              <p className="text-xs text-slate-400 text-center py-8">ஏற்றப்படுகிறது...</p>
            ) : visibleAds.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-xs text-slate-400">
                இந்தப் பிரிவில் விளம்பரங்கள் ஏதும் இல்லை.
              </div>
            ) : (
              visibleAds.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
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
                          ? 'லைவ் (Approved)'
                          : item.status === 'rejected'
                          ? 'நிராகரிக்கப்பட்டது'
                          : 'ஆய்வில் (Pending)'}
                      </span>
                      <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                        {item.ad_tier === 'featured' ? 'Featured (₹99)' : 'Basic'}
                      </span>
                      {item?.extra_details?.ad_id && (
                        <span className="text-[10px] font-mono text-amber-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-700">
                          {item.extra_details.ad_id}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-white">{item.ad_title}</h3>
                    <p className="text-xs text-slate-400">{item.business_name} • {item.phone_number}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Direct Ad Post */}
        {activeTab === 'post' && (
          <form onSubmit={handleAdSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between text-xs">
              <span className="text-slate-400">விளம்பரம் வெளியாகும் பகுதி:</span>
              <span className="font-bold text-emerald-400">
                {partner.district} → {partner.taluk} தாலுகா
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  வணிகப் பிரிவு *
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
                  placeholder="எ.கா: ஸ்ரீ முருகன் ரியல் எஸ்டேட்"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                விளம்பரத் தலைப்பு *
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
                முழு விவரம் *
              </label>
              <textarea
                rows={3}
                required
                value={adDescription}
                onChange={(e) => setAdDescription(e.target.value)}
                placeholder="இடம், அளவு, சிறப்பு அம்சங்கள், முகவரி போன்ற விவரங்களை எழுதவும்..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  தொடர்பு நபர் பெயர்
                </label>
                <input
                  type="text"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder={partner.partner_name}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  விலை / சம்பளம்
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
                  தொடர்பு எண் *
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
              {submitting ? 'சமர்ப்பிக்கப்படுகிறது...' : 'விளம்பரத்தை ஒப்புதலுக்கு அனுப்புக'}
            </button>
          </form>
        )}

        {/* Tab 4: Official ID Card & QR */}
        {activeTab === 'id-card' && (
          <div className="max-w-md mx-auto bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/30 border-2 border-amber-400/60 rounded-2xl p-6 text-center shadow-2xl space-y-4">
            <div>
              <p className="text-[11px] font-extrabold tracking-widest text-amber-400 uppercase">
                நம்ம பூமி 360 — TAMIL NADU DIGITAL NETWORK
              </p>
              <h2 className="text-lg font-black text-white mt-1">
                OFFICIAL TALUK PARTNER
              </h2>
            </div>

            <div className="py-4 px-3 bg-slate-900/90 border border-slate-700 rounded-xl space-y-2">
              <p className="text-base font-bold text-emerald-400">{partner.partner_name}</p>
              <p className="text-xs font-semibold text-white">
                {partner.taluk} தாலுகா, {partner.district} மாவட்டம்
              </p>
              <p className="text-xs font-mono text-amber-300">
                Partner ID: {partner.partner_code}
              </p>
              <div className="pt-2 flex justify-center">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(referralUrl)}`}
                  alt="Partner QR Code"
                  className="rounded-lg border-2 border-white bg-white p-1"
                />
              </div>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed">
              <strong>{partner.taluk}</strong> தாலுகாவின் அங்கீகரிக்கப்பட்ட நம்ம பூமி 360 தாலுகா பார்ட்னர் அடையாள அட்டை.
            </p>

            <button
              type="button"
              onClick={handleShareReferralWhatsApp}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs py-2.5 rounded-xl transition cursor-pointer"
            >
              WhatsApp-ல் ID விவரத்தைப் பகிர்
            </button>
          </div>
        )}
      </div>
    </div>
  );
}