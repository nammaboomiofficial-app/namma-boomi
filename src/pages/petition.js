import React from 'react';
import PetitionModule from '../components/PetitionModule';

export default function PetitionPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900">A to Z மனுக்கள் & NOC மையம்</h1>
        <p className="text-slate-600 mt-2">உங்கள் தேவையைத் தேர்ந்தெடுத்து மனுவை உருவாக்குங்கள்</p>
      </div>
      
      {/* ஏற்கனவே உள்ள மனு டிசைனை இங்கே அழைக்கிறோம் */}
      <PetitionModule />
      
    </div>
  );
}
