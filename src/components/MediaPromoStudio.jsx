import React, { useState, useRef, useEffect } from 'react';

const BUSINESS_CATEGORIES = [
  { id: 'realestate', label: '🏘️ ரியல் எஸ்டேட் / மனைப் பிரிவு', theme: '#064e3b', accent: '#fbbf24', badge: 'DTCP / RERA அங்கீகாரம்' },
  { id: 'business', label: '🏪 உள்ளூர் கடை / வணிகம் / சலுகை', theme: '#1e3a8a', accent: '#38bdf8', badge: 'சிறப்புத் தள்ளுபடி' },
  { id: 'agri', label: '🌾 விவசாயம் / இயற்கை விளைபொருட்கள்', theme: '#14532d', accent: '#a3e635', badge: '100% இயற்கை விளைச்சல்' },
  { id: 'jobs', label: '💼 வேலைவாய்ப்பு / ஆட்கள் தேவை', theme: '#312e81', accent: '#c084fc', badge: 'உடனடி பணி நியமனம்' },
  { id: 'heritage', label: '🌿 சித்த மருத்துவம் / பாரம்பரிய உணவு', theme: '#7c2d12', accent: '#fdba74', badge: 'பாரம்பரியத் தரம்' },
  { id: 'tourism', label: '🗺️ சுற்றுலா / ஆன்மீக யாத்திரை', theme: '#581c87', accent: '#f472b6', badge: 'குடும்ப சுற்றுலா பேக்கேஜ்' }
];

const PERSONAL_CATEGORIES = [
  { id: 'birthday', label: '🎂 பிறந்தநாள் வாழ்த்து', theme: '#831843', accent: '#f472b6', badge: 'இனிய பிறந்தநாள் வாழ்த்துகள்' },
  { id: 'wedding', label: '💍 திருமண விழா / நல்வாழ்த்து', theme: '#701a75', accent: '#e879f9', badge: 'திருமண நல்வாழ்த்துகள்' },
  { id: 'festival', label: '🪔 பண்டிகை & திருவிழா நல்வாழ்த்து', theme: '#78350f', accent: '#facc15', badge: 'இனிய நல்வாழ்த்துகள்' },
  { id: 'event', label: '📢 பொது நிகழ்ச்சி / விழா அழைப்பிதழ்', theme: '#134e4a', accent: '#2dd4bf', badge: 'அனைவரும் வருக' }
];

const POSTER_TEMPLATES = [
  { id: 'royal_gold', name: '👑 ராயல் கோல்டு & எமரால்டு', bg1: '#064e3b', bg2: '#022c22', accent: '#fbbf24' },
  { id: 'midnight_blue', name: '🌌 மிட்நைட் ப்ளூ & சியான்', bg1: '#1e3a8a', bg2: '#0f172a', accent: '#38bdf8' },
  { id: 'crimson_festive', name: '🔥 திருவிழா சிவப்பு & தங்கம்', bg1: '#7f1d1d', bg2: '#1c1917', accent: '#facc15' },
  { id: 'emerald_nature', name: '🌿 பசுமை விவசாயம் & இயற்கை', bg1: '#14532d', bg2: '#052e16', accent: '#86efac' }
];

const SUGGESTIONS = {
  realestate: ['சுற்றுச்சுவர், குடிநீர், மின்சார வசதியுடன்!', 'முன்பணம் ₹1 லட்சம் • மீதி வங்கிக் கடன்', 'உடனடி பத்திரப்பதிவு மற்றும் பட்டா'],
  business: ['அனைத்துப் பொருட்களுக்கும் 25% அதிரடித் தள்ளுபடி!', 'புத்தாண்டு சிறப்பு விற்பனை ஆரம்பம்!', 'ஒன்று வாங்கினால் ஒன்று இலவசம்! (1+1 Offer)'],
  agri: ['100% இயற்கை முறையில் விளைவிக்கப்பட்டது', 'ரசாயன கலப்படமற்ற சுத்தமான பொருட்கள்', 'நேரடியாக விவசாயிகளிடம் இருந்து கொள்முதல்'],
  jobs: ['முன் அனுபவம் உள்ளவர்களுக்கு முன்னுரிமை', 'உடனடி வேலை • தங்கும் வசதி உண்டு', 'கவர்ச்சிகரமான சம்பளம் & சலுகைகள்'],
  heritage: ['பாரம்பரிய முறையில் தயாரிக்கப்பட்டது', 'பக்கவிளைவுகளற்ற 100% பாதுகாப்பானது', 'சுத்தமான முறையில் அரைக்கப்பட்டது'],
  tourism: ['குறைந்த செலவில் நிறைவான சுற்றுலா!', 'உணவு, தங்குமிடம் மற்றும் போக்குவரத்து', 'குடும்பத்துடன் சென்று வர சிறந்த பேக்கேஜ்'],
  birthday: ['எல்லா வளமும் பெற்று பல்லாண்டு வாழ்க!', 'இனிய பிறந்தநாள் நல்வாழ்த்துகள்!', 'வாழ்க வளமுடன்! வளர்க நலமுடன்!'],
  wedding: ['பல்லாண்டு காலம் சீரும் சிறப்புமாக வாழ்க!', 'இனிய திருமண நல்வாழ்த்துகள்!', 'மணமக்கள் வாழ்வில் எல்லா வளங்களும் பெறுக!'],
  festival: ['அனைவருக்கும் இனிய திருநாள் நல்வாழ்த்துகள்!', 'இத்திருநாள் வாழ்வில் மகிழ்ச்சியைத் தரட்டும்!', 'ஒளிமயமான எதிர்காலம் அமைய வாழ்த்துகள்!'],
  event: ['அனைவரும் வருக! சிறப்பித்துத் தருக!', 'தங்களின் வருகையை அன்புடன் எதிர்பார்க்கிறோம்', 'அனைவரும் குடும்பத்தோடு வருக!']
};

