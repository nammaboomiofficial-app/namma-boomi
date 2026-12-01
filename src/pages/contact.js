import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 sm:p-12">
      <Head>
        <title>தொடர்பு கொள்ள (Contact Us) | நம்ம பூமி 360°</title>
        <meta name="description" content="நம்ம பூமி 360° வாடிக்கையாளர் சேவை மற்றும் தாலுகா பார்ட்னர் தொடர்பு விவரங்கள்." />
      </Head>
      <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
        <Link href="/" className="text-xs text-amber-400 hover:underline">← முகப்புப் பக்கம் செல்ல</Link>
        <h1 className="text-2xl font-extrabold text-emerald-400">தொடர்பு கொள்ள (Contact Us)</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          நம்ம பூமி 360° சேவைகள், தாலுகா பார்ட்னர் வாய்ப்புகள் மற்றும் விளம்பரத் தொடர்புகளுக்கு எங்களை அணுகவும்:
        </p>
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 text-sm">
          <p>🏢 <strong>நிறுவனம்:</strong> நம்ம பூமி 360° (நம்ம பூமி டிஜிட்டல் குழுமம்)</p>
          <p>👤 <strong>நிர்வாகம்:</strong> S. உதயகுமார்</p>
          <p>📍 <strong>முகவரி:</strong> காஞ்சிபுரம் மாவட்டம், தமிழ்நாடு - 603202</p>
          <p>📧 <strong>மின்னஞ்சல் (Email):</strong> <a href="mailto:nammaboomiofficial@gmail.com" className="text-amber-400 underline">nammaboomiofficial@gmail.com</a></p>
          <p>🌐 <strong>இணையதளம்:</strong> https://nammaboomi360.com</p>
        </div>
      </div>
    </div>
  );
}