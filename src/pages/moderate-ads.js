import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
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

const ALLOWED_ADMIN_EMAILS = ['nammaboomi.official@gmail.com'];

const generatePartnerPassword = () => {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `NB360#${randomNum}`;
};

export default function ModerateAds() {
  const [adminUser, setAdminUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminEmail, setAdminEmail] = useState('nammaboomi.official@gmail.com');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState('');

  const [activeAdminTab, setActiveAdminTab] = useState('ads');

  const [ads, setAds] = useState([]);
  const [approvedAds, setApprovedAds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [processingId, setProcessingId] = useState(null);

  const [partners, setPartners] = useState([]);
  const [loadingPartners, setLoadingPartners] = useState(false);
  const [pName, setPName] = useState('');
  const [pPhone, setPPhone] = useState('');
  const [pDistrict, setPDistrict] = useState('செங்கல்பட்டு');
  const [pTaluk, setPTaluk] = useState('திருக்கழுக்குன்றம்');
  const [pTalukCode, setPTalukCode] = useState('TKK');
  const [pUsername, setPUsername] = useState('');
  const [pPassword, setPPassword] = useState(() => generatePartnerPassword());
  const [pPlan, setPPlan] = useState('Founding Taluk Partner (₹2,999)');
  const [creatingPartner, setCreatingPartner] = useState(false);
  const [deletingPartnerId, setDeletingPartnerId] = useState(null);
  const [partnerMsg, setPartnerMsg] = useState('');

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

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const email = session?.user?.email?.toLowerCase();
      if (email && ALLOWED_ADMIN_EMAILS.includes(email)) {
        setAdminUser(session.user);
        setAuthMessage('');
      } else {
        setAdminUser(null);
      }
      setCheckingAuth(false);
    });

    return () => subscription?.unsubscribe();
  }, []);

  useEffect(() => {
    if (adminUser) {
      fetchAllAds();
      fetchPartners();
    }
  }, [adminUser]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthMessage('');
    const cleanEmail = adminEmail.trim().toLowerCase();

    if (!ALLOWED_ADMIN_EMAILS.includes(cleanEmail)) {
      setAuthMessage('❌ இந்த மின்னஞ்சலுக்கு அட்மின் அனுமதி இல்லை!');
      return;
    }

    if (!adminPassword) {
      setAuthMessage('❌ கடவுச்சொல்லை (Password) உள்ளிடவும்!');
      return;
    }

    setAuthLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: adminPassword,
      });

      if (error) {
        setAuthMessage('❌ உள்நுழைவு தோல்வி: மின்னஞ்சல் அல்லது கடவுச்சொல் தவறானது (' + error.message + ')');
      } else if (data?.user) {
        setAdminUser(data.user);
        setAuthMessage('');
      }
    } catch (err) {
      setAuthMessage('❌ சர்வர் பிழை: ' + err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminLogout = async () => {
    await supabase.auth.signOut();
    setAdminUser(null);
    setAdminPassword('');
    setAuthMessage('');
  };

  const fetchAllAds = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('module_advertisements')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (!error && data) {
        setAds(data.filter((item) => item.status === 'pending'));
        setApprovedAds(data.filter((item) => item.status === 'approved'));
      }
    } catch (err) {
      console.error('விளம்பரங்கள் பெறுவதில் பிழை:', err);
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
        setPPassword(generatePartnerPassword());
        fetchPartners();
      }
    } catch (err) {
      setPartnerMsg('❌ சர்வர் பிழை: ' + err.message);
    } finally {
      setCreatingPartner(false);
    }
  };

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
      if (!window.confirm('வங்கிக் கணக்கில் கட்டணம் பெறப்பட்டதை உறுதி செய்து Featured விளம்பரமாக வெளியிடவா?')) return;
    } else if (action === 'reject_payment') {
      if (!window.confirm('கட்டணத்தை நிராகரித்து இதை இலவச (Basic) விளம்பரமாக மாற்றவா?')) return;
    } else if (action === 'unpublish') {
      if (!window.confirm('இந்த விளம்பரத்தை நேரலையிலிருந்து நிறுத்தவா?')) return;
    }

    setProcessingId(ad_id);
    try {
      let updateFields = {};
      if (action === 'approve' || action === 'approve_payment') {
        updateFields = { status: 'approved' };
      } else if (action === 'reject_payment') {
        updateFields = { ad_tier: 'basic', status: 'approved' };
      } else if (action === 'make_featured') {
        updateFields = { ad_tier: 'featured' };
      } else if (action === 'make_basic') {
        updateFields = { ad_tier: 'basic' };
      } else if (action === 'reject' || action === 'unpublish') {
        updateFields = { status: 'rejected' };
      }

      const { error } = await supabase
        .from('module_advertisements')
        .update(updateFields)
        .eq('id', ad_id);

      if (!error) {
        fetchAllAds();

        if (action === 'approve_payment' && (ad.whatsapp_number || ad.phone_number)) {
          const rawPhone = (ad.whatsapp_number || ad.phone_number).replace(/\D/g, '');
          const targetPhone = rawPhone.startsWith('91') ? rawPhone : `91${rawPhone}`;
          const textMsg = encodeURIComponent(
            `வணக்கம் ${ad.contact_person || ad.business_name}!\n\n` +
            `நம்ம பூமி 360° தளத்தில் நீங்கள் சமர்ப்பித்த விளம்பரம்: *${ad.ad_title}*\n\n` +
            `உங்கள் கட்டணம் சரிபார்க்கப்பட்டு, உங்கள் விளம்பரம் அடுத்த 30 நாட்களுக்கு *★ Featured* முன்னுரிமையுடன் வெற்றிகரமாக நேரலையாக்கப்பட்டுள்ளது!\n\n` +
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

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-300 flex items-center justify-center p-4">
        <p className="text-sm animate-pulse">பாதுகாப்புச் சரிபார்க்கப்படுகிறது...</p>
      </div>
    );
  }

  if (!adminUser) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4 font-sans">
        <Head>
          <title>நிர்வாகி உள்நுழைவு | நம்ம பூமி 360°</title>
        </Head>

        <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl p-6 md:p-8 shadow-2xl space-y-5">
          <div className="text-center">
            <span className="text-4xl block mb-2">🔐</span>
            <h1 className="text-xl font-bold text-emerald-400">
              நம்ம பூமி 360° — நிர்வாகி உள்நுழைவு
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              அட்மின் மின்னஞ்சல் மற்றும் கடவுச்சொல் மூலம் உள்ளே செல்லவும்
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                அட்மின் மின்னஞ்சல் முகவரி (Admin Email)
              </label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="nammaboomi.official@gmail.com"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                கடவுச்சொல் (Admin Password)
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="உங்கள் கடவுச்சொல்லை உள்ளிடவும்"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 pr-16 text-sm text-white outline-none focus:border-emerald-400"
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

            {authMessage && (
              <div className="p-3 rounded-xl text-xs font-semibold bg-slate-950 border border-red-500/40 text-red-300">
                {authMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-lg"
            >
              {authLoading ? 'சரிபார்க்கப்படுகிறது...' : '🔓 நிர்வாகி மையத்திற்குள் நுழை'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const featuredLiveCount = approvedAds.filter((a) => a.ad_tier === 'featured').length;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8 font-sans">
      <Head>
        <title>ஒற்றைச் சாளர நிர்வாகி மையம் | நம்ம பூமி 360°</title>
      </Head>

      <div className="max-w-6xl mx-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700 pb-4 mb-5">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-emerald-400">
              🛡️ நம்ம பூமி 360° — ஒற்றைச் சாளர நிர்வாகி மையம்
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              உள்நுழைந்துள்ளவர்: <strong className="text-emerald-300">{adminUser.email}</strong>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
            <Link
              href="/"
              className="text-xs bg-slate-800 border border-slate-600 hover:border-amber-400 px-3 py-1.5 rounded-lg text-amber-300 font-bold transition"
            >
              🌐 முகப்புப் பக்கம்
            </Link>
            <button
              onClick={() => { fetchAllAds(); fetchPartners(); }}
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

        {/* Unified Admin Quick Switcher Bar */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 mb-5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-slate-400 px-2">
            ⚡ ஒருங்கிணைந்த நிர்வாகப் பக்கங்கள்:
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold bg-emerald-600 text-white px-3 py-1.5 rounded-xl">
              📢 விளம்பர & பார்ட்னர் மையம் (தற்போது)
            </span>
            <Link
              href="/admin"
              className="text-xs font-bold bg-slate-800 hover:bg-slate-700 text-sky-300 border border-sky-500/30 px-3 py-1.5 rounded-xl transition"
            >
              🏛️ பொது நிர்வாகம் (/admin) →
            </Link>
            <Link
              href="/admin-leads"
              className="text-xs font-bold bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 px-3 py-1.5 rounded-xl transition"
            >
              📩 விண்ணப்பங்கள் & லீட்ஸ் (/admin-leads) →
            </Link>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <div className="bg-slate-800/90 border border-amber-500/40 rounded-2xl p-4">
            <p className="text-[11px] text-amber-300 font-semibold">ஆய்வுக்குக் காத்திருப்பவை</p>
            <p className="text-2xl font-black text-white mt-1">{ads.length}</p>
            <p className="text-[10px] text-slate-400 mt-1">உடனடி ஒப்புதல் தேவை</p>
          </div>
          <div className="bg-slate-800/90 border border-emerald-500/40 rounded-2xl p-4">
            <p className="text-[11px] text-emerald-300 font-semibold">நேரலை விளம்பரங்கள் (Live)</p>
            <p className="text-2xl font-black text-emerald-400 mt-1">{approvedAds.length}</p>
            <p className="text-[10px] text-slate-400 mt-1">★ Featured: {featuredLiveCount}</p>
          </div>
          <div className="bg-slate-800/90 border border-sky-500/40 rounded-2xl p-4">
            <p className="text-[11px] text-sky-300 font-semibold">தாலுகா பார்ட்னர்கள்</p>
            <p className="text-2xl font-black text-white mt-1">{partners.length}</p>
            <p className="text-[10px] text-slate-400 mt-1">38 மாவட்ட நெட்வொர்க்</p>
          </div>
          <div className="bg-slate-800/90 border border-purple-500/40 rounded-2xl p-4">
            <p className="text-[11px] text-purple-300 font-semibold">Featured மதிப்பு</p>
            <p className="text-2xl font-black text-amber-300 mt-1">₹{featuredLiveCount * 99}</p>
            <p className="text-[10px] text-slate-400 mt-1">மாதாந்திர விளம்பர மதிப்பு</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveAdminTab('ads')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeAdminTab === 'ads'
                ? 'bg-emerald-600 text-white shadow'
                : 'bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-500'
            }`}
          >
            ⏳ விளம்பர ஆய்வு ({ads.length})
          </button>
          <button
            onClick={() => setActiveAdminTab('live-ads')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeAdminTab === 'live-ads'
                ? 'bg-sky-600 text-white shadow'
                : 'bg-slate-800 text-sky-300 border border-sky-500/30 hover:bg-slate-700'
            }`}
          >
            ✅ நேரலை விளம்பரங்கள் ({approvedAds.length})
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

        {/* Tab 1: Pending Ads */}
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
                  const extra = ad.extra_details || {};
                  const partnerCode = extra.submitted_by_partner;
                  const uniqueAdId = extra.ad_id || `NB360-AD-${String(ad.id).slice(0, 6).toUpperCase()}`;
                  const photoSrc = extra.photo_url || ad.banner_image_url;
                  const sizeLabel = extra.size_info || extra.ad_size;
                  const amountLabel = extra.amount_info || extra.amount;

                  return (
                    <div
                      key={ad.id}
                      className={`bg-slate-800 rounded-xl p-4 md:p-5 flex flex-col md:flex-row justify-between gap-4 shadow-lg border ${
                        isFeatured ? 'border-amber-400/70 bg-gradient-to-br from-slate-800 to-amber-950/20' : 'border-slate-700'
                      }`}
                    >
                      <div className="flex-1 space-y-2.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                            🆔 Ad ID: {uniqueAdId}
                          </span>

                          {partnerCode && (
                            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded">
                              🤝 பார்ட்னர்: {partnerCode} (மாதம் 1: 75% | மாதம் 2+: 50%)
                            </span>
                          )}

                          {isFeatured ? (
                            <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded shadow">
                              ★ FEATURED விளம்பரம் ({amountLabel || '₹99'})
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
                            பிரிவு: {extra.ad_category || ad.module_key}
                          </span>

                          <span className="bg-slate-700 text-slate-200 text-[10px] px-2 py-0.5 rounded">
                            📍 {ad.district} {ad.taluk ? `• ${ad.taluk}` : ''} {extra.village ? `• ${extra.village}` : ''} {extra.pincode ? `(${extra.pincode})` : ''}
                          </span>

                          {sizeLabel && (
                            <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] px-2 py-0.5 rounded">
                              📐 அளவு: {sizeLabel}
                            </span>
                          )}

                          {amountLabel && (
                            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] px-2 py-0.5 rounded">
                              💰 பணம்: {amountLabel}
                            </span>
                          )}
                        </div>

                        <h3 className="font-bold text-white text-base">
                          {ad.ad_title}
                        </h3>

                        <div className="flex flex-col sm:flex-row gap-3">
                          {photoSrc && (
                            <img
                              src={photoSrc}
                              alt={ad.ad_title}
                              className="w-full sm:w-32 h-24 object-cover rounded-lg border border-slate-700 shrink-0"
                            />
                          )}
                          <p className="flex-1 text-xs text-slate-200 bg-slate-900/80 p-3 rounded-lg border border-slate-700/80 leading-relaxed whitespace-pre-line font-medium">
                            {ad.ad_description || 'விளக்க விவரம் இல்லை'}
                          </p>
                        </div>

                        <div className="flex items-center gap-4 flex-wrap text-xs text-slate-400 pt-1">
                          <span>🏪 வணிகம்: <strong className="text-slate-200">{ad.business_name}</strong></span>
                          <span>📞 போன்: <strong className="text-slate-200">{ad.phone_number}</strong></span>
                          {(ad.whatsapp_number || extra.whatsapp_number) && (
                            <span>💬 WhatsApp: <strong className="text-emerald-300">{ad.whatsapp_number || extra.whatsapp_number}</strong></span>
                          )}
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

        {/* Tab 2: Live Approved Ads Management */}
        {activeAdminTab === 'live-ads' && (
          <div className="grid grid-cols-1 gap-3">
            {approvedAds.length === 0 ? (
              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-8 text-center text-xs text-slate-400">
                தற்போது நேரலை விளம்பரங்கள் ஏதுமில்லை.
              </div>
            ) : (
              approvedAds.map((ad) => {
                const isFeatured = ad.ad_tier === 'featured';
                const extra = ad.extra_details || {};
                return (
                  <div
                    key={ad.id}
                    className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded">
                          ✅ LIVE
                        </span>
                        {isFeatured ? (
                          <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded">
                            ★ FEATURED
                          </span>
                        ) : (
                          <span className="bg-slate-700 text-slate-300 text-[10px] px-2 py-0.5 rounded">
                            Basic
                          </span>
                        )}
                        <span className="text-[11px] text-slate-300">
                          📍 {ad.district} {ad.taluk ? `• ${ad.taluk}` : ''}
                        </span>
                        {extra.submitted_by_partner && (
                          <span className="text-[10px] font-mono text-amber-300 bg-slate-900 px-2 py-0.5 rounded">
                            🤝 {extra.submitted_by_partner}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-white">{ad.business_name} — {ad.ad_title}</h3>
                      <p className="text-xs text-slate-400">📞 {ad.phone_number}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {!isFeatured ? (
                        <button
                          disabled={processingId === ad.id}
                          onClick={() => handleAction(ad, 'make_featured')}
                          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg"
                        >
                          ★ Featured ஆக்கு
                        </button>
                      ) : (
                        <button
                          disabled={processingId === ad.id}
                          onClick={() => handleAction(ad, 'make_basic')}
                          className="bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold text-xs px-3 py-1.5 rounded-lg"
                        >
                          Basic ஆக்கு
                        </button>
                      )}
                      <button
                        disabled={processingId === ad.id}
                        onClick={() => handleAction(ad, 'unpublish')}
                        className="bg-red-600/80 hover:bg-red-600 text-white font-semibold text-xs px-3 py-1.5 rounded-lg"
                      >
                        🛑 நிறுத்து
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Tab 3: Taluk Partners */}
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
                    கடவுச்சொல் (தானாக உருவான ரகசியப் பாஸ்வேர்டு) *
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={pPassword}
                      onChange={(e) => setPPassword(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-emerald-300 outline-none focus:border-amber-400"
                    />
                    <button
                      type="button"
                      onClick={() => setPPassword(generatePartnerPassword())}
                      title="புதிய பாஸ்வேர்டு உருவாக்கு"
                      className="bg-slate-700 hover:bg-slate-600 text-xs px-3 py-2 rounded-xl text-slate-200 transition shrink-0"
                    >
                      🔄 மாற்று
                    </button>
                  </div>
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
                    `💰 கமிஷன் பங்கு: முதல் மாதம் *75%* | 2-ம் மாதம் முதல் *50%*\n` +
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