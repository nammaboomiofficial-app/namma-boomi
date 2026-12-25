// src/pages/wholesale.js
import React, { useState } from 'react';
import Head from 'next/head';

export default function WholesaleHub() {
  const [product, setProduct] = useState('ponni arisi');
  const [district, setDistrict] = useState('தமிழ்நாடு முழுவதும் (All 38 Districts)');
  const [quantity, setQuantity] = useState('100 moottai');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setReport(null);

    try {
      const res = await fetch('/api/generate-wholesale', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product, district, quantity }),
      });
      const data = await res.json();
      if (res.ok) {
        setReport(data);
      } else {
        alert(data.error || 'தரவு பெறப்படவில்லை.');
      }
    } catch (err) {
      console.error(err);
      alert('இணைப்பில் பிழை ஏற்பட்டது.');
    } finally {
      setLoading(false);
    }
  };

  // WhatsApp Share Functionality with Retail & Landed Cost
  const shareToWhatsApp = () => {
    if (!report) return;

    const text = `🌾 *நம்ம பூமி 360° AI மண்டி அறிக்கை* 🌾
━━━━━━━━━━━━━━━━━━━━━━
📦 *பொருள்:* ${product}
📍 *இடம்:* ${district}
⚖️ *அளவு:* ${quantity}
━━━━━━━━━━━━━━━━━━━━━━

🏭 *1. மண்டி மொத்த விலை (Wholesale):*
${report.priceRange}

🏪 *2. ஊர் சில்லறை கடை விலை (Retail):*
${report.retailPrice}

📍 *3. முதன்மை உற்பத்தி மையங்கள்:*
${report.topHubs}

🚚 *4. போக்குவரத்து & ஏற்ற இறக்க கூலி:*
${report.logistics}

🎯 *5. உத்தேச மொத்த அடக்க விலை (Per kg):*
${report.landedCost}

📄 *6. GST & ஆவண வழிகாட்டுதல்:*
${report.gstTip}

${report.smartTip ? `💡 *Smart Buying Tip:* ${report.smartTip}\n` : ''}
━━━━━━━━━━━━━━━━━━━━━━
📲 *மேலும் நேரலை மண்டி நிலவரங்களை உடனுக்குடன் அறிய நம்ம பூமி 360 பயன்படுத்தவும்!*`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://api.whatsapp.com/send?text=${encodedText}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
      <Head>
        <title>A-Z மொத்த மண்டி & AI சந்தை வழிகாட்டி | நம்ம பூமி 360</title>
      </Head>

      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-3 pt-4">
          <div className="inline-block bg-blue-900/50 text-blue-400 border border-blue-500/30 text-xs px-4 py-1.5 rounded-full font-semibold">
            🌐 Google Search Grounding - 360° AI நேரலை மண்டி எஞ்சின்
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
            தமிழ்நாட்டின் A-Z மொத்த மண்டி & AI சந்தை வழிகாட்டி
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
            கூகுள் AI நேரலைத் தேடல் மூலம் 100% தற்போதைய மண்டி மொத்த விலை, சில்லறை விலை & லாரி அடக்க விலையைப் பெறுங்கள்! 🌾🚚
          </p>
        </header>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="bg-slate-900/90 p-6 md:p-8 rounded-3xl shadow-2xl space-y-6 border border-slate-800 backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                1. தேவைப்படும் பொருள் (Goods Name) 📦
              </label>
              <input
                type="text"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm font-medium"
                placeholder="எ.கா: ponni arisi, manjal"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                2. மாவட்டம் (District) 📍
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                3. உத்தேச அளவு (Qty/Tons) ⚖️
              </label>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-blue-500/20 text-base tracking-wide flex items-center justify-center space-x-2 cursor-pointer"
          >
            {loading ? (
              <span>⏳ 🌐 கூகுள் AI நேரலைத் தரவை இணையத்தில் தேடுகிறது...</span>
            ) : (
              <span>🔍 360° AI மண்டி அறிக்கை பெறுக</span>
            )}
          </button>
        </form>

        {/* Dynamic AI Report Display */}
        {report && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-slate-900 p-6 md:p-8 rounded-3xl border border-blue-500/30 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-2xl font-bold text-blue-400 flex items-center gap-2 flex-wrap">
                    <span>✨ 360° AI நேரலை சந்தை அறிக்கை:</span>
                    <span className="text-yellow-400">{product}</span>
                  </h2>
                  <span className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full w-fit font-medium inline-block mt-2">
                    🌐 Google Search Live Grounded
                  </span>
                </div>

                {/* WhatsApp Share Button */}
                <button
                  onClick={shareToWhatsApp}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm shrink-0 cursor-pointer"
                >
                  <span>📲 WhatsApp-ல் பகிர்க</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
                  <h3 className="text-base font-semibold text-blue-300 flex items-center gap-2">
                    🏭 1. மண்டி மொத்த விற்பனை விலை (Wholesale)
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{report.priceRange}</p>
                </div>

                <div className="bg-slate-950 p-5 rounded-2xl border border-amber-500/30 bg-amber-950/10 space-y-2">
                  <h3 className="text-base font-semibold text-amber-400 flex items-center gap-2">
                    🏪 2. ஊர் சில்லறை கடை விலை (Retail Price)
                  </h3>
                  <p className="text-amber-100 text-sm leading-relaxed font-medium">{report.retailPrice}</p>
                </div>

                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
                  <h3 className="text-base font-semibold text-blue-300 flex items-center gap-2">
                    📍 3. முதன்மை உற்பத்தி & விற்பனை மையங்கள்
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{report.topHubs}</p>
                </div>

                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
                  <h3 className="text-base font-semibold text-blue-300 flex items-center gap-2">
                    🚚 4. லாரி வாடகை & ஏற்ற இறக்க கூலி
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{report.logistics}</p>
                </div>

                <div className="bg-slate-950 p-5 rounded-2xl border border-emerald-500/40 bg-emerald-950/20 space-y-2 md:col-span-2">
                  <h3 className="text-base font-semibold text-emerald-400 flex items-center gap-2">
                    🎯 5. உத்தேச மொத்த அடக்க விலை (Final Landed Cost per kg)
                  </h3>
                  <p className="text-slate-200 text-sm leading-relaxed font-medium">{report.landedCost}</p>
                </div>

                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2 md:col-span-2">
                  <h3 className="text-base font-semibold text-blue-300 flex items-center gap-2">
                    📄 6. GST & ஆவண வழிகாட்டுதல்
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{report.gstTip}</p>
                </div>
              </div>

              {report.smartTip && (
                <div className="bg-blue-950/40 p-4 rounded-2xl border border-blue-500/20 text-blue-200 text-sm flex items-start gap-3">
                  <span className="text-xl">💡</span>
                  <div>
                    <strong className="text-blue-300">Smart Buying Tip:</strong> {report.smartTip}
                  </div>
                </div>
              )}
            </div>

            {/* Price Comparison Table */}
            {report.priceComparison && report.priceComparison.length > 0 && (
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4">
                <h3 className="text-lg font-bold text-blue-400 flex items-center gap-2">
                  📊 முன்னணி மண்டிகளின் நேரலை விலை ஒப்பீடு
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 bg-slate-950/50">
                        <th className="p-3.5 rounded-l-xl">மண்டி / உற்பத்தி மையம்</th>
                        <th className="p-3.5">தோராய மொத்த விலை</th>
                        <th className="p-3.5 rounded-r-xl">பொருளின் தரம் (Quality)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {report.priceComparison.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-950/40 transition-colors">
                          <td className="p-3.5 font-medium text-slate-200">{item.hub}</td>
                          <td className="p-3.5 text-emerald-400 font-semibold">{item.price}</td>
                          <td className="p-3.5 text-slate-400">{item.quality}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
