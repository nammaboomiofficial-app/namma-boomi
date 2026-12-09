import React, { useState, useRef } from 'react';
import { useRouter } from 'next/router';

const QUICK_CHIPS = [
  { label: 'நிலம்', query: 'நிலம்' },
  { label: 'பட்டா / EC', query: 'பட்டா' },
  { label: 'மண்டி', query: 'மண்டி' },
  { label: 'கடன் / DPR', query: 'கடன்' },
  { label: 'போஸ்டர்', query: 'போஸ்டர்' },
];

export default function TamilVoiceAssistant({ onSelectModule }) {
  const router = useRouter();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [showBox, setShowBox] = useState(false);
  const [manualQuery, setManualQuery] = useState('');
  const recognitionRef = useRef(null);

  const speakTamil = (text) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ta-IN';
      utterance.rate = 0.98;
      window.speechSynthesis.speak(utterance);
    } catch {}
  };

  const startRecognition = async (langCode = 'ta-IN') => {
    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      setShowBox(true);
      setStatusMsg('⚠️ இந்த பிரவுசரில் குரல் வசதி இல்லை. கீழே டைப் செய்து அல்லது பட்டனைத் தொட்டுத் தேடுங்கள்:');
      return;
    }

    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      }
    } catch {
      setShowBox(true);
      setStatusMsg('🚫 மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டுள்ளது. பிரவுசர் அட்ரஸ் பாரில் Allow கொடுக்கவும்.');
      return;
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {}
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = langCode;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setShowBox(true);
    setIsListening(true);
    setTranscript('');
    setStatusMsg('🎙️ தமிழில் பேசுங்கள்... (எ.கா: "நிலம்", "மண்டி", "பட்டா", "கடன்")');

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setTranscript(spokenText);
      routeByTamilSpeech(spokenText.toLowerCase());
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === 'not-allowed') {
        setStatusMsg('🚫 மைக்ரோஃபோன் அனுமதி (Mic Permission) மறுக்கப்பட்டுள்ளது. பிரவுசர் அட்ரஸ் பாரில் Allow கொடுக்கவும்.');
      } else if (event.error === 'language-not-supported' && langCode === 'ta-IN') {
        startRecognition('en-IN');
      } else if (event.error === 'no-speech') {
        setStatusMsg('🔇 குரல் எதுவும் கேட்கவில்லை. மீண்டும் பேசவும் அல்லது கீழே டைப் செய்யவும்.');
      } else {
        setStatusMsg(`⚠️ பிழை (${event.error}): கீழே டைப் செய்தும் தேடலாம்.`);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch {
      setIsListening(false);
      setStatusMsg('⚠️ மைக் தொடங்க முடியவில்லை. மீண்டும் அழுத்தவும்.');
    }
  };

  const handleVoiceCommand = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    startRecognition('ta-IN');
  };

  const routeByTamilSpeech = (rawText) => {
    const text = (rawText || '').toLowerCase();

    if (text.includes('மண்டி') || text.includes('மொத்த') || text.includes('காய்கறி') || text.includes('wholesale') || text.includes('mandi')) {
      const msg = '✅ A-Z மொத்த மண்டி & B2B பிரிவிற்குச் செல்கிறது...';
      setStatusMsg(msg);
      speakTamil('தமிழ்நாடு மொத்த மண்டி பிரிவு திறக்கப்படுகிறது.');
      router.push('/wholesale');
      return;
    }

    if (text.includes('dpr') || text.includes('திட்ட அறிக்கை') || text.includes('msme') || text.includes('மானியம்')) {
      const msg = '✅ MSME வங்கி திட்ட அறிக்கை ஸ்டுடியோ திறக்கிறது...';
      setStatusMsg(msg);
      speakTamil('வங்கி திட்ட அறிக்கை ஸ்டுடியோ திறக்கப்படுகிறது.');
      router.push('/msme-project');
      return;
    }

    let targetModule = null;
    let moduleLabel = '';

    if (text.includes('நிலம்') || text.includes('மனை') || text.includes('ரியல்') || text.includes('வீடு') || text.includes('land')) {
      targetModule = 'land';
      moduleLabel = 'ரியல் எஸ்டேட் & நிலம் பிரிவு';
    } else if (text.includes('பட்டா') || text.includes('சிட்டா') || text.includes('வில்லங்க') || text.includes('அரசு') || text.includes('patta')) {
      targetModule = 'patta';
      moduleLabel = 'பட்டா / சிட்டா & அரசு சேவைகள்';
    } else if (text.includes('விவசாய') || text.includes('பயிர்') || text.includes('தோட்ட') || text.includes('agri')) {
      targetModule = 'agri';
      moduleLabel = 'விவசாயம் & தோட்டக்கலை பிரிவு';
    } else if (text.includes('கடன்') || text.includes('வங்கி') || text.includes('லோன்') || text.includes('finance') || text.includes('loan')) {
      targetModule = 'finance';
      moduleLabel = 'வங்கிக் கடன் & நிதி ஆலோசனை';
    } else if (text.includes('வேலை') || text.includes('பணி') || text.includes('job')) {
      targetModule = 'jobs';
      moduleLabel = 'வேலைவாய்ப்புப் பிரிவு';
    } else if (text.includes('ஜோதிட') || text.includes('பஞ்சாங்க') || text.includes('ஜாதக') || text.includes('astro')) {
      targetModule = 'astro';
      moduleLabel = 'திருக்கணித AI ஜோதிடம்';
    } else if (text.includes('போஸ்டர்') || text.includes('விளம்பர') || text.includes('கார்டு') || text.includes('வீடியோ') || text.includes('poster')) {
      targetModule = 'media_studio';
      moduleLabel = 'AI விளம்பர போஸ்டர் & மீடியா ஸ்டுடியோ';
    } else if (text.includes('தொழில்') || text.includes('வணிக') || text.includes('கடை') || text.includes('business')) {
      targetModule = 'business';
      moduleLabel = 'வணிகம் & தொழில் பிரிவு';
    } else if (text.includes('சுற்றுலா') || text.includes('கோவில்') || text.includes('ஆன்மீக') || text.includes('temple')) {
      targetModule = 'spiritual';
      moduleLabel = 'ஆன்மீகம் & சுற்றுலா பிரிவு';
    }

    if (targetModule && onSelectModule) {
      setStatusMsg(`✅ "${moduleLabel}" திறக்கப்படுகிறது...`);
      speakTamil(`${moduleLabel} திறக்கப்படுகிறது.`);
      onSelectModule(targetModule);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setStatusMsg(`🗣️ தேடல்: "${text}" — கீழே உள்ள விரைவுச் சொற்களையோ பிரிவுகளையோ தேர்ந்தெடுக்கவும்.`);
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualQuery.trim()) return;
    setTranscript(manualQuery);
    routeByTamilSpeech(manualQuery.toLowerCase());
    setManualQuery('');
  };

  return (
    <div className="fixed bottom-52 sm:bottom-40 right-4 sm:right-6 z-50 flex flex-col items-end gap-2">
      {showBox && (
        <div className="w-72 sm:w-80 bg-white shadow-sm border border-emerald-200 text-slate-900 p-3.5 rounded-2xl shadow-2xl text-xs space-y-2.5 backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-emerald-800">🎙️ தமிழ் குரல் உதவியாளர்</span>
            <button
              type="button"
              onClick={() => {
                setShowBox(false);
                setStatusMsg('');
                setTranscript('');
                if (isListening && recognitionRef.current) {
                  recognitionRef.current.stop();
                }
                if (typeof window !== 'undefined' && window.speechSynthesis) {
                  window.speechSynthesis.cancel();
                }
              }}
              className="text-slate-500 hover:text-slate-900 font-bold cursor-pointer px-1"
            >
              ✕
            </button>
          </div>

          {transcript && (
            <p className="text-emerald-800 font-semibold">"{transcript}"</p>
          )}
          <p className="text-slate-700 leading-snug">{statusMsg}</p>

          {/* விரைவுச் சொல் சில்லுகள் */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setTranscript(chip.query);
                  routeByTamilSpeech(chip.query);
                }}
                className="bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 text-[10px] font-bold text-emerald-800 px-2 py-1 rounded-lg transition cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* மைக் வேலை செய்யாத போன்களிலும் டைப் செய்து தேடும் வசதி */}
          <form onSubmit={handleManualSubmit} className="flex gap-1.5 pt-1">
            <input
              type="text"
              value={manualQuery}
              onChange={(e) => setManualQuery(e.target.value)}
              placeholder="எ.கா: நிலம், பட்டா, கடன்..."
              className="flex-1 bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-900 text-xs focus:outline-none focus:border-emerald-200"
            />
            <button
              type="submit"
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-2.5 py-1.5 rounded-lg cursor-pointer"
            >
              தேடு
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={handleVoiceCommand}
        title="தமிழில் பேசித் தேட அழுத்தவும்"
        className={`flex items-center gap-2 px-3.5 py-2.5 rounded-full font-bold text-xs shadow-2xl border transition-all cursor-pointer ${
          isListening
            ? 'bg-red-600 text-white border-red-300 animate-pulse scale-105'
            : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-slate-900 border-emerald-200'
        }`}
      >
        <span className="text-base">{isListening ? '🛑' : '🎙️'}</span>
        <span>{isListening ? 'கேட்கிறது...' : 'தமிழில் பேசுக'}</span>
      </button>
    </div>
  );
}