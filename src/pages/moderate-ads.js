import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { supabase } from '../lib/supabase';
import DISTRICT_TALUKS from '../data/tnTaluksData.json';

const DISTRICT_CODES = {
  'சென்னை': 'CHN', 'செங்கல்பட்டு': 'CGL', 'காஞ்சிபுரம்': 'KPM', 'திருவள்ளூர்': 'TLR',
  'கோயம்புத்தூர்': 'CBE', 'மதுரை': 'MDU', 'திருச்சிராப்பள்ளி': 'TRY', 'சேலம்': 'SLM',
  'திருநெல்வேலி': 'TIN', 'திருப்பூர்': 'TPR', 'ஈரோடு': 'ERD', 'வேலூர்': 'VLR',
  'தூத்துக்குடி': 'TUT', 'திண்டுக்கல்': 'DGL', 'தஞ்சாவூர்': 'TNJ', 'ராணிப்பேட்டை': 'RPT',
  'விருதுநகர்': 'VNR', 'கரூர்': 'KRR', 'நீலகிரி': 'NLG', 'கடலூர்': 'CUD',
  'விழுப்புரம்': 'VPM', 'கள்ளக்குறிச்சி': 'KLK', 'திருவண்ணாமலை': 'TVM', 'நாமக்கல்': 'NMK',
  'தர்மபுரி': 'DPI', 'கிருஷ்ணகிரி': 'KGI', 'நாகப்பட்டினம்': 'NGP', 'மயிலாடுதுறை': 'MYD',
  'திருவாரூர்': 'TVR', 'புதுக்கோட்டை': 'PDK', 'சிவகங்கை': 'SVG', 'ராமநாதபுரம்': 'RMD',
  'தேனி': 'THN', 'தென்காசி': 'TSI', 'கன்னியாகுமரி': 'KKI', 'அரியலூர்': 'ARY',
  'பெரம்பலூர்': 'PBL', 'திருப்பத்தூர்': 'TPT',
};

// அனுமதிக்கப்பட்ட அட்மின் மின்னஞ்சல் முகவரிகள்
const ALLOWED_ADMIN_EMAILS = ['nammaboomiofficial@gmail.com'];

