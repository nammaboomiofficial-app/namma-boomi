import React from 'react';

export default function SimpleAdCreator() {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200 mt-4">
      <h2 className="text-lg font-bold text-center mb-5 text-emerald-800">
        உங்கள் விளம்பரத்தை உருவாக்கவும்
      </h2>
      
      <div className="grid grid-cols-1 gap-4">
        {/* வீடியோ விளம்பரம் */}
        <button className="flex items-center p-4 bg-red-50 border-2 border-red-200 rounded-xl hover:bg-red-100 transition w-full text-left shadow-sm">
          <span className="text-4xl mr-4">🎬</span>
          <div>
            <h3 className="text-lg font-extrabold text-red-700">வீடியோ விளம்பரம்</h3>
            <p className="text-xs text-red-600 mt-1 font-medium">15 செகண்ட் வீடியோ (கேலரியில் இருந்து)</p>
          </div>
        </button>

        {/* ஆடியோ விளம்பரம் */}
        <button className="flex items-center p-4 bg-blue-50 border-2 border-blue-200 rounded-xl hover:bg-blue-100 transition w-full text-left shadow-sm">
          <span className="text-4xl mr-4">🎤</span>
          <div>
            <h3 className="text-lg font-extrabold text-blue-700">குரல் பதிவு (வாய்ஸ்)</h3>
            <p className="text-xs text-blue-600 mt-1 font-medium">உங்கள் சொந்தக் குரலில் சலுகைகள்</p>
          </div>
        </button>

        {/* புகைப்பட விளம்பரம் */}
        <button className="flex items-center p-4 bg-purple-50 border-2 border-purple-200 rounded-xl hover:bg-purple-100 transition w-full text-left shadow-sm">
          <span className="text-4xl mr-4">🖼️</span>
          <div>
            <h3 className="text-lg font-extrabold text-purple-700">புகைப்பட விளம்பரம்</h3>
            <p className="text-xs text-purple-600 mt-1 font-medium">கடை / பொருட்களின் புகைப்படம்</p>
          </div>
        </button>
      </div>
    </div>
  );
}