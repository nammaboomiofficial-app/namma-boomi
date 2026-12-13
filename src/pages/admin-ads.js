import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function AdminAds() {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  // 📥 டேட்டாபேஸில் உள்ள pending விளம்பரங்களை மட்டும் எடுத்து வர
  const fetchPendingAds = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('module_advertisements')
        .select('*')
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAds(data || []);
    } catch (error) {
      console.error('Error fetching ads:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingAds();
  }, []);

  // ✅ அட்மின் அப்ரூவ் செய்யும்போது status-ஐ 'approved' என மாற்றும் மேஜிக்!
  const handleApprove = async (id) => {
    try {
      const { error } = await supabase
        .from('module_advertisements')
        .update({ status: 'approved' })
        .eq('id', id);

      if (error) throw error;
      
      alert('விளம்பரம் வெற்றிகரமாக அப்ரூவ் செய்யப்பட்டது! 🎉');
      // லிஸ்ட்டில் இருந்து அப்ரூவ் ஆனதை நீக்கிவிட்டு மற்றதைக் காட்ட
      setAds(ads.filter(ad => ad.id !== id));
    } catch (error) {
      console.error('Error approving ad:', error);
      alert('அப்ரூவ் செய்வதில் பிழை ஏற்பட்டுள்ளது.');
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-emerald-800 mb-6 text-center">
        🛡️ அட்மின் விளம்பர அப்ரூவல் பகுதி
      </h1>

      {loading ? (
        <p className="text-center text-gray-500">விவரங்கள் ஏற்றப்படுகின்றன... ⏳</p>
      ) : ads.length === 0 ? (
        <p className="text-center text-gray-600 bg-gray-50 p-6 rounded-xl border">
          அப்ரூவ் செய்யவேண்டிய புதிய விளம்பரங்கள் எதுவும் இல்லை! 👍
        </p>
      ) : (
        <div className="space-y-4">
          {ads.map((ad) => (
            <div key={ad.id} className="bg-white p-5 rounded-2xl shadow-md border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-xs bg-red-100 text-red-700 font-bold px-2.5 py-1 rounded-full">
                  {ad.module_key}
                </span>
                <h3 className="text-lg font-bold text-slate-800 mt-2">{ad.ad_title}</h3>
                <p className="text-sm text-gray-600 mt-1">{ad.ad_description}</p>
                
                <div className="text-xs text-gray-500 mt-2 space-y-1">
                  <p>👤 பெயர்: <b>{ad.contact_person}</b> | 📞 போன்: <b>{ad.phone_number}</b></p>
                  <p>📍 மாவட்டம்: <b>{ad.district}</b> | தாலுகா: <b>{ad.taluk}</b></p>
                  {ad.extra_details && (
                    <p>🏡 ஊர்: <b>{ad.extra_details.village}</b> | பின்கோடு: <b>{ad.extra_details.pincode}</b></p>
                  )}
                </div>
              </div>

              <button
                onClick={() => handleApprove(ad.id)}
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2.5 rounded-xl shadow transition whitespace-nowrap"
              >
                Approve ✅
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
