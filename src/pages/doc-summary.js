import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, FileSearch, Sparkles, Copy, Check, RefreshCw, Upload, FileCheck, X } from 'lucide-react';

export default function DocSummaryPage() {
  const [docType, setDocType] = useState('ec'); // 'ec', 'deed', 'govt'
  const [docText, setDocText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [attachedFile, setAttachedFile] = useState(null);

  // கோப்பு பதிவேற்றத்தைக் கையாளும் செயல்பாடு (File Upload Handler)
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAttachedFile(file);

    // உரைக் கோப்பாக (TXT) இருந்தால் நேரடியாகப் பெட்டியில் வாசித்து நிரப்புதல்
    if (file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (event) => {
        setDocText(event.target.result);
      };
      reader.readAsText(file);
    } else {
      // PDF அல்லது பிற கோப்புகளாக இருந்தால் பெயர் விவரங்களை உள்ளிடுதல்
      setDocText(`[கோப்பு பதிவேற்றப்பட்டது: ${file.name}]\n\nஆவணக் கோப்பு வெற்றியுடன் இணைக்கப்பட்டது. "AI மூலம் சுருக்கு" பட்டனை அழுத்தவும்.`);
    }
  };

  const removeFile = () => {
    setAttachedFile(null);
    setDocText('');
  };

  const handleSummarize = async (e) => {
    e.preventDefault();
    if (!docText.trim()) return;
    setLoading(true);

    try {
      const res = await fetch('/api/generate-doc-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ docType, docText }),
      });

      const data = await res.json();
      if (data.summary) {
        setSummary(data.summary);
      } else {
        setSummary('ஆவணத்தைச் சுருக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.');
      }
    } catch (error) {
      setSummary('தொடர்பு கொள்வதில் சிக்கல் ஏற்பட்டது.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        
        <Link 
          href="/ai-hub" 
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-sm transition"
        >
          <ArrowLeft className="w-4 h-4" /> AI சூப்பர் ஸ்டுடியோவிற்குத் திரும்ப
        </Link>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-teal-500/20 rounded-2xl border border-teal-500/30">
              <FileSearch className="w-7 h-7 text-teal-400" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold">AI ஆவண விளக்கவுரை 📜</h1>
              <p className="text-xs text-slate-400 mt-1">நிலப் பத்திரங்கள் & EC விவரங்களை எளிய தமிழில் சுருக்கிப் புரிந்துகொள்ளுங்கள்.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* படிவம் */}
          <form onSubmit={handleSummarize} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">ஆவண வகையைத் தேர்ந்தெடுக்கவும்:</label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setDocType('ec')}
                  className={`py-2 rounded-lg transition ${docType === 'ec' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  📄 EC (வில்லங்கம்)
                </button>
                <button
                  type="button"
                  onClick={() => setDocType('deed')}
                  className={`py-2 rounded-lg transition ${docType === 'deed' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  🏡 பத்திரங்கள்
                </button>
                <button
                  type="button"
                  onClick={() => setDocType('govt')}
                  className={`py-2 rounded-lg transition ${docType === 'govt' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  🏛️ அரசாணை
                </button>
              </div>
            </div>

            {/* கோப்பு பதிவேற்ற பகுதி (File Upload UI) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                கோப்பை அட்டாச் செய்யவும் (PDF / TXT):
              </label>
              
              {!attachedFile ? (
                <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-teal-200 hover:border-teal-400 rounded-xl bg-teal-50/50 hover:bg-teal-50 cursor-pointer transition p-3">
                  <div className="flex flex-col items-center justify-center">
                    <Upload className="w-5 h-5 text-teal-600 mb-1" />
                    <p className="text-xs font-bold text-slate-700">கோப்பைத் தேர்ந்தெடுக்க கிளிக் செய்யவும்</p>
                    <p className="text-[10px] text-slate-400">PDF, TXT ஆவணங்கள்</p>
                  </div>
                  <input 
                    type="file" 
                    accept=".pdf,.txt,.doc,.docx" 
                    onChange={handleFileUpload} 
                    className="hidden" 
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between p-3 bg-teal-50 border border-teal-200 rounded-xl">
                  <div className="flex items-center gap-2 truncate">
                    <FileCheck className="w-4 h-4 text-teal-600 shrink-0" />
                    <span className="text-xs font-bold text-slate-800 truncate">{attachedFile.name}</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={removeFile}
                    className="p-1 hover:bg-teal-100 rounded-lg text-slate-500 hover:text-red-600 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                அல்லது ஆவண உரையை இங்கே ஒட்டவும் (Paste Text):
              </label>
              <textarea 
                rows="6" 
                value={docText} 
                onChange={(e) => setDocText(e.target.value)}
                placeholder="எ.கா: EC விவரங்கள், சர்வே எண், அல்லது பத்திர வரிகளை இங்கே ஒட்டவும்..."
                className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition shadow-md flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? 'AI ஆய்வு செய்கிறது...' : 'AI மூலம் சுருக்கு 🔍'}
            </button>
          </form>

          {/* AI சுருக்கம் */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b pb-2 mb-3">
                <h2 className="text-sm font-extrabold text-slate-900">எளிய தமிழ் விளக்கம் 💡</h2>
                {summary && (
                  <button 
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-[11px] font-bold text-teal-600 hover:text-teal-800 bg-teal-50 px-2.5 py-1 rounded-lg transition"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'காப்பி செய்யப்பட்டது' : 'காப்பி செய்'}
                  </button>
                )}
              </div>
              <pre className="text-xs text-slate-800 font-sans whitespace-pre-wrap leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 min-h-[260px]">
                {summary || 'ஆவணக் கோப்பை அட்டாச் செய்து அல்லது உரையை உள்ளிட்டு "AI மூலம் சுருக்கு" பட்டனை அழுத்தவும்...'}
              </pre>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