export default function MediaPromoStudio({ setCurrentModule }) {
  const [mainCategory, setMainCategory] = useState('business'); 
  const [activeTab, setActiveTab] = useState('poster'); 
  const [selectedCat, setSelectedCat] = useState(BUSINESS_CATEGORIES[0]);
  const [selectedTemplate, setSelectedTemplate] = useState(POSTER_TEMPLATES[0]);

  const [posterData, setPosterData] = useState({
    businessName: 'நம்ம பூமி ரியல் எஸ்டேட் & ப்ராப்பர்ட்டீஸ்',
    headline: 'அருமையான வீட்டுமனைகள் விற்பனைக்கு!',
    offerText: 'சதுர அடி ₹1,499 முதல் • உடனடி பத்திரப்பதிவு & வங்கிக் கடன் வசதி',
    location: 'திருப்போரூர் • சாலவாக்கம் • காஞ்சிபுரம் மாவட்டம்',
    phone: '98400 00000',
    ctaText: 'இன்றே நேரில் பார்வையிட அழைக்கவும்!'
  });

  const [cardData, setCardData] = useState({
    personName: 'S. உதயகுமார்',
    designation: 'நிறுவனர் • ரியல் எஸ்டேட் & தொழில் ஆலோசகர்',
    companyName: 'நம்ம பூமி 360° ப்ராப்பர்ட்டீஸ்',
    phone: '98400 00000',
    email: 'nammaboomiofficial@gmail.com',
    address: 'திருப்போரூர் • சாலவாக்கம் • காஞ்சிபுரம் மாவட்டம்',
    services: 'வீட்டுமனைகள் • விவசாய நிலங்கள் • வங்கிக் கடன் & பத்திரப்பதிவு'
  });

  const [generatedAdCopy, setGeneratedAdCopy] = useState('');
  const [generatedPrompts, setGeneratedPrompts] = useState({ imagePrompt: '', videoPrompt: '' });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false); 
  const [isRecording, setIsRecording] = useState(false);

  const canvasRef = useRef(null);
  const cardCanvasRef = useRef(null);

  // 1. HD Poster Canvas Generator
  useEffect(() => {
    if (activeTab !== 'poster') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 800;
    const H = 800;
    canvas.width = W;
    canvas.height = H;

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, selectedCat.theme || selectedTemplate.bg1);
    grad.addColorStop(1, selectedTemplate.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.beginPath();
    ctx.arc(W - 80, 100, 220, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(80, H - 80, 200, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = selectedCat.accent || selectedTemplate.accent;
    ctx.lineWidth = 8;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 2;
    ctx.strokeRect(38, 38, W - 76, H - 76);

    ctx.fillStyle = selectedCat.accent || selectedTemplate.accent;
    ctx.fillRect(210, 62, 380, 44);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(selectedCat.badge, W / 2, 91);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px sans-serif';
    wrapText(ctx, posterData.businessName || 'நம்ம பூமி 360°', W / 2, 165, 680, 40);

    ctx.strokeStyle = selectedCat.accent || selectedTemplate.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(180, 225);
    ctx.lineTo(620, 225);
    ctx.stroke();

    ctx.fillStyle = selectedCat.accent || selectedTemplate.accent;
    ctx.font = 'bold 42px sans-serif';
    wrapText(ctx, posterData.headline || 'சிறப்பு அறிவிப்பு!', W / 2, 305, 680, 54);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.fillRect(70, 430, W - 140, 155);
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(70, 430, W - 140, 155);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 24px sans-serif';
    wrapText(ctx, posterData.offerText || 'தரமான சேவை • நியாயமான விலை', W / 2, 470, 620, 36);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 22px sans-serif';
    wrapText(ctx, `📍 ${posterData.location || 'தமிழ்நாடு'}`, W / 2, 605, 680, 32);

    ctx.fillStyle = selectedCat.accent || selectedTemplate.accent;
    ctx.fillRect(110, 645, W - 220, 68);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(`📞 ${posterData.phone || '98400 00000'}`, W / 2, 688);

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '16px sans-serif';
    ctx.fillText('நம்ம பூமி 360° டிஜிட்டல் விளம்பர ஸ்டுடியோ • தமிழ்நாடு', W / 2, 752);
  }, [activeTab, posterData, selectedTemplate, selectedCat]);

  // 2. Digital Visiting Card Canvas Generator
  useEffect(() => {
    if (activeTab !== 'visitingcard') return;
    const canvas = cardCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 900;
    const H = 520;
    canvas.width = W;
    canvas.height = H;

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, selectedTemplate.bg1);
    grad.addColorStop(1, '#090d16');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = selectedTemplate.accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, W - 36, H - 36);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(635, 115, 200, 200);
    ctx.fillStyle = selectedTemplate.accent;
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('📲 Scan for WhatsApp', 735, 342);

    ctx.textAlign = 'left';
    ctx.fillStyle = selectedTemplate.accent;
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(cardData.companyName || 'நம்ம பூமி 360°', 55, 78);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText(cardData.personName || 'உங்கள் பெயர்', 55, 140);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 19px sans-serif';
    ctx.fillText(cardData.designation || 'தொழில் ஆலோசகர்', 55, 178);

    ctx.strokeStyle = selectedTemplate.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(55, 202);
    ctx.lineTo(580, 202);
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '18px sans-serif';
    wrapText(ctx, `✨ ${cardData.services}`, 55, 242, 530, 28);

    ctx.fillStyle = selectedTemplate.accent;
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(`📞 ${cardData.phone}`, 55, 330);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '18px sans-serif';
    ctx.fillText(`✉️ ${cardData.email}`, 55, 368);
    wrapText(ctx, `📍 ${cardData.address}`, 55, 405, 550, 26);

    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = '14px sans-serif';
    ctx.fillText('Powered by நம்ம பூமி 360° Digital Business Suite', 55, 475);

    const cleanPhone = (cardData.phone || '9840000000').replace(/\D/g, '');
    const waLink = encodeURIComponent(`https://wa.me/91${cleanPhone.slice(-10)}`);
    const qrImg = new Image();
    qrImg.crossOrigin = 'anonymous';
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${waLink}`;
    qrImg.onload = () => {
      ctx.drawImage(qrImg, 645, 125, 180, 180);
    };
  }, [activeTab, cardData, selectedTemplate]);

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), x, currentY);
  }

  const handleDownloadPoster = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `NammaBoomi360-Poster-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleDownloadCard = () => {
    const canvas = cardCanvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `NammaBoomi360-VisitingCard-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleStartVideoRecord = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: { preferCurrentTab: true }, audio: false });
      const reelElement = document.getElementById('reel-container');
      if (reelElement) reelElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

      const mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
      const chunks = [];
      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `NammaBoomi360-Reel-${Date.now()}.webm`;
        a.click();
        URL.revokeObjectURL(url);
        setIsRecording(false);
        stream.getTracks().forEach(track => track.stop()); 
      };

      setTimeout(() => {
        mediaRecorder.start();
        setIsRecording(true);
        setActiveTab('');
        setTimeout(() => setActiveTab('smartvideo'), 50);
      }, 500); 

      setTimeout(() => {
        if (mediaRecorder.state === 'recording') mediaRecorder.stop();
      }, 15500);

    } catch (err) {
      console.error("Recording failed:", err);
      alert("வீடியோ பதிவு செய்ய அனுமதி தேவை. உங்கள் பிரவுசரில் அனுமதி தரவும்.");
      setIsRecording(false);
    }
  };

       // ✨ Tanglish to Tamil AI Logic (Safe Mode - No Time Limit)
  const handleEnhanceOfferText = async () => {
    if (!posterData.offerText.trim()) return;
    setIsEnhancing(true);

    try {
      const res = await fetch('/api/polish-petition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formData: { subject: posterData.offerText },
          selectedForm: '360 AI Social Media Ad Copy Generator',
          applicationMode: 'business',
          customNote: `இங்கு கொடுக்கப்பட்டுள்ள வார்த்தைகளை அதிகபட்சம் 5 முதல் 8 வார்த்தைகள் கொண்ட ஒரே ஒரு சுருக்கமான தமிழ் வாக்கியமாக மட்டும் மாற்றவும். கண்டிப்பாக வேறு எந்த விளக்கமும், உபரியான வார்த்தைகளும் இருக்கக்கூடாது. வார்த்தை: "${posterData.offerText}"`
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.polishedText) {
          let aiText = data.polishedText.trim().replace(/["']/g, "");
          
          let safeText = aiText.split(/[\n.]/)[0].trim(); 
          if (safeText.length > 0 && !safeText.endsWith('!')) {
            safeText += '!';
          }

          setPosterData({ ...posterData, offerText: safeText });
        }
      } else {
        alert('சர்வரில் சிறு பிழை. மீண்டும் ஒருமுறை அழுத்தவும்.');
      }
    } catch (err) {
      console.error("AI Error:", err);
      alert('இணையத் தொடர்பு அல்லது சர்வரில் பிழை! தயவுசெய்து மீண்டும் முயற்சிக்கவும்.');
    } finally {
      setIsEnhancing(false); 
    }
  };

   
  const handleGenerateMarketingKit = async () => {
    setIsGenerating(true);
    const fallbackCopy = `🔥 ${posterData.headline} 🔥\n\n🏢 ${posterData.businessName}\n✨ சிறப்பம்சம்: ${posterData.offerText}\n📍 இடம்: ${posterData.location}\n\n✅ நம்பகமான சேவை & உடனடித் தீர்வு!\n📞 தொடர்புக்கு: ${posterData.phone}\n👉 ${posterData.ctaText}\n\n#NammaBoomi360 #TamilNadu #${selectedCat.id}`;
    const fallbackImgPrompt = `Ultra-realistic 8K commercial promotional poster photography for "${posterData.businessName}" in Tamil Nadu, showcasing ${selectedCat.label}, golden hour sunlight, vibrant South Indian aesthetic, Tamil typography space --ar 4:5`;
    const fallbackVidPrompt = `Cinematic 15-second vertical Instagram Reel / YouTube Short video for "${posterData.businessName}" located in ${posterData.location}. Smooth drone establishing shot transitioning into warm close-ups of ${selectedCat.label}, uplifting music, 4K resolution.`;
    setGeneratedAdCopy(fallbackCopy);
    setGeneratedPrompts({ imagePrompt: fallbackImgPrompt, videoPrompt: fallbackVidPrompt });

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      const res = await fetch('/api/polish-petition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          formData: { applicantName: posterData.businessName, taluk: posterData.location, district: posterData.location, subject: `${posterData.businessName} - ${posterData.headline}` },
          selectedForm: '360 AI Social Media Ad Copy Generator',
          applicationMode: 'business',
          customNote: `"${posterData.businessName}" விளம்பரத்திற்கு WhatsApp மற்றும் Instagram-ல் வாடிக்கையாளர்களை ஈர்க்கும் வகையில் Emoji-களுடன் கூடிய தமிழ் விளம்பர உரை எழுது.`
        })
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const data = await res.json();
        if (data.polishedText) setGeneratedAdCopy(data.polishedText);
      }
    } catch (err) {
      // Fallback used
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('வெற்றிகரமாக காப்பி செய்யப்பட்டது!');
  };

  return (
    <div className="w-full space-y-8 text-left">
      <div className="rounded-2xl border border-emerald-200 bg-gradient-to-b from-white via-emerald-50/40 to-white p-5 md:p-8 shadow-2xl backdrop-blur-md">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-full">
              நம்ம பூமி 360° • Universal AI Media Studio
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mt-2 flex items-center gap-2">
              <span>🎬</span> AI விளம்பர போஸ்டர், வாழ்த்து & வீடியோ ஸ்டுடியோ
            </h2>
            <p className="text-slate-600 text-xs md:text-sm mt-1 max-w-2xl">
              வணிகங்கள், கடைகள் மற்றும் பிறந்தநாள்/திருமண வாழ்த்துகளுக்கான HD போஸ்டர் & வீடியோக்களை நொடியில் உருவாக்குங்கள்!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-6 border-b border-slate-200 pb-4">
          <button type="button" onClick={() => setActiveTab('poster')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === 'poster' ? 'bg-emerald-700 text-white shadow-lg' : 'bg-white shadow-sm text-slate-700 border border-slate-200'}`}>🖼️ 1. HD போஸ்டர் உருவாக்கி</button>
          <button type="button" onClick={() => { setActiveTab('adcopy'); if (!generatedAdCopy) handleGenerateMarketingKit(); }} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === 'adcopy' ? 'bg-emerald-700 text-white shadow-lg' : 'bg-white shadow-sm text-slate-700 border border-slate-200'}`}>✍️ 2. AI WhatsApp விளம்பர உரை</button>
          <button type="button" onClick={() => { setActiveTab('aiprompts'); if (!generatedPrompts.imagePrompt) handleGenerateMarketingKit(); }} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === 'aiprompts' ? 'bg-emerald-700 text-white shadow-lg' : 'bg-white shadow-sm text-slate-700 border border-slate-200'}`}>🎥 3. AI Image & Reels Prompts</button>
          <button type="button" onClick={() => setActiveTab('visitingcard')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === 'visitingcard' ? 'bg-emerald-700 text-white shadow-lg' : 'bg-white shadow-sm text-slate-700 border border-slate-200'}`}>🪪 4. Digital Visiting Card + QR</button>
          <button type="button" onClick={() => setActiveTab('smartvideo')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === 'smartvideo' ? 'bg-emerald-700 text-white shadow-lg' : 'bg-white shadow-sm text-slate-700 border border-slate-200'}`}>🎥 5. Smart AI Video Reel</button>
          <button type="button" onClick={() => setActiveTab('remotionvideo')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === 'remotionvideo' ? 'bg-emerald-700 text-white shadow-lg' : 'bg-white shadow-sm text-slate-700 border border-slate-200'}`}>🎬 6. Remotion Studio</button>
        </div>

        <div className="mt-6">
          {activeTab === 'poster' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 text-xs">
                
                <div className="flex bg-slate-200 p-1 rounded-xl mb-4">
                  <button
                    type="button"
                    onClick={() => { 
                      setMainCategory('business'); 
                      setSelectedCat(BUSINESS_CATEGORIES[0]); 
                      // 🧹 Data Clear Logic Here!
                      setPosterData({ businessName: '', headline: '', offerText: '', location: '', phone: '', ctaText: '' });
                    }}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${mainCategory === 'business' ? 'bg-white shadow-sm text-emerald-800' : 'text-slate-600'}`}
                  >
                    🏢 வணிகம் & கடைகள்
                  </button>
                  <button
                    type="button"
                    onClick={() => { 
                      setMainCategory('personal'); 
                      setSelectedCat(PERSONAL_CATEGORIES[0]); 
                      // 🧹 Data Clear Logic Here!
                      setPosterData({ businessName: '', headline: '', offerText: '', location: '', phone: '', ctaText: '' });
                    }}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${mainCategory === 'personal' ? 'bg-white shadow-sm text-emerald-800' : 'text-slate-600'}`}
                  >
                    🎉 தனிநபர் & நிகழ்வுகள்
                  </button>
                </div>

                <div>
                  <label className="text-slate-600 font-bold block mb-1">
                    1. {mainCategory === 'business' ? 'தொழில் பிரிவு:' : 'நிகழ்வின் வகை:'}
                  </label>
                  <select
                    value={selectedCat.id}
                    onChange={(e) => {
                      const categoryList = mainCategory === 'business' ? BUSINESS_CATEGORIES : PERSONAL_CATEGORIES;
                      const found = categoryList.find((c) => c.id === e.target.value);
                      if (found) {
                        setSelectedCat(found);
                        // 🧹 Data Clear Logic Here!
                        setPosterData({ businessName: '', headline: '', offerText: '', location: '', phone: '', ctaText: '' });
                      }
                    }}
                    className="w-full bg-white shadow-sm border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-bold cursor-pointer"
                  >
                    {(mainCategory === 'business' ? BUSINESS_CATEGORIES : PERSONAL_CATEGORIES).map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 font-bold block mb-1">
                    2. {mainCategory === 'business' ? 'நிறுவனம் / கடை பெயர்:' : 'நிகழ்வு / நபரின் பெயர்:'}
                  </label>
                  <input
                    type="text"
                    value={posterData.businessName}
                    onChange={(e) => setPosterData({ ...posterData, businessName: e.target.value })}
                    className="w-full bg-white shadow-sm border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-bold"
                  />
                </div>

                <div>
                  <label className="text-slate-600 font-bold block mb-1">3. முதன்மைத் தலைப்பு (Headline):</label>
                  <input
                    type="text"
                    value={posterData.headline}
                    onChange={(e) => setPosterData({ ...posterData, headline: e.target.value })}
                    className="w-full bg-white shadow-sm border border-slate-200 rounded-xl px-3 py-2 text-slate-900"
                  />
                </div>

                <div className="space-y-2 border border-emerald-100 bg-emerald-50/30 p-3 rounded-xl">
                  <div className="flex justify-between items-end mb-1">
                    <label className="text-slate-600 font-bold block">
                      4. {mainCategory === 'business' ? 'சலுகை / விலை / சிறப்பம்சம்:' : 'வாழ்த்துச் செய்தி / சுபமுகூர்த்த விவரம்:'}
                    </label>
                    <button 
                      type="button" 
                      onClick={handleEnhanceOfferText}
                      disabled={isEnhancing}
                      className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1.5 rounded-lg border border-emerald-300 hover:bg-emerald-200 transition-colors shadow-sm cursor-pointer flex items-center gap-1"
                    >
                      {isEnhancing ? '⏳ மாற்றுகிறது...' : '✨ AI தமிழ்'}
                    </button>
                  </div>
                  
                  <textarea
                    rows={2}
                    value={posterData.offerText}
                    onChange={(e) => setPosterData({ ...posterData, offerText: e.target.value })}
                    placeholder="உதாரணம்: anaithu porulukkum 25% thallupadi"
                    className="w-full bg-white shadow-inner border border-slate-200 rounded-xl px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all outline-none"
                  />

                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {(SUGGESTIONS[selectedCat.id] || []).map((suggestion, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setPosterData({ ...posterData, offerText: suggestion })}
                        className="text-[10px] bg-white hover:bg-emerald-600 text-slate-600 hover:text-white border border-slate-200 hover:border-emerald-600 px-3 py-1.5 rounded-full transition-all text-left shadow-sm cursor-pointer"
                      >
                        + {suggestion}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="text-slate-600 font-bold block mb-1">5. ஊர் / மாவட்டம்:</label>
                    <input
                      type="text"
                      value={posterData.location}
                      onChange={(e) => setPosterData({ ...posterData, location: e.target.value })}
                      className="w-full bg-white shadow-sm border border-slate-200 rounded-xl px-3 py-2 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 font-bold block mb-1">6. தொடர்பு எண்:</label>
                    <input
                      type="text"
                      value={posterData.phone}
                      onChange={(e) => setPosterData({ ...posterData, phone: e.target.value })}
                      className="w-full bg-white shadow-sm border border-slate-200 rounded-xl px-3 py-2 text-slate-900"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 bg-slate-50 p-5 rounded-2xl border border-emerald-200 flex flex-col items-center space-y-4">
                <div className="w-full flex justify-between items-center text-xs">
                  <span className="font-bold text-emerald-800">✨ நேரடி HD போஸ்டர் (800x800)</span>
                  <button type="button" onClick={handleDownloadPoster} className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-lg cursor-pointer">
                    ⬇️ போஸ்டர் டவுன்லோட் (PNG)
                  </button>
                </div>
                <div className="w-full max-w-[420px] aspect-square rounded-xl overflow-hidden border border-slate-200 shadow-2xl">
                  <canvas ref={canvasRef} className="w-full h-full object-contain" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'adcopy' && (
            <div className="bg-slate-50 p-5 rounded-2xl border border-emerald-200 space-y-4 text-xs">
              <h3 className="text-base font-black text-emerald-800">✍️ WhatsApp & Instagram விளம்பர வாசகம்</h3>
              <div className="p-4 rounded-xl bg-white shadow-sm border border-slate-200 text-slate-700 whitespace-pre-line leading-relaxed">{generatedAdCopy}</div>
              <button type="button" onClick={() => copyToClipboard(generatedAdCopy)} className="px-4 py-2 rounded-lg bg-emerald-700 text-white font-bold">📋 Copy Text</button>
            </div>
          )}

          {activeTab === 'aiprompts' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-50 p-5 rounded-2xl border border-emerald-200 space-y-3">
                <h4 className="font-black text-emerald-700">🎨 AI Image Prompt</h4>
                <p className="p-3 bg-white rounded-xl border border-slate-200">{generatedPrompts.imagePrompt}</p>
                <button type="button" onClick={() => copyToClipboard(generatedPrompts.imagePrompt)} className="px-3 py-1.5 bg-emerald-700 text-white font-bold rounded-lg">Copy Prompt</button>
              </div>
              <div className="bg-slate-50 p-5 rounded-2xl border border-emerald-200 space-y-3">
                <h4 className="font-black text-emerald-800">🎬 AI Video Reel Prompt</h4>
                <p className="p-3 bg-white rounded-xl border border-slate-200">{generatedPrompts.videoPrompt}</p>
                <button type="button" onClick={() => copyToClipboard(generatedPrompts.videoPrompt)} className="px-3 py-1.5 bg-emerald-700 text-white font-bold rounded-lg">Copy Prompt</button>
              </div>
            </div>
          )}

          {activeTab === 'visitingcard' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
              <div className="lg:col-span-5 bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                <h3 className="font-black text-emerald-800">🪪 விசிட்டிங் கார்டு விவரங்கள்</h3>
                <input type="text" value={cardData.personName} onChange={(e) => setCardData({ ...cardData, personName: e.target.value })} className="w-full p-2 border rounded-xl" placeholder="பெயர்" />
                <input type="text" value={cardData.companyName} onChange={(e) => setCardData({ ...cardData, companyName: e.target.value })} className="w-full p-2 border rounded-xl" placeholder="நிறுவனம்" />
                <input type="text" value={cardData.phone} onChange={(e) => setCardData({ ...cardData, phone: e.target.value })} className="w-full p-2 border rounded-xl" placeholder="போன் எண்" />
              </div>
              <div className="lg:col-span-7 bg-slate-50 p-5 rounded-2xl border border-emerald-200 flex flex-col items-center space-y-4">
                <button type="button" onClick={handleDownloadCard} className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl">⬇️ கார்டு டவுன்லோட்</button>
                <div className="w-full rounded-xl overflow-hidden border border-slate-200 shadow-2xl">
                  <canvas ref={cardCanvasRef} className="w-full h-auto object-contain" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'smartvideo' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in text-xs">
              <style>{`
                @keyframes slideUpFade {
                  0% { opacity: 0; transform: translateY(40px) scale(0.9); }
                  100% { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes pulseGlow {
                  0%, 100% { box-shadow: 0 0 15px ${selectedCat.accent || '#fbbf24'}80; }
                  50% { box-shadow: 0 0 30px ${selectedCat.accent || '#fbbf24'}; }
                }
                .anim-step-1 { animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both; }
                .anim-step-2 { animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.0s both; }
                .anim-step-3 { animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.8s both; }
                .anim-step-4 { animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) 2.6s both; }
                .anim-step-5 { animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) 3.4s both; }
                .music-scroll { display: inline-block; white-space: nowrap; animation: scrollText 6s linear infinite; }
                @keyframes scrollText { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
              `}</style>

              <div className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-emerald-200 space-y-4 shadow-sm">
                <div>
                  <h3 className="text-base font-black text-emerald-800 flex items-center gap-2">
                    <span className="text-xl">🎬</span> Smart AI Video Reel
                  </h3>
                  <p className="text-slate-600 text-[11px] mt-1">
                    API செலவுகள் ஏதுமின்றி, பிரவுசர் மூலமே அனிமேஷனை வீடியோவாகப் பதிவு செய்து டவுன்லோட் செய்யுங்கள்!
                  </p>
                </div>
                
                <div className="p-3.5 bg-emerald-100/60 border border-emerald-300 rounded-xl space-y-2">
                  <h4 className="font-bold text-emerald-900 text-xs">💡 வீடியோ டவுன்லோட் செய்வது எப்படி?</h4>
                  <ul className="text-[11px] text-emerald-800 space-y-1.5 font-medium leading-relaxed">
                    <li>1️⃣ கீழே உள்ள <b>"வீடியோ டவுன்லோட்"</b> பட்டனை அழுத்தவும்.</li>
                    <li>2️⃣ உங்கள் பிரவுசர் <b>"Share Tab"</b> என கேட்கும். அதில் இந்த <b>நம்ம பூமி டேப்பைத்</b> தேர்ந்தெடுத்து Share கொடுக்கவும்.</li>
                    <li>3️⃣ தானாகவே 15 வினாடிகள் ரெக்கார்ட் ஆகி MP4/WebM-ஆக டவுன்லோட் ஆகிவிடும்! 🎉</li>
                  </ul>
                </div>

                <div className="space-y-3 pt-2">
                  <button type="button" onClick={handleStartVideoRecord} disabled={isRecording} className={`w-full py-3 rounded-xl text-white text-xs font-bold shadow-lg transition-transform flex justify-center items-center gap-2 ${isRecording ? 'bg-red-600 animate-pulse cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 cursor-pointer active:scale-95'}`}>
                    {isRecording ? '🔴 15 வினாடிகள் ரெக்கார்ட் ஆகிறது...' : '🎬 15-செகண்ட் வீடியோ டவுன்லோட்'}
                  </button>

                  <button type="button" disabled={isRecording} onClick={() => { setActiveTab(''); setTimeout(() => setActiveTab('smartvideo'), 50); }} className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-transform active:scale-95 flex justify-center items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                    🔄 அனிமேஷனை மீண்டும் இயக்கு (Replay)
                  </button>
                </div>
              </div>

              <div id="reel-container" className="lg:col-span-7 flex justify-center">
                <div className="relative w-[310px] h-[550px] bg-black rounded-[2.5rem] border-[9px] border-slate-900 shadow-2xl overflow-hidden flex flex-col justify-between">
                  <div className="absolute inset-0 opacity-90" style={{ background: `linear-gradient(135deg, ${selectedCat.theme || selectedTemplate.bg1}, ${selectedTemplate.bg2})` }}></div>

                  <div className="relative z-10 flex justify-between items-center p-4">
                    <span className="text-white font-bold text-xs tracking-wide drop-shadow-md">Reels</span>
                    <span className="text-white text-lg drop-shadow-md">📷</span>
                  </div>

                  <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 text-center space-y-5">
                    <div className="anim-step-1 px-3 py-1 rounded-full bg-black/40 border backdrop-blur-sm text-[10px] font-bold text-white shadow-lg" style={{ borderColor: selectedCat.accent || selectedTemplate.accent }}>{selectedCat.badge}</div>
                    <h2 className="anim-step-2 text-xl font-black text-white leading-snug drop-shadow-xl">{posterData.businessName || 'நம்ம பூமி 360°'}</h2>
                    <div className="anim-step-3 text-2xl font-extrabold drop-shadow-2xl" style={{ color: selectedCat.accent || selectedTemplate.accent }}>{posterData.headline || 'சிறப்பு அறிவிப்பு!'}</div>
                    <div className="anim-step-4 w-full p-3 rounded-xl bg-black/50 backdrop-blur-md border border-white/20 shadow-xl">
                      <p className="text-white text-xs font-bold leading-relaxed">{posterData.offerText || 'தரமான சேவை • நியாயமான விலை'}</p>
                    </div>
                    <div className="anim-step-5 space-y-2 w-full">
                      <div className="text-white/90 text-xs font-bold bg-white/10 py-1.5 rounded-lg backdrop-blur-sm">📍 {posterData.location || 'தமிழ்நாடு'}</div>
                      <div className="text-slate-900 text-sm font-black py-1.5 rounded-lg shadow-xl" style={{ backgroundColor: selectedCat.accent || selectedTemplate.accent }}>📞 {posterData.phone || '98400 00000'}</div>
                    </div>
                  </div>

                  <div className="relative z-10 p-3 bg-gradient-to-t from-black/80 to-transparent flex justify-between items-end">
                    <div className="flex-1 overflow-hidden mr-3">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <div className="w-6 h-6 rounded-full bg-slate-300 flex items-center justify-center text-[10px]">👤</div>
                        <span className="text-white text-[11px] font-bold">{(posterData.businessName || 'நம்ம பூமி').substring(0, 14)}...</span>
                        <span className="px-1.5 py-0.5 border border-white/50 rounded-full text-[8px] text-white">Follow</span>
                      </div>
                      <div className="flex items-center gap-1 text-white text-[9px]">
                        <span>🎵</span>
                        <div className="w-28 overflow-hidden relative h-3.5"><span className="absolute music-scroll">நம்ம பூமி 360° Trending Promo Audio</span></div>
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-3 text-white text-lg drop-shadow-md">
                      <div className="flex flex-col items-center"><span className="cursor-pointer hover:scale-110">🤍</span><span className="text-[9px]">1.2K</span></div>
                      <div className="flex flex-col items-center"><span className="cursor-pointer hover:scale-110">💬</span><span className="text-[9px]">140</span></div>
                      <div className="flex flex-col items-center"><span className="cursor-pointer hover:scale-110">↗️</span><span className="text-[9px]">Share</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'remotionvideo' && (
            <div className="bg-slate-50 p-6 rounded-2xl border border-emerald-200 flex flex-col items-center space-y-4 text-xs mt-6">
              <h3 className="text-base font-black text-emerald-800">🎬 Remotion விளம்பர வீடியோ</h3>
              <p className="text-slate-600">நீங்கள் உருவாக்கிய விளம்பர வீடியோ இங்கே:</p>
              <div className="w-full max-w-[310px] rounded-2xl overflow-hidden border-4 border-slate-900 shadow-2xl">
                <video controls autoPlay loop className="w-full h-auto">
                  <source src="/tamil-promo.mp4" type="video/mp4" />
                  உங்கள் பிரவுசர் வீடியோவை ஆதரிக்கவில்லை.
                </video>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