export default function ModerateAds() {
  // அட்மின் OTP உள்நுழைவு மாநிலங்கள்
  const [adminUser, setAdminUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminEmail, setAdminEmail] = useState('nammaboomiofficial@gmail.com');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState('');

  const [activeAdminTab, setActiveAdminTab] = useState('ads');

  // விளம்பர ஆய்வு மாநிலங்கள்
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [processingId, setProcessingId] = useState(null);

  // பார்ட்னர் நிர்வாக மாநிலங்கள்
  const [partners, setPartners] = useState([]);
  const [loadingPartners, setLoadingPartners] = useState(false);
  const [pName, setPName] = useState('');
  const [pPhone, setPPhone] = useState('');
  const [pDistrict, setPDistrict] = useState('செங்கல்பட்டு');
  const [pTaluk, setPTaluk] = useState('திருக்கழுக்குன்றம்');
  const [pTalukCode, setPTalukCode] = useState('TKK');
  const [pUsername, setPUsername] = useState('');
  const [pPassword, setPPassword] = useState('nb360@2026');
  const [pPlan, setPPlan] = useState('Founding Taluk Partner (₹2,999)');
  const [creatingPartner, setCreatingPartner] = useState(false);
  const [deletingPartnerId, setDeletingPartnerId] = useState(null);
  const [partnerMsg, setPartnerMsg] = useState('');

  // ஏற்கனவே அட்மின் உள்நுழைந்துள்ளாரா எனச் சரிபார்த்தல்
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const email = session?.user?.email?.toLowerCase();
        if (email && ALLOWED_ADMIN_EMAILS.includes(email)) {
          setAdminUser(session.user);
        }
      } catch (err) {
        console.error('Auth check error:', err);
      } finally {
        setCheckingAuth(false);
      }
    };
    checkSession();
  }, []);

  // அட்மின் உள்நுழைந்தவுடன் தரவுகளைப் பெறுதல்
  useEffect(() => {
    if (adminUser) {
      fetchPendingAds();
      fetchPartners();
    }
  }, [adminUser]);

  // மின்னஞ்சலுக்கு OTP அனுப்புதல்
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setAuthMessage('');
    const cleanEmail = adminEmail.trim().toLowerCase();

    if (!ALLOWED_ADMIN_EMAILS.includes(cleanEmail)) {
      setAuthMessage('❌ இந்த மின்னஞ்சலுக்கு அட்மின் அனுமதி இல்லை!');
      return;
    }

    setAuthLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: cleanEmail,
        options: {
          shouldCreateUser: true,
        },
      });

      if (error) {
        setAuthMessage('❌ OTP அனுப்புவதில் பிழை: ' + error.message);
      } else {
        setOtpSent(true);
        setAuthMessage(`✅ ${cleanEmail} முகவரிக்கு 6-இலக்க OTP அனுப்பப்பட்டுள்ளது!`);
      }
    } catch (err) {
      setAuthMessage('❌ சர்வர் பிழை: ' + err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // OTP குறியீட்டைச் சரிபார்த்தல்
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setAuthMessage('');
    setAuthLoading(true);
    const cleanEmail = adminEmail.trim().toLowerCase();

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: otpCode.trim(),
        type: 'email',
      });

      if (error) {
        setAuthMessage('❌ தவறான அல்லது காலாவதியான OTP: ' + error.message);
      } else if (data?.user) {
        setAdminUser(data.user);
        setOtpCode('');
        setOtpSent(false);
      }
    } catch (err) {
      setAuthMessage('❌ சரிபார்ப்புப் பிழை: ' + err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // அட்மின் வெளியேறுதல் (Logout)
  const handleAdminLogout = async () => {
    await supabase.auth.signOut();
    setAdminUser(null);
    setOtpSent(false);
    setOtpCode('');
    setAuthMessage('');
  };

  const fetchPendingAds = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('module_advertisements')
        .select('*')
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setAds(data);
      }
    } catch (err) {
      console.error('Pending விளம்பரங்கள் பெறுவதில் பிழை:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPartners = async () => {
    setLoadingPartners(true);
    try {
      const { data, error } = await supabase
        .from('taluk_partners')
        .select('*')
        .order('created_at', { ascending: true });

      if (!error && data) {
        setPartners(data);
      }
    } catch (err) {
      console.error('பார்ட்னர் விவரம் பெறுவதில் பிழை:', err);
    } finally {
      setLoadingPartners(false);
    }
  };

  // மாவட்டத்தை மாற்றும்போது முதல் தாலுகா & அதன் ஆங்கிலக் குறியீட்டை எடுத்தல்
  const handleDistrictChange = (newDist) => {
    setPDistrict(newDist);
    const taluks = DISTRICT_TALUKS?.[newDist] || [];
    if (taluks.length > 0) {
      const firstObj = taluks[0];
      const tName = typeof firstObj === 'object' ? firstObj.ta : firstObj;
      const tEn = typeof firstObj === 'object' ? firstObj.en : '';
      setPTaluk(tName);
      if (tEn) {
        setPTalukCode(tEn.replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase());
      }
    }
  };

  // தாலுகாவை மாற்றும்போது தானாகவே 3 எழுத்து ஆங்கிலக் குறியீட்டை மாற்றுதல்
  const handleTalukChange = (selectedTalukName) => {
    setPTaluk(selectedTalukName);
    const taluks = DISTRICT_TALUKS?.[pDistrict] || [];
    const found = taluks.find((item) =>
      typeof item === 'object' ? item.ta === selectedTalukName : item === selectedTalukName
    );
    if (found && typeof found === 'object' && found.en) {
      setPTalukCode(found.en.replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase());
    }
  };

  // அடுத்த தொடர் எண் கொண்ட தனித்துவ Partner ID உருவாக்கம் (NB360-CGL-TKK-001)
  const getNextPartnerCode = () => {
    const dCode = DISTRICT_CODES[pDistrict] || 'TN';
    const tCode = (pTalukCode || 'TLK').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4) || 'TLK';
    const nextNum = String(partners.length + 1).padStart(3, '0');
    return `NB360-${dCode}-${tCode}-${nextNum}`;
  };

  const handleCreatePartner = async (e) => {
    e.preventDefault();
    setCreatingPartner(true);
    setPartnerMsg('');

    const generatedCode = getNextPartnerCode();
    const cleanUsername = pUsername.trim().toLowerCase();

    try {
      const { error } = await supabase.from('taluk_partners').insert([
        {
          partner_code: generatedCode,
          partner_name: pName.trim(),
          phone: pPhone.trim(),
          district: pDistrict,
          taluk: pTaluk,
          taluk_en: pTalukCode.toUpperCase(),
          username: cleanUsername,
          password: pPassword.trim(),
          plan_type: pPlan,
          status: 'active',
        },
      ]);

      if (error) {
        setPartnerMsg('❌ பிழை: ' + error.message);
      } else {
        setPartnerMsg(`✅ புதிய பார்ட்னர் உருவாக்கப்பட்டார்! Partner ID: ${generatedCode}`);
        setPName('');
        setPPhone('');
        setPUsername('');
        fetchPartners();
      }
    } catch (err) {
      setPartnerMsg('❌ சர்வர் பிழை: ' + err.message);
    } finally {
      setCreatingPartner(false);
    }
  };

  // பார்ட்னரை நீக்கும் வசதி (Delete Partner)
  const handleDeletePartner = async (pt) => {
    const confirmDelete = window.confirm(
      `பார்ட்னர் ${pt.partner_name} (${pt.partner_code}) கணக்கை நிரந்தரமாக நீக்க வேண்டுமா?`
    );
    if (!confirmDelete) return;

    setDeletingPartnerId(pt.id);
    setPartnerMsg('');
    try {
      const { error } = await supabase
        .from('taluk_partners')
        .delete()
        .eq('id', pt.id);

      if (error) {
        setPartnerMsg('❌ நீக்குவதில் பிழை: ' + error.message);
      } else {
        setPartnerMsg(`🗑️ பார்ட்னர் ${pt.partner_code} வெற்றிகரமாக நீக்கப்பட்டார்.`);
        fetchPartners();
      }
    } catch (err) {
      setPartnerMsg('❌ சர்வர் பிழை: ' + err.message);
    } finally {
      setDeletingPartnerId(null);
    }
  };

  const handleAction = async (ad, action) => {
    const ad_id = ad.id;

    if (action === 'approve_payment') {
      if (!window.confirm('வங்கிக் கணக்கில் ₹99 கட்டணம் பெறப்பட்டதை உறுதி செய்து Featured விளம்பரமாக வெளியிடவா?')) return;
    } else if (action === 'reject_payment') {
      if (!window.confirm('கட்டணத்தை நிராகரித்து இதை இலவச (Basic) விளம்பரமாக மாற்றவா?')) return;
    }

    setProcessingId(ad_id);
    try {
      let updateFields = {};
      if (action === 'approve' || action === 'approve_payment') {
        updateFields = { status: 'approved' };
      } else if (action === 'reject_payment') {
        updateFields = { ad_tier: 'basic', status: 'approved' };
      } else if (action === 'reject') {
        updateFields = { status: 'rejected' };
      }

      const { error } = await supabase
        .from('module_advertisements')
        .update(updateFields)
        .eq('id', ad_id);

      if (!error) {
        setAds((prev) => prev.filter((item) => item.id !== ad_id));

        if (action === 'approve_payment' && ad.phone_number) {
          const rawPhone = (ad.whatsapp_number || ad.phone_number).replace(/\D/g, '');
          const targetPhone = rawPhone.startsWith('91') ? rawPhone : `91${rawPhone}`;
          const textMsg = encodeURIComponent(
            `வணக்கம் ${ad.contact_person || ad.business_name}!\n\n` +
            `நம்ம பூமி 360° தளத்தில் நீங்கள் சமர்ப்பித்த விளம்பரம்: *${ad.ad_title}*\n\n` +
            `உங்கள் UPI கட்டணம் ₹99 சரிபார்க்கப்பட்டு, உங்கள் விளம்பரம் அடுத்த 30 நாட்களுக்கு *★ Featured* முன்னுரிமையுடன் வெற்றிகரமாக நேரலையாக்கப்பட்டுள்ளது!\n\n` +
            `விளம்பரத்தைக் காண: https://www.nammaboomi360.com\n\n` +
            `நன்றி!\nநம்ம பூமி 360° குழு`
          );
          window.open(`https://api.whatsapp.com/send?phone=${targetPhone}&text=${textMsg}`, '_blank');
        }
      } else {
        alert(error.message || 'செயல்பாட்டில் பிழை ஏற்பட்டது');
      }
    } catch (err) {
      alert('சர்வர் பிழை: ' + err.message);
    } finally {
      setProcessingId(null);
    }
  };

  // 1. ஆரம்பச் சரிபார்ப்புத் திரை
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-300 flex items-center justify-center p-4">
        <p className="text-sm animate-pulse">பாதுகாப்புச் சரிபார்க்கப்படுகிறது...</p>
      </div>
    );
  }

  // 2. அட்மின் Email OTP உள்நுழைவுப் பூட்டுத் திரை
  if (!adminUser) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4 font-sans">
        <Head>
          <title>நிர்வாகி உள்நுழைவு (OTP) | நம்ம பூமி 360°</title>
        </Head>

        <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
          <div className="text-center">
            <span className="text-4xl block mb-2">🔐</span>
            <h1 className="text-xl font-bold text-emerald-400">
              நம்ம பூமி 360° — நிர்வாகி உள்நுழைவு
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              பாதுகாப்புக்காக உங்கள் அட்மின் மின்னஞ்சலுக்கு வரும் OTP மூலம் உள்நுழையவும்
            </p>
          </div>

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  அட்மின் மின்னஞ்சல் முகவரி (Admin Email)
                </label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="nammaboomiofficial@gmail.com"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                />
              </div>

              {authMessage && (
                <div className="p-3 rounded-xl text-xs font-semibold bg-slate-950 border border-amber-500/40 text-amber-300">
                  {authMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-lg"
              >
                {authLoading ? 'OTP அனுப்பப்படுகிறது...' : '📩 மின்னஞ்சலுக்கு OTP அனுப்பு'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  மின்னஞ்சலில் வந்த 6-இலக்க OTP குறியீடு
                </label>
                <input
                  type="text"
                  required
                  maxLength={8}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  className="w-full bg-slate-950 border border-emerald-500/50 rounded-xl px-3.5 py-3 text-center text-lg font-mono tracking-widest text-emerald-300 outline-none focus:border-emerald-400"
                />
              </div>

              {authMessage && (
                <div className="p-3 rounded-xl text-xs font-semibold bg-slate-950 border border-emerald-500/40 text-emerald-300">
                  {authMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold py-2.5 rounded-xl text-xs transition shadow-lg"
              >
                {authLoading ? 'சரிபார்க்கப்படுகிறது...' : '✓ OTP சரிபார்த்து உள்ளே செல்'}
              </button>

              <button
                type="button"
                onClick={() => { setOtpSent(false); setOtpCode(''); setAuthMessage(''); }}
                className="w-full text-xs text-slate-400 hover:text-slate-200 underline pt-1"
              >
                ← மீண்டும் OTP அனுப்பு / மின்னஞ்சல் மாற்று
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // 3. உள்நுழைந்த பிறகான நிர்வாகி கட்டுப்பாட்டு மையம்
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8 font-sans">
      <Head>
        <title>நிர்வாகி மையம் | நம்ம பூமி 360°</title>
      </Head>

      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700 pb-4 mb-6">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-emerald-400">
              🛡️ நம்ம பூமி 360° — நிர்வாகி கட்டுப்பாட்டு மையம்
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              உள்நுழைந்துள்ளவர்: <strong className="text-emerald-300">{adminUser.email}</strong>
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              onClick={() => { fetchPendingAds(); fetchPartners(); }}
              className="text-xs bg-slate-800 border border-slate-600 hover:border-emerald-500 px-3 py-1.5 rounded-lg text-slate-200 transition"
            >
              🔄 புதுப்பி
            </button>
            <button
              onClick={handleAdminLogout}
              className="text-xs bg-red-600/20 border border-red-500/40 hover:bg-red-600 hover:text-white px-3 py-1.5 rounded-lg text-red-300 transition"
            >
              🚪 வெளியேறு
            </button>
          </div>
        </div>

        {/* நிர்வாகி தாவல்கள் */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveAdminTab('ads')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeAdminTab === 'ads'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-500'
            }`}
          >
            📋 விளம்பர ஆய்வு ({ads.length})
          </button>
          <button
            onClick={() => setActiveAdminTab('partners')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeAdminTab === 'partners'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'bg-slate-800 text-amber-300 border border-amber-500/30 hover:bg-slate-700'
            }`}
          >
            🤝 தாலுகா பார்ட்னர்கள் ({partners.length})
          </button>
        </div>

        {/* தாவல் 1: விளம்பர ஆய்வு */}
        {activeAdminTab === 'ads' && (
          <>
            {loading ? (
              <div className="text-center py-12 text-slate-400 animate-pulse text-sm">
                விளம்பரங்கள் ஏற்றப்படுகின்றன...
              </div>
            ) : ads.length === 0 ? (
              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-8 text-center">
                <span className="text-4xl block mb-2">🎉</span>
                <p className="text-emerald-400 font-semibold text-sm">
                  ஆய்வுக்குக் காத்திருக்கும் விளம்பரங்கள் ஏதுமில்லை!
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  எல்லா விளம்பரங்களும் முறையாக நேரலையாகியுள்ளன.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {ads.map((ad) => {
                  const isFeatured = ad.ad_tier === 'featured';
                  const partnerCode = ad.extra_details?.submitted_by_partner;

                  return (
                    <div
                      key={ad.id}
                      className={`bg-slate-800 rounded-xl p-4 md:p-5 flex flex-col md:flex-row justify-between gap-4 shadow-lg border ${
                        isFeatured ? 'border-amber-400/70 bg-gradient-to-br from-slate-800 to-amber-950/20' : 'border-slate-700'
                      }`}
                    >
                      <div className="flex-1 space-y-2.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          {partnerCode && (
                            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded">
                              🤝 பார்ட்னர்: {partnerCode}
                            </span>
                          )}

                          {isFeatured ? (
                            <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded shadow">
                              ★ FEATURED விளம்பரம் (₹99)
                            </span>
                          ) : (
                            <span className="bg-slate-700 text-slate-300 text-[10px] font-semibold px-2 py-0.5 rounded">
                              விளம்பரம் (Basic)
                            </span>
                          )}

                          <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded">
                            ⚠️ ஆய்வு தேவை (Pending)
                          </span>
                          <span className="bg-slate-700 text-slate-300 text-[10px] px-2 py-0.5 rounded">
                            பிரிவு: {ad.module_key}
                          </span>
                          <span className="bg-slate-700 text-slate-300 text-[10px] px-2 py-0.5 rounded">
                            மாவட்டம்: {ad.district} {ad.taluk ? `(${ad.taluk})` : ''}
                          </span>
                        </div>

                        <h3 className="font-bold text-white text-base">
                          {ad.ad_title}
                        </h3>

                        <p className="text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded-lg border border-slate-700/60 leading-relaxed">
                          {ad.ad_description || 'விளக்க விவரம் இல்லை'}
                        </p>

                        <div className="flex items-center gap-4 text-xs text-slate-400 pt-1">
                          <span>வணிகம்: <strong className="text-slate-200">{ad.business_name}</strong></span>
                          <span>தொடர்புக்கு: <strong className="text-slate-200">{ad.phone_number}</strong></span>
                        </div>
                      </div>

                      <div className="flex md:flex-col justify-end gap-2 shrink-0 md:w-44">
                        {isFeatured ? (
                          <>
                            <button
                              disabled={processingId === ad.id}
                              onClick={() => handleAction(ad, 'approve_payment')}
                              className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs py-2 px-3 rounded-lg transition text-center shadow"
                            >
                              {processingId === ad.id ? '...' : '✓ பணம் வந்தது (Featured)'}
                            </button>
                            <button
                              disabled={processingId === ad.id}
                              onClick={() => handleAction(ad, 'reject_payment')}
                              className="bg-amber-600/80 hover:bg-amber-600 disabled:opacity-50 text-white font-semibold text-xs py-2 px-3 rounded-lg transition text-center"
                            >
                              {processingId === ad.id ? '...' : '✕ தவறு (Basic ஆக்கு)'}
                            </button>
                          </>
                        ) : (
                          <button
                            disabled={processingId === ad.id}
                            onClick={() => handleAction(ad, 'approve')}
                            className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold text-xs py-2 px-3 rounded-lg transition text-center"
                          >
                            {processingId === ad.id ? '...' : '✅ விளம்பரம் அனுமதி'}
                          </button>
                        )}

                        <button
                          disabled={processingId === ad.id}
                          onClick={() => handleAction(ad, 'reject')}
                          className="bg-red-600/80 hover:bg-red-600 disabled:opacity-50 text-white font-semibold text-xs py-2 px-3 rounded-lg transition text-center"
                        >
                          {processingId === ad.id ? '...' : '❌ விளம்பரம் நிராகரி'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* தாவல் 2: புதிய பார்ட்னர் உருவாக்கம் & பட்டியல் */}
        {activeAdminTab === 'partners' && (
          <div className="space-y-6">
            <form onSubmit={handleCreatePartner} className="bg-slate-800 border border-amber-500/30 rounded-2xl p-5 md:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700 pb-3">
                <h2 className="text-base font-bold text-amber-400">
                  ➕ புதிய தாலுகா பார்ட்னர் கணக்கு உருவாக்குதல்
                </h2>
                <span className="text-xs font-mono bg-slate-950 text-emerald-400 border border-emerald-500/40 px-3 py-1 rounded-lg">
                  உருவாகும் ID: <strong>{getNextPartnerCode()}</strong>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">பார்ட்னர் முழுப் பெயர் *</label>
                  <input
                    type="text"
                    required
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    placeholder="எ.கா: K. ரமேஷ்"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">மொபைல் / WhatsApp எண் *</label>
                  <input
                    type="tel"
                    required
                    value={pPhone}
                    onChange={(e) => setPPhone(e.target.value)}
                    placeholder="10 இலக்க எண்"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">திட்டம் (Plan)</label>
                  <select
                    value={pPlan}
                    onChange={(e) => setPPlan(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
                  >
                    <option value="Founding Taluk Partner (₹2,999)">Founding Taluk Partner (₹2,999)</option>
                    <option value="Standard Taluk Partner (₹4,999)">Standard Taluk Partner (₹4,999)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">மாவட்டம் *</label>
                  <select
                    value={pDistrict}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
                  >
                    {Object.keys(DISTRICT_TALUKS || {}).map((dist) => (
                      <option key={dist} value={dist}>{dist}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">தாலுகா *</label>
                  <select
                    value={pTaluk}
                    onChange={(e) => handleTalukChange(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
                  >
                    {(DISTRICT_TALUKS?.[pDistrict] || []).map((t, idx) => {
                      const talukName = typeof t === 'object' ? t.ta : t;
                      return (
                        <option key={idx} value={talukName}>{talukName}</option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    தாலுகா ஆங்கிலக் குறியீடு (3 எழுத்து) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    value={pTalukCode}
                    onChange={(e) => setPTalukCode(e.target.value.toUpperCase())}
                    placeholder="எ.கா: TKK / UTR / ADY"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-amber-300 uppercase outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    புதிய Username (ஆங்கிலத்தில்) *
                  </label>
                  <input
                    type="text"
                    required
                    value={pUsername}
                    onChange={(e) => setPUsername(e.target.value)}
                    placeholder="எ.கா: partner_utr"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    கடவுச்சொல் (Password) *
                  </label>
                  <input
                    type="text"
                    required
                    value={pPassword}
                    onChange={(e) => setPPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {partnerMsg && (
                <div className="p-3 rounded-xl text-xs font-semibold bg-slate-950 border border-emerald-500/40 text-emerald-300">
                  {partnerMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={creatingPartner}
                className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold py-2.5 rounded-xl text-xs transition shadow-lg"
              >
                {creatingPartner ? 'உருவாக்கப்படுகிறது...' : '✓ பார்ட்னர் கணக்கை உருவாக்கிச் சேமிக்கவும்'}
              </button>
            </form>

            {/* ஏற்கனவே உள்ள பார்ட்னர்கள் பட்டியல் */}
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-slate-300">
                📋 இணைந்துள்ள தாலுகா பார்ட்னர்கள் ({partners.length})
              </h3>
              {loadingPartners ? (
                <p className="text-xs text-slate-400">ஏற்றப்படுகிறது...</p>
              ) : (
                partners.map((pt) => {
                  const waText = encodeURIComponent(
                    `வணக்கம் ${pt.partner_name}!\n\n` +
                    `நம்ம பூமி 360° தாலுகா பார்ட்னர் குடும்பத்திற்கு உங்களை அன்புடன் வரவேற்கிறோம்!\n\n` +
                    `📍 ஒதுக்கப்பட்ட தாலுகா: *${pt.taluk}* (${pt.district} மாவட்டம்)\n` +
                    `🪪 Partner ID: *${pt.partner_code}*\n` +
                    `🔗 போர்டல் முகவரி: https://www.nammaboomi360.com/partner-portal\n` +
                    `👤 Username: *${pt.username}*\n` +
                    `🔑 Password: *${pt.password}*\n\n` +
                    `இப்போதே உள்நுழைந்து உங்கள் தாலுகா விளம்பரங்களைப் பதிவிடத் தொடங்குங்கள்!`
                  );
                  const rawPhone = (pt.phone || '').replace(/\D/g, '');
                  const targetPhone = rawPhone.startsWith('91') ? rawPhone : `91${rawPhone}`;

                  return (
                    <div
                      key={pt.id}
                      className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold text-amber-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-700">
                            {pt.partner_code}
                          </span>
                          <span className="text-xs font-bold text-white">{pt.partner_name}</span>
                          <span className="text-[11px] text-emerald-400">
                            ({pt.district} — {pt.taluk})
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Username: <strong className="text-slate-200">{pt.username}</strong> | Password: <strong className="text-slate-200">{pt.password}</strong> | 📞 {pt.phone}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-center">
                        <a
                          href={`https://api.whatsapp.com/send?phone=${targetPhone}&text=${waText}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3 py-2 rounded-lg transition whitespace-nowrap"
                        >
                          📲 WhatsApp-ல் அனுப்பு
                        </a>
                        <button
                          type="button"
                          disabled={deletingPartnerId === pt.id}
                          onClick={() => handleDeletePartner(pt)}
                          className="bg-red-600/80 hover:bg-red-600 disabled:opacity-50 text-white text-xs font-bold px-3 py-2 rounded-lg transition whitespace-nowrap"
                        >
                          {deletingPartnerId === pt.id ? '...' : '🗑️ நீக்கு'}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}