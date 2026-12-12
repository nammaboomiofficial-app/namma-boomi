import React, { useState } from 'react';

export default function SimpleAdCreator() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  // 1️⃣ வீடியோவை நினைவில் வைக்க ஒரு புதிய ஸ்விட்ச்
  const [selectedVideo, setSelectedVideo] = useState(null);

  // 2️⃣ வீடியோவைத் தேர்ந்தெடுக்கும்போது நடக்கும் செயல்
  const handleVideoSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedVideo(file);
    }
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200 mt-4">
      <h2 className="text-lg font-bold text-center mb-5 text-emerald-800">
        உங்கள் விளம்பரத்தை உருவாக்கவும்
      </h2>
      
      <div className="grid grid-cols-1 gap-4">
        {/* வீடியோ விளம்பரம் */}
        <button 
          onClick={() => setIsVideoModalOpen(true)}
          className="flex items-center p-4 bg-red-50 border-2 border-red-200 rounded-xl hover:bg-red-100 transition w-full text-left shadow-sm"
        >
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

      {/* 🎬 வீடியோ பாப்-அப் (Modal) */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl animate-fade-in-up">
            {/* மூடும் பட்டன் (Close) */}
            <button 
              onClick={() => {
                setIsVideoModalOpen(false);
                setSelectedVideo(null); // மூடும்போது தேர்ந்தெடுத்த வீடியோவை ரத்து செய்ய
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 font-bold text-2xl"
            >
              ✕
            </button>
            
            <h3 className="text-xl font-bold text-center text-red-700 mb-2">🎬 வீடியோ விளம்பரம்</h3>
            <p className="text-sm text-center text-gray-600 mb-6">
              உங்கள் கடையின் 15 செகண்ட் வீடியோவை இங்கே அப்லோட் செய்யவும்.
            </p>
            
            {/* 🪄 வீடியோ தேர்ந்தெடுக்கப்பட்டதா இல்லையா என்பதைப் பொறுத்து மாறும் பட்டன்கள் */}
            {!selectedVideo ? (
              <label className="w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition shadow-md block text-center cursor-pointer">
                கேலரியைத் திறக்க
                <input 
                  type="file" 
                  accept="video/*" 
                  className="hidden" 
                  onChange={handleVideoSelect}
                />
              </label>
            ) : (
              <div className="text-center bg-green-50 p-4 rounded-xl border border-green-200">
                <p className="text-sm font-bold text-green-700 mb-2">✅ வீடியோ தேர்ந்தெடுக்கப்பட்டது!</p>
                <p className="text-xs text-gray-600 mb-4">{selectedVideo.name}</p>
                <button className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition shadow-md">
                  விளம்பரத்தை வெளியிடு 🚀
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
