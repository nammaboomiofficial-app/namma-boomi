import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 sm:p-12">
      <Head>
        <title>எங்களைப் பற்றி (About Us) | நம்ம பூமி 360°</title>
        <meta name="description" content="தமிழ்நாட்டின் 38 மாவட்ட மக்களுக்கான நில ஆவணங்கள், விவசாயம், வங்கி கடன் DPR மற்றும் தொழில் வழிகாட்டி தளம் - நம்ம பூமி 360°." />
      </Head>
      <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
        <Link href="/" className="text-xs text-amber-400 hover:underline">← முகப்புப் பக்கம் செல்ல</Link>
        <h1 className="text-2xl font-extrabold text-amber-400">நம்ம பூமி 360° — எங்களைப் பற்றி (About Us)</h1>
        <p className="text-sm leading-relaxed text-slate-300">
          தமிழ்நாட்டின் 38 மாவட்ட மக்களும் நில ஆவணங்கள், விவசாய மண்டி விலைகள், அரசு நலத்திட்டங்கள், வங்கி கடன் திட்ட அறிக்கைகள் (DPR), பத்திரப்பதிவு வழிகாட்டல்கள் மற்றும் வேலைவாய்ப்புத் தகவல்களை ஒரே இடத்தில் எளிய தமிழில் பெற வேண்டும் என்ற நோக்கில் உருவாக்கப்பட்ட ஒருங்கிணைந்த டிஜிட்டல் தளமே <strong>நம்ம பூமி 360° (Namma Bhoomi 360°)</strong>.
        </p>
        <h2 className="text-lg font-bold text-emerald-400 pt-2">எங்கள் முக்கியச் சேவைகள்</h2>
        <ul className="list-disc pl-5 text-sm space-y-1.5 text-slate-300">
          <li>நிலம் மற்றும் பத்திரப்பதிவு ஆவண சரிபார்ப்பு வழிகாட்டுதல் (EC, பட்டா, சிட்டா).</li>
          <li>சிறு, குறு தொழில்களுக்கான வங்கி கடன் திட்ட அறிக்கை (DPR) மற்றும் அரசு மானியத் தகவல்கள்.</li>
          <li>விவசாயிகளுக்கான தினசரி மண்டி விலைகள் மற்றும் வேளாண் வழிகாட்டல்.</li>
          <li>இளைஞர்களுக்கான ATS Resume தயாரிப்பு மற்றும் தொழில் முனைவோர் ஆலோசனைகள்.</li>
        </ul>
        <p className="text-xs text-slate-400 pt-4 border-t border-slate-800">
          📍 தலைமையகம்: காஞ்சிபுரம் மாவட்டம், தமிழ்நாடு • நிர்வாகம்: S. உதயகுமார் (நம்ம பூமி டிஜிட்டல் குழுமம்).
        </p>
      </div>
    </div>
  );
}