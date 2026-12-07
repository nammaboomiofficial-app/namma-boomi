import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Sparkles, CheckCircle2, MapPin, Briefcase, Phone, User, ArrowLeft, ShieldCheck } from 'lucide-react';

const TN_DISTRICTS_TALUKS = {
  Ariyalur: ['Ariyalur', 'Sendurai', 'Udayarpalayam', 'Andimadam'],
  Chengalpattu: ['Chengalpattu', 'Thiruporur', 'Tirukalukundram', 'Madurantakam', 'Cheyyur', 'Vandalur', 'Tambaram', 'Pallavaram'],
  Chennai: ['Alandur', 'Ambattur', 'Aminjikarai', 'Ayanavaram', 'Egmore', 'Guindy', 'Madhavaram', 'Maduravoyal', 'Mambalam', 'Mylapore', 'Perambur', 'Purasawalkam', 'Sholinganallur', 'Tiruvottiyur', 'Tondiarpet', 'Velachery'],
  Coimbatore: ['Coimbatore North', 'Coimbatore South', 'Pollachi', 'Valparai', 'Mettupalayam', 'Sulur', 'Annur', 'Kinathukadavu', 'Madukkarai', 'Perur'],
  Cuddalore: ['Cuddalore', 'Chidambaram', 'Panruti', 'Kurinjipadi', 'Bhuvanagiri', 'Kattumannarkoil', 'Tittakudi', 'Veppur', 'Virudhachalam', 'Srimushnam'],
  Dharmapuri: ['Dharmapuri', 'Harur', 'Pappireddipatti', 'Palacode', 'Pennagaram', 'Karimangalam', 'Nallampalli'],
  Dindigul: ['Dindigul East', 'Dindigul West', 'Palani', 'Kodaikanal', 'Oddanchatram', 'Athoor', 'Natham', 'Nilakottai', 'Vedasandur', 'Gujiliamparai'],
  Erode: ['Erode', 'Gobichettipalayam', 'Bhavani', 'Perundurai', 'Sathyamangalam', 'Anthiyur', 'Kodumudi', 'Modakurichi', 'Nambiyur', 'Thalavadi'],
  Kallakurichi: ['Kallakurichi', 'Chinnasalem', 'Kalvarayan Hills', 'Sankarapuram', 'Tirukoilur', 'Ulundurpet'],
  Kancheepuram: ['Kancheepuram', 'Sriperumbudur', 'Uthiramerur', 'Walajabad', 'Kundrathur'],
  Kanniyakumari: ['Agastheeswaram', 'Thovalai', 'Kalkulam', 'Vilavancode', 'Killiyoor', 'Thiruvattar'],
  Karur: ['Karur', 'Kulithalai', 'Aravakurichi', 'Kadavur', 'Krishnarayapuram', 'Manmangalam', 'Pugalur'],
  Krishnagiri: ['Krishnagiri', 'Hosur', 'Denkanikottai', 'Pochampalli', 'Uthangarai', 'Bargur', 'Shoolagiri', 'Anchetty'],
  Madurai: ['Madurai North', 'Madurai South', 'Madurai East', 'Madurai West', 'Melur', 'Thirumangalam', 'Usilampatti', 'Vadipatti', 'Peraiyur', 'Kallikudi'],
  Mayiladuthurai: ['Mayiladuthurai', 'Sirkazhi', 'Tarangambadi', 'Kuthalam'],
  Nagapattinam: ['Nagapattinam', 'Kilvelur', 'Thirukkuvalai', 'Vedaranyam'],
  Namakkal: ['Namakkal', 'Tiruchengode', 'Rasipuram', 'Paramathi Velur', 'Kumarapalayam', 'Mohanur', 'Kolli Hills', 'Sendamangalam'],
  Nilgiris: ['Udhagamandalam', 'Coonoor', 'Gudalur', 'Kotagiri', 'Kundah', 'Pandalur'],
  Perambalur: ['Perambalur', 'Kunnam', 'Alathur', 'Veppanthattai'],
  Pudukkottai: ['Pudukkottai', 'Alangudi', 'Aranthangi', 'Avadaiyarkoil', 'Gandarvakottai', 'Illuppur', 'Karambakudi', 'Kulathur', 'Manamelkudi', 'Ponnamaravathi', 'Thirumayam', 'Viralimalai'],
  Ramanathapuram: ['Ramanathapuram', 'Paramakudi', 'Rameswaram', 'Kilakarai', 'Mudukulathur', 'Kadaladi', 'Kamuthi', 'Rajasingamangalam', 'Tiruvadanai'],
  Ranipet: ['Ranipet', 'Arakkonam', 'Arcot', 'Nemili', 'Sholinghur', 'Walajah'],
  Salem: ['Salem', 'Salem South', 'Salem West', 'Attur', 'Mettur', 'Omalur', 'Sankari', 'Edappadi', 'Gangavalli', 'Valapady', 'Yercaud', 'Kadaiyampatti', 'Pethanaickenpalayam'],
  Sivaganga: ['Sivaganga', 'Karaikudi', 'Devakottai', 'Manamadurai', 'Ilayangudi', 'Kalayarkoil', 'Singampunari', 'Tiruppathur'],
  Tenkasi: ['Tenkasi', 'Sankarankovil', 'Shencottai', 'Alangulam', 'Kadayanallur', 'Veerakeralampudur', 'Tiruvengadam', 'Sivagiri'],
  Thanjavur: ['Thanjavur', 'Kumbakonam', 'Pattukkottai', 'Orathanadu', 'Thiruvaiyaru', 'Papanasam', 'Peravurani', 'Budalur', 'Thiruvidaimarudur'],
  Theni: ['Theni', 'Periyakulam', 'Uthamapalayam', 'Bodinayakanur', 'Andipatti'],
  Thoothukudi: ['Thoothukudi', 'Tiruchendur', 'Kovilpatti', 'Srivaikuntam', 'Ottapidaram', 'Vilathikulam', 'Kayathar', 'Eral', 'Ettayapuram', 'Sathankulam'],
  Tiruchirappalli: ['Tiruchirappalli West', 'Tiruchirappalli East', 'Srirangam', 'Lalgudi', 'Manachanallur', 'Manapparai', 'Musiri', 'Thuraiyur', 'Marungapuri', 'Thottiyam', 'Srirangam North'],
  Tirunelveli: ['Tirunelveli', 'Palayamkottai', 'Ambasamudram', 'Cheranmahadevi', 'Nanguneri', 'Radhapuram', 'Tisayanvilai', 'Manur'],
  Tirupathur: ['Tirupathur', 'Ambur', 'Vaniyambadi', 'Natrampalli'],
  Tiruppur: ['Tiruppur North', 'Tiruppur South', 'Avinashi', 'Dharapuram', 'Kangeyam', 'Palladam', 'Udumalaipettai', 'Madathukulam', 'Uthukuli'],
  Tiruvallur: ['Tiruvallur', 'Avadi', 'Poonamallee', 'Ambattur (West)', 'Gummidipoondi', 'Ponneri', 'Tiruttani', 'Pallipattu', 'Uthukottai', 'R.K. Pet'],
  Tiruvannamalai: ['Tiruvannamalai', 'Arni', 'Cheyyar', 'Polur', 'Chengam', 'Vandavasi', 'Kalasapakkam', 'Kilpennathur', 'Thanipadi', 'Thandarampattu', 'Jamunamarathur', 'Chetpet'],
  Tiruvarur: ['Tiruvarur', 'Mannargudi', 'Nannilam', 'Thiruthuraipoondi', 'Kodavasal', 'Koothanallur', 'Needamangalam', 'Valangaiman'],
  Vellore: ['Vellore', 'Katpadi', 'Gudiyatham', 'Pernambut', 'Anaicut', 'K.V. Kuppam'],
  Villupuram: ['Villupuram', 'Tindivanam', 'Vikravandi', 'Gingee', 'Vanur', 'Marakkanam', 'Melmalayanur', 'Kandachipuram', 'Thiruvennainallur'],
  Virudhunagar: ['Virudhunagar', 'Sivakasi', 'Rajapalayam', 'Srivilliputtur', 'Aruppukkottai', 'Sattur', 'Kariapatti', 'Tiruchuli', 'Watrap', 'Vembakottai'],
};

