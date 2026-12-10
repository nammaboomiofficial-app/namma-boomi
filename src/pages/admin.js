import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import BulkUploadModal from '../components/BulkUploadModal';
import { supabase } from '../lib/supabase';

export default function AdminDashboard() {
  const [pin, setPin] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('crm'); // 'crm' | 'leads' | 'moderation'
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);

  // Moderate Ads & Leads State
  const [ads, setAds] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [adFilterStatus, setAdFilterStatus] = useState('all');

  // அட்மின் ரகசிய PIN
  const ADMIN_PIN = '3600';

  const handleLogin = (e) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      setIsAuthorized(true);
      setError('');
    } else {
      setError('தவறான PIN! மீண்டும் முயற்சிக்கவும்.');
    }
  };

  // விளம்பரங்கள் மற்றும் லீட்களைப் பெறுதல்
  const fetchAdminData = async () => {
    setLoadingData(true);
    try {
      // 1. Fetch Advertisements
      const { data: adsData } = await supabase
        .from('module_advertisements')
        .select('*')
        .order('created_at', { ascending: false });
      if (adsData) setAds(adsData);

      // 2. Fetch Partner Leads
      const res = await fetch('/api/get-leads');
      if (res.ok) {
        const lData = await res.json();
        setLeads(lData.leads || []);
      }
    } catch (err) {
      console.error('Data fetch error:', err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (isAuthorized) {
      fetchAdminData();
    }
  }, [isAuthorized]);

  // விளம்பர நிலை மாற்றம் (Approve / Reject)
  const handleUpdateAdStatus = async (adId, newStatus) => {
    try {
      const { error: updateErr } = await supabase
        .from('module_advertisements')
        .update({ status: newStatus })
        .eq('id', adId);

      if (!updateErr) {
        setAds((prev) =>
          prev.map((ad) => (ad.id === adId ? { ...ad, status: newStatus } : ad))
        );
      } else {
        alert('மாற்றுவதில் பிழை: ' + updateErr.message);
      }
    } catch (err) {
      alert('பிழை: ' + err.message);
    }
  };

  const SHEET_URL =
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTIKPIe6K51N3bMfJOQkCzRX6HGjouFZSWlp-hc5WUmnHeTWczGnrMTQmLX7jAa1INq7a8K27mSXopn/pubhtml?widget=true&headers=false';
  const DIRECT_SHEET_LINK =
    'https://docs.google.com/spreadsheets/d/1ipTQcZ9cli7tYMEN-wdM4cl324694mrk-LQ_EXJL8n8/edit?gid=0';

  const filteredAds = ads.filter((ad) => {
    if (adFilterStatus === 'pending') return ad.status === 'pending';
    if (adFilterStatus === 'approved') return ad.status === 'approved';
    if (adFilterStatus === 'rejected') return ad.status === 'rejected';
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      <Head>
        <title>Unified Admin Hub | Namma Bhoomi 360</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      {/* Header */}
      <header className="bg-slate-800/90 backdrop-blur border-b border-slate-700 px-6 py-4 flex justify-between items-center sticky top-0 z-30 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 font-extrabold flex items-center justify-center text-lg shadow-lg shadow-emerald-500/20">
            360
          </span>
          <div>
            <h1 className="text-base font-extrabold text-white tracking-wide">
              நம்ம பூமி 360 — ஒற்றைச் சாளர அட்மின் மையம்
            </h1>
            <p className="text-xs text-slate-400">
              CRM, தாலுகா பார்ட்னர்கள் & நேரலை விளம்பர ஒப்புதல் மையம்
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchAdminData}
            className="text-xs font-bold bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-lg transition-colors"
          >
            🔄 புதுப்பி (Refresh)
          </button>
          <Link
            href="/"
            className="text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg transition-colors"
          >
            ← முகப்புத் திரை
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-4 md:p-6 max-w-7xl w-full mx-auto">
        {!isAuthorized ? (
          // PIN Lock Screen
          <div className="flex-1 flex items-center justify-center">
            <div className="bg-slate-800 border border-slate-700 p-8 rounded-2xl max-w-sm w-full shadow-2xl text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-4 text-2xl">
                🔒
              </div>
              <h2 className="text-lg font-bold text-white mb-1">அட்மின் உள்நுழைவு</h2>
              <p className="text-xs text-slate-400 mb-6">தொடர உங்கள் 4 இலக்க PIN உள்ளிடவும்</p>

              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="password"
                  maxLength={4}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="PIN உள்ளிடவும்"
                  className="w-full text-center text-2xl tracking-widest px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:border-emerald-500 text-white placeholder:text-slate-600 font-mono"
                  autoFocus
                />
                {error && <p className="text-rose-400 text-xs font-medium">{error}</p>}
                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all text-sm"
                >
                  திறக்க (Unlock)
                </button>
              </form>
            </div>
          </div>
        ) : (
          // Unified 3-Tab Dashboard
          <div className="flex-1 flex flex-col gap-4">
            {/* PRIMARY TAB NAVIGATION */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
              {[
                { id: 'crm', label: '📊 1. கூகுள் ஷீட் CRM & Bulk CSV' },
                { id: 'leads', label: `👥 2. VIP & பார்ட்னர் லீட்கள் (${leads.length})` },
                { id: 'moderation', label: `📢 3. நேரலை விளம்பர ஒப்புதல் (${ads.filter(a => a.status === 'pending').length} புது)` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl font-extrabold text-xs whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: GOOGLE SHEET CRM */}
            {activeTab === 'crm' && (
              <div className="flex-1 flex flex-col gap-4">
                <div className="flex flex-wrap justify-between items-center bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-sm font-semibold text-emerald-400">
                      கூகுள் ஷீட் நேரலை இணைப்பு இயங்குகிறது
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setIsBulkModalOpen(true)}
                      className="text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 shadow-md"
                    >
                      <span>📊 Bulk CSV விளம்பரங்கள் ஏற்று</span>
                    </button>
                    <a
                      href={DIRECT_SHEET_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 shadow-md"
                    >
                      <span>முழு ஷீட்டைத் திறக்க ↗</span>
                    </a>
                  </div>
                </div>

                <div className="flex-1 bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-700 min-h-[550px]">
                  <iframe
                    src={SHEET_URL}
                    className="w-full h-full min-h-[600px] border-none"
                    title="Leads CRM Sheet"
                  />
                </div>
              </div>
            )}

            {/* TAB 2: VIP & TALUK PARTNER LEADS */}
            {activeTab === 'leads' && (
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 md:p-6">
                <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-700 flex-wrap gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-emerald-400">
                      👥 தாலுகா பார்ட்னர்கள் & VIP பதிவுகள்
                    </h3>
                    <p className="text-xs text-slate-400">
                      ஆப்பில் நேரடியாக விண்ணப்பித்த பயனர்களின் பட்டியல்
                    </p>
                  </div>
                  <span className="text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full">
                    மொத்தம்: {leads.length} பதிவுகள்
                  </span>
                </div>

                {loadingData ? (
                  <p className="text-xs text-slate-400 py-8 text-center animate-pulse">
                    தரவுகள் பெறப்படுகின்றன...
                  </p>
                ) : leads.length === 0 ? (
                  <p className="text-xs text-slate-400 py-8 text-center">
                    பதிவுகள் எதுவும் இல்லை.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-slate-900 text-slate-400 uppercase font-bold border-b border-slate-700">
                        <tr>
                          <th className="p-3">தேதி</th>
                          <th className="p-3">பெயர்</th>
                          <th className="p-3">மாவட்டம் / தாலுகா</th>
                          <th className="p-3">போன் எண்</th>
                          <th className="p-3">வகை</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700/60">
                        {leads.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-700/40">
                            <td className="p-3 whitespace-nowrap text-slate-400">
                              {item.created_at ? new Date(item.created_at).toLocaleDateString('ta-IN') : '-'}
                            </td>
                            <td className="p-3 font-bold text-white">{item.name || item.applicant_name || 'பயனர்'}</td>
                            <td className="p-3 text-emerald-400">{item.district || '-'} / {item.taluk || '-'}</td>
                            <td className="p-3 font-mono font-bold text-amber-300">{item.phone || item.phone_number || '-'}</td>
                            <td className="p-3">
                              <span className="bg-slate-700 text-slate-200 px-2 py-0.5 rounded text-[10px] font-bold">
                                {item.type || 'தாலுகா பார்ட்னர்'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: ADVERTISEMENTS MODERATION */}
            {activeTab === 'moderation' && (
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 md:p-6">
                <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-700 flex-wrap gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-amber-400">
                      📢 நேரலை விளம்பரங்கள் ஆய்வு & ஒப்புதல்
                    </h3>
                    <p className="text-xs text-slate-400">
                      பயனர்கள் குரல் வழியில் சமர்ப்பித்த விளம்பரங்களை ஆய்வு செய்து Approve/Reject செய்யுங்கள்
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    {[
                      { id: 'all', label: 'அனைத்தும்' },
                      { id: 'pending', label: '⏳ காத்திருப்பவை' },
                      { id: 'approved', label: '✅ ஒப்புதல் பெற்றவை' },
                      { id: 'rejected', label: '❌ நிராகரிக்கப்பட்டவை' }
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setAdFilterStatus(f.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                          adFilterStatus === f.id
                            ? 'bg-amber-400 text-slate-950 shadow'
                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {loadingData ? (
                  <p className="text-xs text-slate-400 py-8 text-center animate-pulse">
                    விளம்பரங்கள் பெறப்படுகின்றன...
                  </p>
                ) : filteredAds.length === 0 ? (
                  <p className="text-xs text-slate-400 py-8 text-center">
                    விளம்பரங்கள் எதுவும் இல்லை.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredAds.map((ad) => {
                      const extra = ad.extra_details || {};
                      const photoUrl = extra.photo_url || ad.banner_image_url;

                      return (
                        <div
                          key={ad.id}
                          className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex flex-col justify-between"
                        >
                          <div>
                            {photoUrl && (
                              <img
                                src={photoUrl}
                                alt={ad.business_name}
                                className="w-full h-36 object-cover rounded-lg mb-3 border border-slate-700"
                              />
                            )}
                            <div className="flex justify-between items-start gap-2 mb-2">
                              <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                                📍 {ad.district || 'தமிழ்நாடு'} • {ad.taluk || ''}
                              </span>
                              <span
                                className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase ${
                                  ad.status === 'approved'
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                    : ad.status === 'rejected'
                                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                }`}
                              >
                                {ad.status || 'pending'}
                              </span>
                            </div>

                            <h4 className="text-sm font-extrabold text-white">{ad.business_name}</h4>
                            <p className="text-xs text-slate-300 mt-1 leading-relaxed whitespace-pre-line">
                              {ad.ad_description}
                            </p>
                            <p className="text-xs font-mono font-bold text-amber-300 mt-2">
                              📞 {ad.phone_number || 'எண் இல்லை'}
                            </p>
                          </div>

                          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleUpdateAdStatus(ad.id, 'rejected')}
                              className="px-3 py-1.5 rounded-lg bg-rose-950 hover:bg-rose-900 border border-rose-700 text-rose-200 text-xs font-bold transition"
                            >
                              ❌ நிராகரி (Reject)
                            </button>
                            <button
                              onClick={() => handleUpdateAdStatus(ad.id, 'approved')}
                              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition shadow-md"
                            >
                              ✅ ஒப்புதல் அளி (Approve)
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bulk CSV Upload Modal */}
      <BulkUploadModal
        isOpen={isBulkModalOpen}
        onClose={() => setIsBulkModalOpen(false)}
        onUploadSuccess={() => {
          alert('✅ விளம்பரங்கள் வெற்றிகரமாக ஏற்றப்பட்டன! முகப்புப் பக்கத்தில் சென்று பார்க்கலாம்.');
          fetchAdminData();
        }}
      />
    </div>
  );
}