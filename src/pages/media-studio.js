import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import MediaPromoStudio from '../components/MediaPromoStudio';

export default function MediaStudioPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* AI Hub-க்குத் திரும்பும் பட்டன் */}
        <Link 
          href="/ai-hub" 
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-sm transition"
        >
          <ArrowLeft className="w-4 h-4" /> AI சூப்பர் ஸ்டுடியோவிற்குத் திரும்ப
        </Link>

        {/* 570 வரிகள் கொண்ட 5-இன்-1 Universal AI மீடியா ஸ்டுடியோ */}
        <MediaPromoStudio />

      </div>
    </div>
  );
}