import React, { useState } from 'react';
import { supabase } from '../lib/supabase'; 

export default function SimpleAdCreator() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false); // புதிய ஸ்டேட்
  
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [shopPhoto, setShopPhoto] = useState(''); // புகைப்படத்திற்கான ஸ்டேட்
  
  // AI படத்திற்கான ஸ்டேட்கள்
  const [aiPrompt, setAiPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [ownerName, setOwnerName] = useState('');
  const [shopName, setShopName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [village, setVillage] = useState('');
  const [taluk, setTaluk] = useState('');
  const [district, setDistrict] = useState('');
  const [pincode, setPincode] = useState('');
  const [mapLocation, setMapLocation] = useState('');
  
  const [errorMessage, setErrorMessage] = useState('');

  const handleVideoSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedVideo(file);
      setErrorMessage(''); 
    }
  };

  // AI படம் உருவாக்கும் புதிய ஸ்மார்ட் ஃபங்ஷன் (Gemini + Pollinations)
  const generateAIImage = async () => {
    if (aiPrompt.trim() === "") {
      alert("தயவுசெய்து எப்படிப்பட்ட படம் வேண்டும் என்று பெட்டியில் எழுதுங்கள்!");
      return;
    }
    setIsGenerating(true); 
    
    try {
      let finalEnglishPrompt = aiPrompt;
      const geminiApiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

      // 1. Gemini மூலம் தமிழ்/தங்கிலீஷை ஆங்கிலமாக மாற்றுதல்
      if (geminiApiKey) {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Translate the following Tamil/Tanglish/English text into a descriptive English prompt for an AI image generator. Just give the English prompt, no extra words or explanations: "${aiPrompt}"`
              }]
            }]
          })
        });
        
        const data = await response.json();
        if (data.candidates && data.candidates[0].content.parts[0].text) {
           finalEnglishPrompt = data.candidates[0].content.parts[0].text.trim();
           console.log("Gemini Prompt:", finalEnglishPrompt); // சோதனைக்காக
        }
      } else {
        console.warn("Gemini API Key கிடைக்கவில்லை. நேரடியாகப் படம் வரையப்படுகிறது.");
      }

      // 2. AI படம் உருவாக்குதல் (Pollinations - Flux Model)
      const extraDetails = ", vibrant daytime roadside tea stall, colourful, highly detailed, 4k";
      const finalImagePrompt = finalEnglishPrompt + extraDetails;
      const randomSeed = Math.floor(Math.random() * 1000000); 
      const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(finalImagePrompt)}?width=1024&height=768&nologo=true&seed=${randomSeed}&model=flux`;
      
      setShopPhoto(imageUrl);
      
    } catch (error) {
      console.error("Image generation error:", error);
      alert("படம் உருவாக்குவதில் பிழை ஏற்பட்டுள்ளது. மீண்டும் முயற்சிக்கவும்.");
    } finally {
      setIsGenerating(false); 
    }
  };

  const resetForm = () => {
    setIsVideoModalOpen(false);
    setIsPhotoModalOpen(false);
    setSelectedVideo(null);
    setShopPhoto('');
    setAiPrompt('');
    setOwnerName('');
    setShopName('');
    setMobileNumber('');
    setWhatsappNumber('');
    setVillage('');
    setTaluk('');
    setDistrict('');
    setPincode('');
    setMapLocation('');
    setErrorMessage('');
  };

  const handleSubmit = async () => {
    if (!ownerName || !shopName || !mobileNumber || !village || !district) {
      setErrorMessage('தயவுசெய்து பெயர், கடை பெயர், மொபைல் எண் மற்றும் ஊர் விவரங்களைக் கட்டாயம் நிரப்பவும்! ⚠️');
      return; 
    }
    
    setErrorMessage('டேட்டாபேஸிற்கு அனுப்பிக் கொண்டிருக்கிறோம்... ⏳');

    try {
      const { error } = await supabase
        .from('module_advertisements')
        .insert([
          {
            contact_person: ownerName,
            business_name: shopName,
            phone_number: mobileNumber,
            whatsapp_number: whatsappNumber,
            district: district,
            taluk: taluk,
            module_key: isVideoModalOpen ? 'video_ad' : 'photo_ad',
            status: 'pending',
            ad_title: shopName + (isVideoModalOpen ? ' - வீடியோ விளம்பரம்' : ' - புகைப்பட விளம்பரம்'),
            ad_description: shopName + ' வழங்கும் சிறப்பு விளம்பரம்',
            extra_details: {
              village: village,
              pincode: pincode,
              mapLocation: mapLocation,
              photo_url: shopPhoto
            }
          }
        ]);

      if (error) throw error; 
      
      setErrorMessage('');
      alert("அற்புதம்! உங்கள் விளம்பரம் டேட்டாபேஸில் வெற்றிகரமாகச் சேமிக்கப்பட்டது! 🎉");
      resetForm(); 
      
    } catch (error) {
      console.error("Error inserting data:", error);
      setErrorMessage('டேட்டாபேஸில் சேமிக்க முடியவில்லை. இன்டர்நெட் இணைப்பைச் சரிபார்க்கவும். ❌');
    }
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200 mt-4">
      <h2 className="text-lg font-bold text-center mb-5 text-emerald-800">
        உங்கள் விளம்பரத்தை உருவாக்கவும்
      </h2>
      
      <div className="grid grid-cols-1 gap-4">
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

        <button className="flex items-center p-4 bg-blue-50 border-2 border-blue-200 rounded-xl hover:bg-blue-100 transition w-full text-left shadow-sm">
          <span className="text-4xl mr-4">🎤</span>
          <div>
            <h3 className="text-lg font-extrabold text-blue-700">குரல் பதிவு (வாய்ஸ்)</h3>
            <p className="text-xs text-blue-600 mt-1 font-medium">உங்கள் சொந்தக் குரலில் சலுகைகள்</p>
          </div>
        </button>

        <button 
          onClick={() => setIsPhotoModalOpen(true)} 
          className="flex items-center p-4 bg-purple-50 border-2 border-purple-200 rounded-xl hover:bg-purple-100 transition w-full text-left shadow-sm"
        >
          <span className="text-4xl mr-4">🖼️</span>
          <div>
            <h3 className="text-lg font-extrabold text-purple-700">புகைப்பட விளம்பரம்</h3>
            <p className="text-xs text-purple-600 mt-1 font-medium">AI மூலம் புதிய படம் உருவாக்கலாம்</p>
          </div>
        </button>
      </div>

      {/* வீடியோ விளம்பர பெட்டி */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl animate-fade-in-up max-h-[90vh] overflow-y-auto">
            <button onClick={resetForm} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 font-bold text-2xl">✕</button>
            <h3 className="text-xl font-bold text-center text-red-700 mb-2">🎬 வீடியோ விளம்பரம்</h3>
            
            {!selectedVideo ? (
              <>
                <p className="text-sm text-center text-gray-600 mb-6">உங்கள் கடையின் 15 செகண்ட் வீடியோவை இங்கே அப்லோட் செய்யவும்.</p>
                <label className="w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition shadow-md block text-center cursor-pointer">
                  கேலரியைத் திறக்க
                  <input type="file" accept="video/*" className="hidden" onChange={handleVideoSelect} />
                </label>
              </>
            ) : (
              <div className="mt-4">
                <p className="text-sm font-bold text-green-700 mb-1 text-center">✅ வீடியோ தயார்: {selectedVideo.name}</p>
                
                {/* படிவ விவரங்கள் */}
                <div className="space-y-3 mt-4 mb-4">
                  <input type="text" placeholder="உங்கள் பெயர் *" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
                  <input type="text" placeholder="கடை / நிறுவனத்தின் பெயர் *" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={shopName} onChange={(e) => setShopName(e.target.value)} />
                  <div className="flex gap-2">
                    <input type="tel" placeholder="மொபைல் நம்பர் *" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} />
                    <input type="tel" placeholder="வாட்ஸ்அப்" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} />
                  </div>
                  <input type="text" placeholder="ஊர் / நகரம் *" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={village} onChange={(e) => setVillage(e.target.value)} />
                  <div className="flex gap-2">
                    <input type="text" placeholder="தாலுகா" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={taluk} onChange={(e) => setTaluk(e.target.value)} />
                    <input type="text" placeholder="மாவட்டம் *" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-red-500" value={district} onChange={(e) => setDistrict(e.target.value)} />
                  </div>
                </div>

                {errorMessage && <div className="mb-3 text-red-600 text-sm font-bold text-center bg-red-50 p-2 rounded-lg border border-red-200">{errorMessage}</div>}
                <button onClick={handleSubmit} className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition shadow-md">விளம்பரத்தை வெளியிடு 🚀</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* புகைப்பட விளம்பர பெட்டி (AI Image Generator) */}
      {isPhotoModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl animate-fade-in-up max-h-[90vh] overflow-y-auto">
            <button onClick={resetForm} className="absolute top-4 right-4 text-gray-400 hover:text-purple-500 font-bold text-2xl">✕</button>
            <h3 className="text-xl font-bold text-center text-purple-700 mb-2">🖼️ புகைப்பட விளம்பரம்</h3>
            
            <div className="flex flex-col gap-2 mb-4 w-full mt-4">
              <label className="text-sm text-slate-600 font-semibold">✨ AI மூலம் விளம்பரப் படம் உருவாக்க (ஆங்கிலத்தில் தரவும்):</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="எ.கா: A beautiful grocery shop in Tamilnadu" 
                  className="border border-slate-300 rounded-md p-2 flex-grow text-sm outline-none focus:border-purple-500"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                />
                <button 
                  type="button" 
                  onClick={generateAIImage} 
                  disabled={isGenerating}
                  className={`text-white px-4 py-2 rounded-md text-sm font-bold flex-shrink-0 ${isGenerating ? 'bg-slate-400' : 'bg-purple-600 hover:bg-purple-700'}`}
                >
                  {isGenerating ? "தயாராகிறது...⏳" : "உருவாக்கு 🖼️"}
                </button>
              </div>
            </div>

            {shopPhoto && (
              <div className="mt-4 mb-4">
                <p className="text-sm font-bold text-green-700 mb-2 text-center">✅ AI படம் தயாராகிவிட்டது!</p>
                <img src={shopPhoto} alt="AI Generated" className="w-full h-48 object-cover rounded-xl border-2 border-purple-200 shadow-sm" />
                
                {/* படிவ விவரங்கள் */}
                <div className="space-y-3 mt-4 mb-4">
                  <input type="text" placeholder="உங்கள் பெயர் *" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
                  <input type="text" placeholder="கடை / நிறுவனத்தின் பெயர் *" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500" value={shopName} onChange={(e) => setShopName(e.target.value)} />
                  <div className="flex gap-2">
                    <input type="tel" placeholder="மொபைல் நம்பர் *" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} />
                  </div>
                  <input type="text" placeholder="ஊர் / நகரம் *" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500" value={village} onChange={(e) => setVillage(e.target.value)} />
                  <div className="flex gap-2">
                    <input type="text" placeholder="மாவட்டம் *" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500" value={district} onChange={(e) => setDistrict(e.target.value)} />
                  </div>
                </div>

                {errorMessage && <div className="mb-3 text-red-600 text-sm font-bold text-center bg-red-50 p-2 rounded-lg border border-red-200">{errorMessage}</div>}
                <button onClick={handleSubmit} className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition shadow-md">விளம்பரத்தை வெளியிடு 🚀</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
