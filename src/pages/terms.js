import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 sm:p-12">
      <Head>
        <title>விதிமுறைகள் & நிபந்தனைகள் (Terms & Conditions) | நம்ம பூமி 360°</title>
        <meta name="description" content="நம்ம பூமி 360° பயன்பாட்டு விதிமுறைகள் மற்றும் பொறுப்புத் துறப்பு (Disclaimer)." />
      </Head>
      <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
        <Link href="/" className="text-xs text-amber-400 hover:underline">← முகப்புப் பக்கம் செல்ல</Link>
        <h1 className="text-2xl font-extrabold text-amber-300">விதிமுறைகள் & பொறுப்புத் துறப்பு (Terms & Disclaimer)</h1>
        <p className="text-sm leading-relaxed text-slate-300">
          <strong>1. அரசுத் தளம் அல்ல:</strong> நம்ம பூமி 360° ஒரு தனியார் தகவல் மற்றும் AI வழிகாட்டி தளம் மட்டுமே; இது தமிழ்நாடு அல்லது இந்திய அரசின் அதிகாரப்பூர்வ இணையதளம் அல்ல.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          <strong>2. அதிகாரப்பூர்வ சரிபார்ப்பு:</strong> பட்டா, சிட்டா, EC, வங்கி கடன் மற்றும் அரசு நலத்திட்ட விண்ணப்பங்களுக்கு அந்தந்த அரசு இணையதளங்களின் (eservices.tn.gov.in, tnreginet.gov.in) தகவல்களே இறுதியானவை.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          <strong>3. சேவைக் கட்டணங்கள்:</strong> அறிமுகச் சலுகை காலத்திற்குப் பிறகு, பிரத்யேக ஆவண சரிபார்ப்பு, DPR தயாரிப்பு மற்றும் தொழில் ஆலோசனைச் சேவைகளுக்கு நிர்ணயிக்கப்பட்ட கட்டணங்கள் பொருந்தும்.
        </p>
      </div>
    </div>
  );
}