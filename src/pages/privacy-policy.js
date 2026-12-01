import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 sm:p-12">
      <Head>
        <title>தனியுரிமைக் கொள்கை (Privacy Policy) | நம்ம பூமி 360°</title>
        <meta name="description" content="நம்ம பூமி 360° தனியுரிமைக் கொள்கை, DPDP சட்டம் 2023 மற்றும் Google AdSense குக்கீ விவரங்கள்." />
      </Head>
      <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
        <Link href="/" className="text-xs text-amber-400 hover:underline">← முகப்புப் பக்கம் செல்ல</Link>
        <h1 className="text-2xl font-extrabold text-emerald-400">தனியுரிமைக் கொள்கை (Privacy Policy)</h1>
        <p className="text-xs text-slate-400">கடைசியாகப் புதுப்பிக்கப்பட்டது: டிசம்பர் 2026</p>
        <p className="text-sm leading-relaxed text-slate-300">
          நம்ம பூமி 360° (<strong>nammaboomi360.com</strong>) பயனர்களின் தனியுரிமையை முழுமையாக மதிக்கிறது. இந்திய டிஜிட்டல் தனிநபர் தரவு பாதுகாப்புச் சட்டத்திற்கு (DPDP Act 2023) உட்பட்டு உங்கள் விவரங்கள் பாதுகாக்கப்படுகின்றன.
        </p>
        <h2 className="text-base font-bold text-white pt-2">1. நாங்கள் சேகரிக்கும் தகவல்கள்</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          பயனர்களின் வெளிப்படையான சம்மதத்துடன் மட்டுமே பெயர், மாவட்டம் மற்றும் WhatsApp எண் ஆகியவை சேவை அறிவிப்புகளுக்காகப் பெறப்படுகின்றன. உங்கள் தகவல்கள் எந்த மூன்றாம் தரப்பு நிறுவனங்களுக்கும் விற்கப்பட மாட்டாது.
        </p>
        <h2 className="text-base font-bold text-white pt-2">2. Google AdSense & Cookies</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          எங்கள் இணையதளத்தில் விளம்பரங்களைக் காட்ட Google AdSense போன்ற மூன்றாம் தரப்பு விளம்பர நிறுவனங்கள் குக்கீகளைப் (Cookies) பயன்படுத்தலாம். பயனர்கள் தங்கள் முந்தைய இணையதள வருகைகளின் அடிப்படையில் பொருத்தமான விளம்பரங்களைக் காண இது உதவுகிறது. பயனர்கள் தங்கள் Google Ads Settings மூலம் இதை எப்போது வேண்டுமானாலும் மாற்றிக்கொள்ளலாம்.
        </p>
        <h2 className="text-base font-bold text-white pt-2">3. தொடர்பு கொள்ள</h2>
        <p className="text-sm text-slate-300">
          உங்கள் தரவுகள் தொடர்பான சந்தேகங்களுக்கு <strong>nammaboomiofficial@gmail.com</strong> என்ற மின்னஞ்சலில் தொடர்பு கொள்ளலாம்.
        </p>
      </div>
    </div>
  );
}