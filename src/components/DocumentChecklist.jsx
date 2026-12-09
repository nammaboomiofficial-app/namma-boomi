'use client';
import { useState, useRef } from 'react';
import checklistData from '../data/documentChecklistData.json';
import { getWhatsAppUrl } from '../config';

const DOC_GOVT_PORTALS = [
  { label: 'பட்டா / சிட்டா / அ-பதிவேடு (TN e-Services)', url: 'https://eservices.tn.gov.in/' },
  { label: 'வில்லங்கச் சான்று EC (TNREGINET)', url: 'https://tnreginet.gov.in/' },
  { label: 'உத்யம் MSME சான்று (Udyam)', url: 'https://udyamregistration.gov.in/' },
  { label: 'வருமானம் / சாதி / வாரிசு சான்று (e-Sevai)', url: 'https://www.tnesevai.tn.gov.in/' }
];

export default function DocumentChecklist() {
  const [selectedLoanId, setSelectedLoanId] = useState(checklistData.loanCategories[0].id);
  const [checkedDocs, setCheckedDocs] = useState({});
  const [uploadedFiles, setUploadedFiles] = useState({});
  const fileInputRefs = useRef({});

  const activeCategory = checklistData.loanCategories.find((cat) => cat.id === selectedLoanId);

  const toggleDoc = (docId) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docId]: !prev[docId]
    }));
  };

  const handleFileUpload = (docId, event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFiles((prev) => ({
        ...prev,
        [docId]: file.name
      }));
      setCheckedDocs((prev) => ({
        ...prev,
        [docId]: true
      }));
    }
  };

  const triggerFileInput = (e, docId) => {
    e.stopPropagation();
    if (fileInputRefs.current[docId]) {
      fileInputRefs.current[docId].click();
    }
  };

  const totalDocs = activeCategory?.requiredDocs.length || 0;
  const readyDocs = activeCategory?.requiredDocs.filter((doc) => checkedDocs[doc.id]).length || 0;
  const progressPercent = totalDocs > 0 ? Math.round((readyDocs / totalDocs) * 100) : 0;

  const mandatoryDocs = activeCategory?.requiredDocs.filter((doc) => doc.mandatory) || [];
  const allMandatoryReady =
    mandatoryDocs.length > 0 && mandatoryDocs.every((doc) => checkedDocs[doc.id]);

  // WhatsApp-ல் பகிரும் செயல்பாடு
  const handleShareWhatsApp = () => {
    const readyList = activeCategory?.requiredDocs
      .filter((doc) => checkedDocs[doc.id])
      .map((doc) => `✅ ${doc.name} ${uploadedFiles[doc.id] ? `(${uploadedFiles[doc.id]})` : ''}`)
      .join('\n');

    const pendingList = activeCategory?.requiredDocs
      .filter((doc) => !checkedDocs[doc.id])
      .map((doc) => `⏳ ${doc.name}`)
      .join('\n');

    const message = `📋 *நம்ம பூமி 360 - கடன் ஆவணங்கள் சரிபார்ப்பு விபரம்*

📂 *கடன் பிரிவு:* ${activeCategory?.title}
📊 *தயார் நிலை:* ${readyDocs}/${totalDocs} (${progressPercent}%)

*தயாராக உள்ள ஆவணங்கள்:*
${readyList || 'எதுவுமில்லை'}

*நிலுவையில் உள்ள ஆவணங்கள்:*
${pendingList || 'அனைத்தும் தயாராக உள்ளன!'}

இதை சரிபார்த்து அடுத்தகட்ட கடன் அனுமதிக்கு உதவவும்.`;

    window.open(getWhatsAppUrl(message, ''), '_blank');
  };

  return (
    <div className="w-full max-w-5xl mx-auto my-8 p-6 bg-white border border-slate-200 rounded-3xl backdrop-blur-xl shadow-2xl text-slate-900">
      {/* தலைப்பு பகுதி */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            📂 ஆவண தயாரிப்பு வழிகாட்டி
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
            கடன் ஒப்புதலுக்கான ஆவணங்கள் சரிபார்ப்புப் பட்டியல்
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            உங்கள் கடனுக்குத் தேவையான ஆவணங்களை முன்கூட்டியே சரிபார்த்து உடனடி ஒப்புதலைப் பெறுங்கள்.
          </p>
        </div>

        {/* முன்னேற்ற நிலை (Progress Bar) */}
        <div className="w-full sm:w-52 bg-slate-50 p-3 rounded-2xl border border-slate-200/60 text-right">
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="text-slate-500">தயார் நிலை:</span>
            <span className="font-bold text-emerald-700">
              {readyDocs} / {totalDocs} ({progressPercent}%)
            </span>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          {allMandatoryReady && (
            <span className="text-[10px] font-bold text-emerald-800 block mt-1.5">
              🎉 கட்டாய ஆவணங்கள் அனைத்தும் தயார்!
            </span>
          )}
        </div>
      </div>

      {/* கடன் வகை தேர்வுகள் (Tabs) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
        {checklistData.loanCategories.map((category) => {
          const isActive = category.id === selectedLoanId;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedLoanId(category.id)}
              className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald-500/15 border-emerald-500 text-slate-900 shadow-lg shadow-emerald-500/10'
                  : 'bg-white border-slate-200 text-slate-800 hover:bg-emerald-50/40 hover:border-emerald-300 hover:text-slate-900'
              }`}
            >
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border mb-1.5 inline-block ${
                  isActive
                    ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}
              >
                {category.badge}
              </span>
              <div className="font-bold text-xs sm:text-sm">{category.title}</div>
            </button>
          );
        })}
      </div>

      {/* ஆவணங்களின் பட்டியல் */}
      <div className="space-y-3">
        {activeCategory?.requiredDocs.map((doc, idx) => {
          const isDone = !!checkedDocs[doc.id];
          const fileName = uploadedFiles[doc.id];

          return (
            <div
              key={doc.id}
              onClick={() => toggleDoc(doc.id)}
              className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none ${
                isDone
                  ? 'bg-emerald-50 border-emerald-300 text-slate-900'
                  : 'bg-slate-100/50 border-slate-200 text-slate-600 hover:border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={() => toggleDoc(doc.id)}
                  className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                />
                <div>
                  <span className="text-xs font-semibold">
                    {idx + 1}. {doc.name}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      வகை: {doc.type}
                    </span>
                    {doc.mandatory ? (
                      <span className="text-[10px] text-red-400 font-bold">* கட்டாயம்</span>
                    ) : (
                      <span className="text-[10px] text-slate-500">கூடுதல் ஆவணம்</span>
                    )}
                    {fileName && (
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-700/50 px-2 py-0.5 rounded truncate max-w-[160px]">
                        📎 {fileName}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* பதிவேற்ற பொத்தான் & நிலை */}
              <div className="flex items-center gap-3 justify-end sm:justify-start">
                <input
                  type="file"
                  ref={(el) => (fileInputRefs.current[doc.id] = el)}
                  onChange={(e) => handleFileUpload(doc.id, e)}
                  accept=".pdf,image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={(e) => triggerFileInput(e, doc.id)}
                  className="text-[11px] font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 px-2.5 py-1 rounded-lg transition flex items-center gap-1 shadow cursor-pointer"
                >
                  📤 {fileName ? 'மாற்றுக' : 'பதிவேற்றுக'}
                </button>

                <div className="text-xs font-bold min-w-[75px] text-right">
                  {isDone ? (
                    <span className="text-emerald-700">✓ தயார்</span>
                  ) : (
                    <span className="text-slate-500">நிலுவை</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* அரசு ஆவண பதிவிறக்க நேரடி லிங்க்குகள் */}
      <div className="mt-6 pt-5 border-t border-slate-200 space-y-2.5">
        <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block">
          🏛️ ஆவணங்கள் இல்லையா? அதிகாரப்பூர்வ அரசு தளங்களில் உடனே பதிவிறக்கவும்:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {DOC_GOVT_PORTALS.map((portal) => (
            <a
              key={portal.url}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 bg-slate-50 hover:bg-white shadow-sm border border-slate-200 hover:border-emerald-300 px-3 py-2 rounded-xl text-[11px] text-slate-700 hover:text-emerald-800 transition"
            >
              <span>{portal.label}</span>
              <span className="text-emerald-700 font-bold shrink-0">↗</span>
            </a>
          ))}
        </div>
      </div>

      {/* A4 பிரிண்ட் & WhatsApp பகிர்வு பொத்தான்கள் */}
      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition flex items-center gap-2 cursor-pointer"
        >
          <span>🖨️</span> A4 PDF பிரிண்ட்
        </button>
        <button
          type="button"
          onClick={handleShareWhatsApp}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition flex items-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
        >
          <span>📲</span> வாட்ஸ்அப்பில் பட்டியலைப் பகிர்க (WhatsApp Share)
        </button>
      </div>
    </div>
  );
}