import React, { useState } from 'react';

export default function SimpleAdCreator() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  
  // 📝 வாடிக்கையாளர் முழு விவரங்களைச் சேமிக்க புதிய ஸ்விட்ச்கள்
  const [ownerName, setOwnerName] = useState('');
  const [shopName, setShopName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [village, setVillage] = useState('');
  const [taluk, setTaluk] = useState('');
  const [district, setDistrict] = useState('');

  const handleVideoSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedVideo(file);
    }
  };

  // பாப்-அப் மூடும்போது பழைய டேட்டாவை அழிக்க
  const resetForm = () => {
    setIsVideoModalOpen(false);
    setSelectedVideo(null);
    setOwnerName('');
    setShopName('');
    setMobileNumber('');
    setWhatsappNumber('');
    setVillage('');
    setTaluk('');
    setDistrict('');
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
          <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl animate-fade-in-up max-h-[90vh] overflow-y-auto">
            <button 
              onClick={resetForm}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 font-bold text-2xl"
            >
              ✕
            </button>
            
            <h3 className="text-xl font-bold text-center text-red-700 mb-2">🎬 வீடியோ விளம்பரம்</h3>
            
            {!selectedVideo ? (
              <>
                <p className="text-sm text-center text-gray-600 mb-6">
                  உங்கள் கடையின் 15 செகண்ட் வீடியோவை இங்கே அப்லோட் செய்யவும்.
                </p>
                <label className="w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition shadow-md block text-center cursor-pointer">
                  கேலரியைத் திறக்க
                  <input 
                    type="file" 
                    accept="video/*" 
                    className="hidden" 
                    onChange={handleVideoSelect}
                  />
                </label>
              </>
            ) : (
              <div className="mt-4">
                <p className="text-sm font-bold text-green-700 mb-1 text-center">✅ வீடியோ தயார்: {selectedVideo.name}</p>
                <p className="text-xs text-center text-gray-500 mb-4">விளம்பர மாடல்: <b>வீடியோ விளம்பரம்</b></p>
                
                {/* 📝 முழு விவரங்கள் கேட்கும் ஃபார்ம் */}
                <div className="space-y-3 mt-4 mb-6">
                  <input type="text" placeholder="உங்கள் பெயர்" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
                  <input type="text" placeholder="கடை / நிறுவனத்தின் பெயர்" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={shopName} onChange={(e) => setShopName(e.target.value)} />
                  
                  {/* இரண்டு நம்பர்களும் அருகருகே வர (flex) */}
                  <div className="flex gap-2">
                    <input type="tel" placeholder="மொபைல் நம்பர்" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} />
                    <input type="tel" placeholder="வாட்ஸ்அப் நம்பர்" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} />
                  </div>
                  
                  <input type="text" placeholder="ஊர் / கிராமம் / நகரம்" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={village} onChange={(e) => setVillage(e.target.value)} />
                  
                  {/* தாலுகா மற்றும் மாவட்டம் அருகருகே வர */}
                  <div className="flex gap-2">
                    <input type="text" placeholder="வட்டம் / தாலுகா" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={taluk} onChange={(e) => setTaluk(e.target.value)} />
                    <input type="text" placeholder="மாவட்டம்" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={district} onChange={(e) => setDistrict(e.target.value)} />
                  </div>
                </div>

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