const DISTRICT_LIST = Object.keys(TN_DISTRICTS_TALUKS).sort();
const LEGAL_TERMS_VERSION = 'v1.0-2026';

export default function PartnerApplyPage() {
  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    district: '',
    taluk: '',
    occupation: '',
    notes: '',
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const availableTaluks = form.district ? TN_DISTRICTS_TALUKS[form.district] || [] : [];

  const handleDistrictChange = (e) => {
    const selectedDistrict = e.target.value;
    setForm((prev) => ({
      ...prev,
      district: selectedDistrict,
      taluk: '',
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const digitsOnly = form.whatsapp.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setErrorMsg('சரியான 10 இலக்க WhatsApp / மொபைல் எண்ணை உள்ளிடவும்.');
      return;
    }

    if (!termsAccepted) {
      setErrorMsg('விண்ணப்பத்தைச் சமர்ப்பிக்க சட்டப்பூர்வ விதிமுறைகள் மற்றும் நிபந்தனைகளை ஏற்றுக்கொள்ளவும்.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const nowIso = new Date().toISOString();
      const res = await fetch('/api/submit-partner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          whatsapp: digitsOnly.slice(-10),
          offerType: 'Founding Taluk Partner (₹2,999 | 75% Month 1 / 50% Recurring)',
          submittedAt: nowIso,
          termsAccepted: true,
          termsAcceptedAt: nowIso,
          termsVersion: LEGAL_TERMS_VERSION,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.message || 'விண்ணப்பத்தை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.');
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg('இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.');
    }
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-8 px-4 sm:px-6">
      <Head>
        <title>Founding Taluk Partner விண்ணப்பம் - நம்ம பூமி 360</title>
        <meta
          name="description"
          content="தமிழ்நாட்டின் 38 மாவட்டங்கள் மற்றும் தாலுகாக்களுக்கான Founding Taluk Partner விண்ணப்பம். முதல் மாதம் 75% மற்றும் இரண்டாம் மாதம் முதல் 50% வருமானப் பங்கு."
        />
      </Head>

      <div className="max-w-2xl mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-emerald-400 transition"
        >
          <ArrowLeft className="w-4 h-4" /> முகப்புப் பக்கத்திற்குச் செல்ல
        </Link>

        {/* Hero Offer Banner */}
        <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-amber-950/40 border border-emerald-500/30 rounded-2xl p-5 sm:p-6 shadow-xl space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> Founding உரிமம்: ₹2,999 • 1-ஆம் மாதம் 75% பங்கு
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
            Founding Taluk Partner – 38 மாவட்ட விண்ணப்பம்
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            உங்கள் தாலுகாவில் உள்ள உள்ளூர் வணிகங்கள், ரியல் எஸ்டேட் மற்றும் சேவை விளம்பரங்களை இணைத்து, முதல் மாதத்திலேயே{' '}
            <span className="text-emerald-300 font-bold">75%</span> மற்றும் இரண்டாம் மாதம் முதல்{' '}
            <span className="text-amber-300 font-bold">50%</span> தொடர் வருமானப் பங்கைப் பெறுங்கள். ஒவ்வொரு தாலுகாவுக்கும் தகுதி அடிப்படையில் Exclusive வாய்ப்பு வழங்கப்படும்.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <p className="font-bold text-emerald-400">1-ஆம் மாதம்: 75% பங்கு</p>
              <p className="text-slate-400 mt-0.5">2-வது மாதம் முதல் 50% தொடர் பங்கு</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <p className="font-bold text-amber-300">Founding உரிமம்: ₹2,999</p>
              <p className="text-slate-400 mt-0.5">தாலுகா அடையாளம் & வழிகாட்டுதல்</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <p className="font-bold text-indigo-300">Partner ID & QR</p>
              <p className="text-slate-400 mt-0.5">அதிகாரப்பூர்வ போர்ட்டல் & ID கார்டு</p>
            </div>
          </div>
        </div>

        {/* Form or Success Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-2xl">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
              <h2 className="text-lg sm:text-xl font-extrabold text-amber-300">
                விண்ணப்பம் வெற்றிகரமாகப் பதிவானது!
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                நன்றி <span className="font-bold text-white">{form.name}</span>! உங்கள்{' '}
                <span className="text-emerald-400 font-semibold">
                  {form.district} – {form.taluk}
                </span>{' '}
                தாலுகா பார்ட்னர் விண்ணப்பம் மற்றும் சட்ட விதிமுறை ஒப்புதல் ({LEGAL_TERMS_VERSION}) பெறப்பட்டது. பரிசீலனைக்குப் பிறகு விரைவில் தொடர்பு கொள்வோம்.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href="/partner-portal"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl transition"
                >
                  பார்ட்னர் போர்ட்டலுக்குச் செல்ல
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setTermsAccepted(false);
                    setForm({
                      name: '',
                      whatsapp: '',
                      district: '',
                      taluk: '',
                      occupation: '',
                      notes: '',
                    });
                  }}
                  className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  மற்றொரு விண்ணப்பம் பதிவு செய்க
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-base font-extrabold text-amber-300">பார்ட்னர் விண்ணப்பப் படிவம்</h2>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-300 mb-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-400" /> முழுப் பெயர் *
                </label>
                <input
                  type="text"
                  required
                  placeholder="உங்கள் பெயரை உள்ளிடவும்"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-300 mb-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp / மொபைல் எண் *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10 இலக்க மொபைல் எண்"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-300 mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" /> மாவட்டம் (38 மாவட்டங்கள்) *
                  </label>
                  <select
                    required
                    value={form.district}
                    onChange={handleDistrictChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="">மாவட்டத்தைத் தேர்ந்தெடுக்கவும்</option>
                    {DISTRICT_LIST.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-300 mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" /> தாலுகா *
                  </label>
                  <select
                    required
                    disabled={!form.district}
                    value={form.taluk}
                    onChange={(e) => setForm({ ...form, taluk: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                  >
                    <option value="">
                      {form.district ? 'தாலுகாவைத் தேர்ந்தெடுக்கவும்' : 'முதலில் மாவட்டத்தைத் தேர்ந்தெடுக்கவும்'}
                    </option>
                    {availableTaluks.map((tlk) => (
                      <option key={tlk} value={tlk}>
                        {tlk}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-300 mb-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-400" /> தற்போதைய தொழில் / அனுபவம் *
                </label>
                <input
                  type="text"
                  required
                  placeholder="உதாரணம்: Real Estate, Sales/Marketing, Civil/Business, Self-employed"
                  value={form.occupation}
                  onChange={(e) => setForm({ ...form, occupation: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  கூடுதல் குறிப்பு (விரும்பினால்)
                </label>
                <textarea
                  rows={2}
                  placeholder="உங்கள் தாலுகாவில் உள்ள தொடர்புகள் அல்லது அனுபவம் குறித்துச் சுருக்கமாக..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* சட்டப்பூர்வ விதிமுறைகள் & நிபந்தனைகள் பெட்டி */}
              <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-4 space-y-2.5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    நம்ம பூமி 360 — தாலுகா பார்ட்னர் சட்ட விதிமுறைகள் ({LEGAL_TERMS_VERSION})
                  </span>
                </div>

                <div className="h-44 overflow-y-auto pr-2 space-y-2.5 text-[11px] text-slate-300 leading-relaxed">
                  <p>
                    <strong className="text-white">1. சுயாதீன வணிகப் பிரதிநிதி (Indian Contract Act, 1872):</strong> தாலுகா பார்ட்னர் நம்ம பூமி 360 நிறுவனத்தின் சுயாதீன வணிகப் பிரதிநிதி (Independent Channel Partner) மட்டுமே. இது வேலைவாய்ப்பு அல்லது கூட்டுப் பங்குதாரர் ஒப்பந்தம் அல்ல.
                  </p>
                  <p>
                    <strong className="text-white">2. தாலுகா வரம்பு (Territory Lock):</strong> ஒதுக்கப்பட்ட குறிப்பிட்ட மாவட்டம் மற்றும் தாலுகா எல்லையிற்குள் மட்டுமே விளம்பரங்களைச் சேகரிக்கவும் பதிவிடவும் அனுமதி உண்டு.
                  </p>
                  <p>
                    <strong className="text-white">3. விளம்பர உள்ளடக்கம் & சட்டப் பொறுப்பு (IT Act 2000 Sec 79):</strong> பார்ட்னர் பதிவிடும் அனைத்து நிலம், சொத்து மற்றும் வணிக விளம்பரங்களின் உண்மைத்தன்மை மற்றும் ஆவணச் சரிபார்ப்புக்குப் பார்ட்னரே முழுப் பொறுப்பாவார். போலி ஆவணங்கள், ஆக்கிரமிப்பு/புறம்போக்கு நிலங்கள் மற்றும் மோசடித் திட்டங்கள் முற்றிலும் தடைசெய்யப்பட்டுள்ளன.
                  </p>
                  <p>
                    <strong className="text-white">4. இழப்பீட்டுப் பாதுகாப்பு (Indemnity Clause):</strong> பார்ட்னர் பதிவிட்ட தவறான விளம்பரம் அல்லது சட்ட விதிமீறல் காரணமாக நிறுவனத்திற்கு ஏற்படும் அனைத்துச் சட்டச் செலவுகளையும் இழப்பீடுகளையும் பார்ட்னரே முழுமையாக ஏற்க வேண்டும்.
                  </p>
                  <p>
                    <strong className="text-white">5. கட்டணம் & வருவாய் விதிமுறைகள்:</strong> Founding தாலுகா பார்ட்னர் உரிமக் கட்டணம் (₹2,999) திரும்பப் பெற முடியாதது. முதல் மாதம் 75% மற்றும் இரண்டாம் மாதம் முதல் 50% கமிஷன் விதிகள் அதிகாரப்பூர்வ விதிமுறைகளுக்கு உட்பட்டவை.
                  </p>
                  <p>
                    <strong className="text-white">6. தரவுப் பாதுகாப்பு (DPDP Act):</strong> வாடிக்கையாளர்களின் தனிப்பட்ட விவரங்களை மூன்றாம் நபர்களுக்கு விற்கவோ தவறாகப் பயன்படுத்தவோ கூடாது. போர்டல் Login விவரங்களை ரகசியமாகப் பாதுகாக்க வேண்டும்.
                  </p>
                  <p>
                    <strong className="text-white">7. அறிவுசார் சொத்துரிமை (IP Rights):</strong> நம்ம பூமி 360 லோகோ, மென்பொருள் மற்றும் ID Card ஆகியவை நிறுவனத்தின் தனிப்பட்ட சொத்துக்களாகும்.
                  </p>
                  <p>
                    <strong className="text-white">8. கணக்கு ரத்து செய்யும் அதிகாரம் (Termination):</strong> விதிமுறை மீறல் அல்லது புகார்கள் நிரூபிக்கப்பட்டால் முன்னறிவிப்பின்றி பார்ட்னர் கணக்கை ரத்து செய்யும் முழு அதிகாரம் நிர்வாகத்திற்கு உண்டு.
                  </p>
                  <p>
                    <strong className="text-white">9. சட்ட வரம்பு (Jurisdiction):</strong> இந்த ஒப்பந்தம் இந்தியச் சட்டங்களுக்கு உட்பட்டது; அனைத்துச் சட்ட நடவடிக்கைகளும் தமிழ்நாடு நீதிமன்றங்களின் அதிகார வரம்பிற்கு மட்டுமே உட்பட்டதாகும்.
                  </p>
                </div>

                <label className="flex items-start gap-2.5 pt-2 border-t border-slate-800 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-emerald-500 rounded cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] font-semibold text-emerald-300 leading-snug">
                    மேற்கண்ட 9 சட்டப்பூர்வ விதிமுறைகள் மற்றும் நிபந்தனைகளை முழுமையாகப் படித்துப் புரிந்துகொண்டு, IT Act 2000 (பிரிவு 10A) படி டிஜிட்டல் முறையில் ஏற்றுக்கொள்கிறேன். *
                  </span>
                </label>
              </div>

              {errorMsg && <p className="text-xs text-red-400 font-semibold">{errorMsg}</p>}

              <button
                type="submit"
                disabled={submitting || !termsAccepted}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm py-3 rounded-xl transition cursor-pointer disabled:opacity-50"
              >
                {submitting ? 'சமர்ப்பிக்கப்படுகிறது...' : '✓ விதிமுறைகளை ஏற்று Founding Partner விண்ணப்பத்தை அனுப்பு'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}