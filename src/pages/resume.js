import React, { useState, useEffect, useMemo } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function ResumeBuilder() {
  const [template, setTemplate] = useState('harvard'); 
  const [viewMode, setViewMode] = useState('resume'); 
  const [careerLevel, setCareerLevel] = useState('experienced'); 
  const [domain, setDomain] = useState('banking'); 

  const emptyForm = {
    fullName: '',
    jobTitle: '',
    phone: '',
    email: '',
    location: '',
    summary: '',
    achievements: '',
    experience: [
      { id: 1, title: '', company: '', location: '', period: '', responsibilities: '' }
    ],
    education: [
      { id: 1, degree: '', institution: '', location: '', year: '' }
    ],
    projects: [
      { id: 1, name: '', role: '', technologies: '', description: '' }
    ],
    skills: '',
    certifications: '',
    languages: ''
  };

  const [resumeData, setResumeData] = useState(emptyForm);
  const [isGenerating, setIsGenerating] = useState(false); 

  useEffect(() => {
    try {
      const saved = localStorage.getItem('nb_resume_user_data_v2');
      if (saved) {
        setResumeData(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleChange = (field, val) => {
    const updated = { ...resumeData, [field]: val };
    setResumeData(updated);
    try {
      localStorage.setItem('nb_resume_user_data_v2', JSON.stringify(updated));
    } catch (e) {}
  };

  // 100% Dynamic AI API Call with Safety Merge
  const handleAIConvert = async () => {
    setIsGenerating(true); 
    try {
      const response = await fetch('/api/generate-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData })
      });

      const result = await response.json();
      
      if (result.data) {
        setResumeData(prev => {
          const safeData = {
            ...prev,
            ...result.data,
            // AI தரும் role, desc -ஐ நமது UI-க்கு ஏற்ப மாற்றுதல் (Mapping) & Crash ஆகாமல் தடுத்தல்
            experience: Array.isArray(result.data.experience) ? result.data.experience.map((e, i) => ({
              id: i + 1,
              title: e.role || e.title || '',
              company: e.company || '',
              period: e.period || '',
              location: e.location || '',
              responsibilities: e.desc || e.responsibilities || ''
            })) : prev.experience,
            education: Array.isArray(result.data.education) ? result.data.education.map((e, i) => ({
              id: i + 1,
              ...e
            })) : prev.education,
            projects: Array.isArray(result.data.projects) ? result.data.projects.map((p, i) => ({
              id: i + 1,
              ...p
            })) : prev.projects,
          };
          localStorage.setItem('nb_resume_user_data_v2', JSON.stringify(safeData));
          return safeData;
        });
      }
    } catch (error) {
      console.error("AI Error:", error);
      alert("ஏதோ பிழை ஏற்பட்டுள்ளது. மீண்டும் முயற்சிக்கவும்.");
    } finally {
      setIsGenerating(false); 
    }
  };

  const addExperience = () => {
    setResumeData((prev) => ({
      ...prev,
      experience: [...(prev.experience || []), { id: Date.now(), title: '', company: '', location: '', period: '', responsibilities: '' }]
    }));
  };

  const updateExperience = (id, field, val) => {
    setResumeData((prev) => ({
      ...prev,
      experience: (prev.experience || []).map((item) => (item.id === id ? { ...item, [field]: val } : item))
    }));
  };

  const removeExperience = (id) => {
    setResumeData((prev) => ({
      ...prev,
      experience: (prev.experience || []).filter((item) => item.id !== id)
    }));
  };

  const addEducation = () => {
    setResumeData((prev) => ({
      ...prev,
      education: [...(prev.education || []), { id: Date.now(), degree: '', institution: '', location: '', year: '' }]
    }));
  };

  const updateEducation = (id, field, val) => {
    setResumeData((prev) => ({
      ...prev,
      education: (prev.education || []).map((item) => (item.id === id ? { ...item, [field]: val } : item))
    }));
  };

  const removeEducation = (id) => {
    setResumeData((prev) => ({
      ...prev,
      education: (prev.education || []).filter((item) => item.id !== id)
    }));
  };

  const addProject = () => {
    setResumeData((prev) => ({
      ...prev,
      projects: [...(prev.projects || []), { id: Date.now(), name: '', role: '', technologies: '', description: '' }]
    }));
  };

  const updateProject = (id, field, val) => {
    setResumeData((prev) => ({
      ...prev,
      projects: (prev.projects || []).map((item) => (item.id === id ? { ...item, [field]: val } : item))
    }));
  };

  const removeProject = (id) => {
    setResumeData((prev) => ({
      ...prev,
      projects: (prev.projects || []).filter((item) => item.id !== id)
    }));
  };

  // Safe ATS Score Calculation
  const atsScore = useMemo(() => {
    let score = 0;
    if (resumeData.fullName) score += 10;
    if (resumeData.phone && resumeData.email) score += 15;
    if (resumeData.summary && resumeData.summary.length > 40) score += 20;
    if (careerLevel === 'experienced') {
      if ((resumeData.experience || []).some(e => e.title && e.responsibilities)) score += 25;
    } else {
      if ((resumeData.projects || []).some(p => p.name)) score += 25;
    }
    if (resumeData.skills && resumeData.skills.length > 8) score += 15;
    if ((resumeData.education || []).some(e => e.degree)) score += 10;
    if (resumeData.achievements) score += 5;
    return Math.min(score, 100);
  }, [resumeData, careerLevel]);

  const handleReset = () => {
    if (confirm('அனைத்து உள்ளீடுகளையும் அழித்துவிட்டுப் புதிய படிவத்தைத் தொடங்க விரும்புகிறீர்களா?')) {
      setResumeData(emptyForm);
      try {
        localStorage.removeItem('nb_resume_user_data_v2');
      } catch (e) {}
    }
  };

       const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <Head>
        <title>{resumeData.fullName ? `${resumeData.fullName.trim().replace(/\s+/g, '_')}_Resume` : 'Universal ATS Resume Studio | நம்ம பூமி 360'}</title>
        <style dangerouslySetInnerHTML={{
          __html: `
            @media print {
              html, body { background-color: white !important; }
              body * { visibility: hidden; }
              #print-sheet, #print-sheet * { visibility: visible; }
              #print-sheet {
                position: absolute;
                left: 0;
                top: 0;
                width: 100% !important;
                min-height: 100vh !important;
                margin: 0 !important;
                padding: 10mm 14mm !important;
                box-shadow: none !important;
                border: none !important;
                background-color: white !important;
              }
              @page {
                size: A4 portrait;
                margin: 0mm;
              }
            }
          `
        }} />
      </Head>

      <header className="w-full bg-slate-900 border-b border-slate-800 px-4 py-3 sticky top-0 z-50 shadow-md print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-2.5 py-1 rounded text-sm transition">நம்ம பூமி 360</Link>
            <span className="text-slate-200 text-xs sm:text-sm font-semibold tracking-wide">Universal ATS Resume Studio</span>
            <div className="hidden md:flex items-center gap-1.5 bg-slate-800 border border-slate-700 px-2.5 py-0.5 rounded-full text-xs">
              <span className="text-slate-400">ATS Score:</span>
              <span className={`font-extrabold ${atsScore >= 80 ? 'text-emerald-400' : atsScore >= 50 ? 'text-amber-400' : 'text-rose-400'}`}>{atsScore}%</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <div className="flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-xs">
              <button onClick={() => setViewMode('resume')} className={`px-3 py-1 rounded font-medium transition ${viewMode === 'resume' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}>📄 Resume</button>
              <button onClick={() => setViewMode('coverletter')} className={`px-3 py-1 rounded font-medium transition ${viewMode === 'coverletter' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}>✉️ Cover</button>
            </div>

            {viewMode === 'resume' && (
              <div className="flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-xs">
                <button onClick={() => setTemplate('harvard')} className={`px-2.5 py-1 rounded font-medium transition ${template === 'harvard' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:text-white'}`}>Harvard</button>
                <button onClick={() => setTemplate('modern')} className={`px-2.5 py-1 rounded font-medium transition ${template === 'modern' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:text-white'}`}>Modern</button>
                <button onClick={() => setTemplate('wallstreet')} className={`px-2.5 py-1 rounded font-medium transition ${template === 'wallstreet' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:text-white'}`}>Wall St</button>
                <button onClick={() => setTemplate('minimalist')} className={`px-2.5 py-1 rounded font-medium transition ${template === 'minimalist' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:text-white'}`}>Tech</button>
              </div>
            )}

            <button onClick={handlePrint} className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded shadow flex items-center gap-1">🖨️ PDF</button>
            <button onClick={handleReset} className="text-xs text-rose-400 border border-rose-900/50 px-2 py-1 rounded">Reset</button>
          </div>
        </div>
      </header>

      <main className="min-h-screen bg-slate-950 text-slate-100 p-3 sm:p-6 print:p-0">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4 print:hidden shadow-xl">
            
            <div className="bg-slate-800/90 p-3 rounded-lg border border-slate-700 flex justify-between">
              <span className="text-xs font-bold text-slate-300">விண்ணப்பதாரர் நிலை:</span>
              <div className="flex bg-slate-900 p-0.5 rounded border border-slate-700 text-xs">
                <button type="button" onClick={() => setCareerLevel('experienced')} className={`px-2 py-1 rounded ${careerLevel === 'experienced' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400'}`}>Experienced</button>
                <button type="button" onClick={() => setCareerLevel('fresher')} className={`px-2 py-1 rounded ${careerLevel === 'fresher' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400'}`}>Fresher</button>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-950 to-slate-900 p-3.5 rounded border border-emerald-500/40 flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-emerald-400 block">🪄 AI Universal Formatter</span>
                <span className="text-[11px] text-slate-400">தங்கிலீஷை சர்வதேச தரத்தில் மாற்றும்</span>
              </div>
              <button onClick={handleAIConvert} disabled={isGenerating} className={`font-bold text-xs px-3 py-2 rounded shadow transition ${isGenerating ? 'bg-slate-700 text-slate-400' : 'bg-emerald-600 text-white hover:bg-emerald-500'}`}>
                {isGenerating ? 'AI சிந்தித்துக் கொண்டிருக்கிறது... ⏳' : 'உலகத் தரமாக மாற்று'}
              </button>
            </div>

            {/* 1. Personal Details */}
            <div>
              <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">1. தனிநபர் & தொடர்பு விவரங்கள்</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                <input type="text" placeholder="முழுப் பெயர் (Full Name)" value={resumeData.fullName || ''} onChange={(e) => handleChange('fullName', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-white" />
                <input type="text" placeholder="பணிப் பதவி (Job Title)" value={resumeData.jobTitle || ''} onChange={(e) => handleChange('jobTitle', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-white" />
                <input type="text" placeholder="தொலைபேசி எண்" value={resumeData.phone || ''} onChange={(e) => handleChange('phone', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-white" />
                <input type="email" placeholder="மின்னஞ்சல் முகவரி" value={resumeData.email || ''} onChange={(e) => handleChange('email', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-white" />
                <input type="text" placeholder="இருப்பிடம் (City, Country)" value={resumeData.location || ''} onChange={(e) => handleChange('location', e.target.value)} className="w-full sm:col-span-2 bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-white" />
              </div>
            </div>

            {/* 2. Summary */}
            <div>
              <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">2. சுருக்கக் குறிப்பு (Executive Summary)</h2>
              <textarea rows="2" placeholder="சுருக்கக் குறிப்பு..." value={resumeData.summary || ''} onChange={(e) => handleChange('summary', e.target.value)} className="w-full mt-1.5 bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-white" />
            </div>

            {/* 3. Achievements */}
            <div>
              <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">3. {careerLevel === 'fresher' ? 'கல்வி சிறப்புகள் & சாதனைகள்' : 'முக்கிய சாதனைகள் (Key Milestones)'}</h2>
              <textarea rows="3" placeholder="ஒவ்வொரு வரியிலும் ஒரு சாதனை..." value={resumeData.achievements || ''} onChange={(e) => handleChange('achievements', e.target.value)} className="w-full mt-1.5 bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-white" />
            </div>

            {/* 4. Experience (Crash Fixed here!) */}
            {careerLevel === 'experienced' && (
              <div>
                <div className="flex justify-between items-center">
                  <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">4. பணி அனுபவம் (Experience)</h2>
                  <button type="button" onClick={addExperience} className="text-[11px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded border border-slate-700">+ அனுபவம் சேர்</button>
                </div>
                {(resumeData.experience || []).map((exp, idx) => (
                  <div key={exp.id} className="mt-2 p-2.5 bg-slate-800/60 rounded border border-slate-700/80 space-y-2">
                    <div className="flex justify-between items-center text-[11px] text-slate-400">
                      <span>அனுபவம் #{idx + 1}</span>
                      {(resumeData.experience || []).length > 1 && <button onClick={() => removeExperience(exp.id)} className="text-rose-400">நீக்கு</button>}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <input type="text" placeholder="பதவி" value={exp.title || ''} onChange={(e) => updateExperience(exp.id, 'title', e.target.value)} className="bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                      <input type="text" placeholder="நிறுவனம்" value={exp.company || ''} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} className="bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                      <input type="text" placeholder="கால அளவு" value={exp.period || ''} onChange={(e) => updateExperience(exp.id, 'period', e.target.value)} className="bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                      <input type="text" placeholder="இடம்" value={exp.location || ''} onChange={(e) => updateExperience(exp.id, 'location', e.target.value)} className="bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                    </div>
                    <textarea rows="3" placeholder="பொறுப்புகள் மற்றும் சாதனைகள்..." value={exp.responsibilities || ''} onChange={(e) => updateExperience(exp.id, 'responsibilities', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                  </div>
                ))}
              </div>
            )}

            {/* 5. Education */}
            <div>
              <div className="flex justify-between items-center">
                <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">5. கல்வி விவரம் (Education)</h2>
                <button type="button" onClick={addEducation} className="text-[11px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded border border-slate-700">+ கல்வி சேர்</button>
              </div>
              {(resumeData.education || []).map((edu, idx) => (
                <div key={edu.id} className="mt-2 p-2.5 bg-slate-800/60 rounded border border-slate-700/80 space-y-1.5">
                  <div className="flex justify-between items-center text-[11px] text-slate-400">
                    <span>கல்வி #{idx + 1}</span>
                    {(resumeData.education || []).length > 1 && <button onClick={() => removeEducation(edu.id)} className="text-rose-400">நீக்கு</button>}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <input type="text" placeholder="படிப்பு" value={edu.degree || ''} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} className="bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                    <input type="text" placeholder="கல்லூரி / பள்ளி" value={edu.institution || ''} onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)} className="bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                    <input type="text" placeholder="வருடம்" value={edu.year || ''} onChange={(e) => updateEducation(edu.id, 'year', e.target.value)} className="bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                    <input type="text" placeholder="இடம்" value={edu.location || ''} onChange={(e) => updateEducation(edu.id, 'location', e.target.value)} className="bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                  </div>
                </div>
              ))}
            </div>

            {/* 6. Projects */}
            <div>
              <div className="flex justify-between items-center">
                <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">6. திட்டங்கள் (Projects)</h2>
                <button type="button" onClick={addProject} className="text-[11px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded border border-slate-700">+ திட்டம் சேர்</button>
              </div>
              {(resumeData.projects || []).map((proj, idx) => (
                <div key={proj.id} className="mt-2 p-2.5 bg-slate-800/60 rounded border border-slate-700/80 space-y-1.5">
                  <div className="flex justify-between items-center text-[11px] text-slate-400">
                    <span>திட்டம் #{idx + 1}</span>
                    {(resumeData.projects || []).length > 1 && <button onClick={() => removeProject(proj.id)} className="text-rose-400">நீக்கு</button>}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <input type="text" placeholder="திட்டப் பெயர்" value={proj.name || ''} onChange={(e) => updateProject(proj.id, 'name', e.target.value)} className="bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                    <input type="text" placeholder="பங்கு (Role)" value={proj.role || ''} onChange={(e) => updateProject(proj.id, 'role', e.target.value)} className="bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                  </div>
                  <input type="text" placeholder="தொழில்நுட்பங்கள்" value={proj.technologies || ''} onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                  <textarea rows="1" placeholder="திட்ட விளக்கம்" value={proj.description || ''} onChange={(e) => updateProject(proj.id, 'description', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded p-1 text-xs text-white" />
                </div>
              ))}
            </div>

            {/* 7. Skills & Languages */}
            <div>
              <h2 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">7. திறன்கள் & மொழிகள்</h2>
              <div className="space-y-2 mt-1.5">
                <input type="text" placeholder="திறன்கள் (கமாவால் பிரிக்கவும்)" value={resumeData.skills || ''} onChange={(e) => handleChange('skills', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-white" />
                <input type="text" placeholder="சான்றிதழ்கள்" value={resumeData.certifications || ''} onChange={(e) => handleChange('certifications', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-white" />
                <input type="text" placeholder="மொழிகள்" value={resumeData.languages || ''} onChange={(e) => handleChange('languages', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-white" />
              </div>
            </div>

          </div>

          <div className="lg:col-span-7 flex justify-center w-full overflow-x-auto">
            <div id="print-sheet" className={`w-full max-w-[210mm] bg-white text-slate-950 rounded shadow-2xl p-7 sm:p-9 text-[12px] sm:text-[12.5px] leading-[1.4] border border-slate-300 print:shadow-none print:border-none ${template === 'harvard' || template === 'wallstreet' ? 'font-serif' : 'font-sans'}`}>
              {viewMode === 'coverletter' ? (
                <div className="space-y-4 text-slate-900 leading-relaxed font-serif">
                  <div className="border-b-2 border-slate-900 pb-3">
                    <h1 className="text-2xl font-extrabold uppercase tracking-tight text-slate-950">{resumeData.fullName || 'YOUR NAME'}</h1>
                    <p className="text-xs font-bold text-slate-800 uppercase tracking-widest mt-0.5">{resumeData.jobTitle || (careerLevel === 'fresher' ? 'GRADUATE APPLICANT' : 'EXECUTIVE LEADER')}</p>
                    <div className="text-[11px] text-slate-600 mt-1 flex gap-3">
                      <span>{resumeData.phone}</span><span>•</span><span>{resumeData.email}</span><span>•</span><span>{resumeData.location}</span>
                    </div>
                  </div>
                  <div className="text-[11.5px] text-slate-600 pt-1">Date: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                  <div className="text-[12px] font-semibold text-slate-900">To,<br />The Hiring Team & Selection Committee,<br />Recruitment Department</div>
                  <div className="text-[12.5px] font-bold text-slate-950">Subject: Application for {resumeData.jobTitle || 'Professional Role'} — {resumeData.fullName}</div>
                  <p className="text-justify">Dear Hiring Leadership,</p>
                  <p className="text-justify">{resumeData.summary || 'I am writing to express my enthusiastic interest in joining your esteemed organization...'}</p>
                  {resumeData.achievements && (
                    <div className="bg-slate-50 border-l-4 border-slate-800 p-3 my-2 text-[11.5px] italic text-slate-800">
                      <strong>Highlighted Career Milestone:</strong>
                      <div className="mt-1">{resumeData.achievements.split('\n')[0]}</div>
                    </div>
                  )}
                  <p className="text-justify">I welcome the opportunity to discuss how my disciplined work ethic, domain expertise, and dedication will create immediate and enduring value for your organization.</p>
                  <div className="pt-4">Sincerely,<br /><br /><strong className="text-slate-950 text-sm tracking-wide uppercase">{resumeData.fullName || 'Your Name'}</strong><br /><span className="text-xs text-slate-700">{resumeData.jobTitle}</span></div>
                </div>
              ) : (
                <div>
                  <div className={`pb-2.5 ${template === 'wallstreet' ? 'border-b-4 border-navy-900 pb-3' : 'text-center'}`}>
                    <h1 className={`font-extrabold uppercase tracking-tight text-slate-950 ${template === 'wallstreet' ? 'text-2xl text-left text-blue-950' : 'text-2xl sm:text-3xl'}`}>{resumeData.fullName || 'YOUR NAME'}</h1>
                    {resumeData.jobTitle && <p className={`text-xs sm:text-sm font-bold uppercase tracking-widest mt-0.5 ${template === 'wallstreet' ? 'text-left text-blue-900' : 'text-slate-800'}`}>{resumeData.jobTitle}</p>}
                    <div className={`flex flex-wrap items-center gap-x-2.5 text-[11px] font-medium text-slate-700 mt-1.5 ${template === 'wallstreet' ? 'justify-start' : 'justify-center'}`}>
                      {resumeData.phone && <span>{resumeData.phone}</span>}
                      {resumeData.email && <><span>•</span><span>{resumeData.email}</span></>}
                      {resumeData.location && <><span>•</span><span>{resumeData.location}</span></>}
                    </div>
                    {template === 'modern' && <div className="w-full h-1 bg-emerald-600 mt-2.5 rounded-full" />}
                    {template === 'harvard' && <hr className="border-t-2 border-slate-900 mt-2.5" />}
                    {template === 'wallstreet' && <div className="w-full h-0.5 bg-blue-950 mt-2" />}
                    {template === 'minimalist' && <hr className="border-t border-slate-300 mt-2" />}
                  </div>

                  {template === 'minimalist' ? (
                    <div className="grid grid-cols-12 gap-5 mt-3">
                      <div className="col-span-4 border-r border-slate-200 pr-3 space-y-3">
                        {resumeData.skills && <div><h2 className="text-[11.5px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">Skills</h2><p className="text-[11px] text-slate-800 leading-relaxed">{resumeData.skills}</p></div>}
                        {(resumeData.education || []).some(e => e.degree) && <div><h2 className="text-[11.5px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">Education</h2>{(resumeData.education || []).map(edu => edu.degree && <div key={edu.id} className="text-[11px] mt-1"><div className="font-bold">{edu.degree}</div><div className="italic text-slate-600">{edu.institution}</div><div className="text-slate-500">{edu.year}</div></div>)}</div>}
                        {resumeData.certifications && <div><h2 className="text-[11.5px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">Certifications</h2><p className="text-[11px] text-slate-800">{resumeData.certifications}</p></div>}
                        {resumeData.languages && <div><h2 className="text-[11.5px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">Languages</h2><p className="text-[11px] text-slate-800">{resumeData.languages}</p></div>}
                      </div>
                      <div className="col-span-8 space-y-3">
                        {resumeData.summary && <div><h2 className="text-[11.5px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">Summary</h2><p className="text-[11.5px] text-justify leading-relaxed">{resumeData.summary}</p></div>}
                        {resumeData.achievements && <div><h2 className="text-[11.5px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">{careerLevel === 'fresher' ? 'Academic Honors' : 'Key Milestones'}</h2><ul className="list-disc ml-4 text-[11.5px] space-y-0.5">{resumeData.achievements.split('\n').filter(Boolean).map((a, i) => <li key={i}>{a}</li>)}</ul></div>}
                        {careerLevel === 'fresher' && (resumeData.projects || []).some(p => p.name) && <div><h2 className="text-[11.5px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">Key Projects</h2>{(resumeData.projects || []).map(proj => proj.name && <div key={proj.id} className="mt-1"><div className="font-bold text-[11.5px]">{proj.name} | {proj.technologies}</div><p className="text-[11px] text-slate-700">{proj.description}</p></div>)}</div>}
                        {careerLevel === 'experienced' && (resumeData.experience || []).some(e => e.title) && <div><h2 className="text-[11.5px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">Experience</h2>{(resumeData.experience || []).map(exp => exp.title && <div key={exp.id} className="mt-1.5"><div className="flex justify-between font-bold text-[11.5px]"><span>{exp.title}</span><span className="text-slate-600 font-normal">{exp.period}</span></div><div className="italic text-slate-700 text-[11px]">{exp.company} - {exp.location}</div>{exp.responsibilities && <ul className="list-disc ml-4 text-[11px] mt-0.5 space-y-0.5">{exp.responsibilities.split('\n').filter(Boolean).map((r, i) => <li key={i}>{r}</li>)}</ul>}</div>)}</div>}
                      </div>
                    </div>
                  ) : (
                    <div>
                      {resumeData.summary && <div className="mt-3"><h2 className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-wider pb-0.5 mb-1 ${template === 'wallstreet' ? 'text-blue-950 border-b-2 border-blue-900/60 font-sans' : 'text-slate-950 border-b border-slate-400'}`}>{careerLevel === 'fresher' ? 'Professional Summary' : 'Executive Summary'}</h2><p className="text-slate-900 text-justify font-normal leading-relaxed">{resumeData.summary}</p></div>}
                      {resumeData.achievements && <div className="mt-3"><h2 className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-wider pb-0.5 mb-1 ${template === 'wallstreet' ? 'text-blue-950 border-b-2 border-blue-900/60 font-sans' : 'text-slate-950 border-b border-slate-400'}`}>{careerLevel === 'fresher' ? 'Academic Honors & Key Highlights' : 'Key Career Milestones & Achievements'}</h2><ul className="list-disc ml-5 space-y-1 text-slate-900">{resumeData.achievements.split('\n').filter(Boolean).map((bullet, idx) => <li key={idx} className="leading-snug">{bullet}</li>)}</ul></div>}
                      {careerLevel === 'fresher' && (
                        <>
                          {(resumeData.education || []).some(e => e.degree) && <div className="mt-3"><h2 className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-wider pb-0.5 mb-1 ${template === 'wallstreet' ? 'text-blue-950 border-b-2 border-blue-900/60 font-sans' : 'text-slate-950 border-b border-slate-400'}`}>Education & Academic Credentials</h2><div className="space-y-1 mt-1">{(resumeData.education || []).map(edu => edu.degree && <div key={edu.id} className="flex justify-between items-baseline"><span className="font-bold text-[12.5px]">{edu.degree} — <span className="font-normal italic">{edu.institution}, {edu.location}</span></span><span className="text-[11px] font-semibold text-slate-700">{edu.year}</span></div>)}</div></div>}
                          {(resumeData.projects || []).some(p => p.name) && <div className="mt-3"><h2 className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-wider pb-0.5 mb-1 ${template === 'wallstreet' ? 'text-blue-950 border-b-2 border-blue-900/60 font-sans' : 'text-slate-950 border-b border-slate-400'}`}>Capstone & Technical Projects</h2><div className="space-y-1.5 mt-1">{(resumeData.projects || []).map(proj => proj.name && <div key={proj.id}><div className="flex justify-between items-baseline font-bold text-slate-950"><span>{proj.name} {proj.role && <span className="font-normal italic text-slate-600">| {proj.role}</span>}</span><span className="text-[11px] text-slate-600 font-mono">{proj.technologies}</span></div>{proj.description && <p className="text-slate-800 text-[11.5px] mt-0.5">{proj.description}</p>}</div>)}</div></div>}
                        </>
                      )}
                      {careerLevel === 'experienced' && (resumeData.experience || []).some(e => e.title || e.company) && <div className="mt-3"><h2 className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-wider pb-0.5 mb-1 ${template === 'wallstreet' ? 'text-blue-950 border-b-2 border-blue-900/60 font-sans' : 'text-slate-950 border-b border-slate-400'}`}>Professional Experience</h2><div className="space-y-2.5 mt-1">{(resumeData.experience || []).map((exp) => ((exp.title || exp.company) && <div key={exp.id}><div className="flex justify-between items-baseline font-bold text-slate-950 text-[12.5px] sm:text-[13px]"><span>{exp.title}</span><span className="text-[11px] font-semibold text-slate-700 whitespace-nowrap">{exp.period}</span></div><div className="flex justify-between items-baseline text-slate-700 italic text-[11.5px] font-medium"><span>{exp.company}</span><span>{exp.location}</span></div>{exp.responsibilities && <ul className="list-disc ml-5 mt-1 space-y-1 text-slate-900">{exp.responsibilities.split('\n').filter(Boolean).map((resp, i) => <li key={i} className="leading-snug">{resp}</li>)}</ul>}</div>))}</div></div>}
                      {careerLevel === 'experienced' && (resumeData.education || []).some(e => e.degree || e.institution) && <div className="mt-3"><h2 className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-wider pb-0.5 mb-1 ${template === 'wallstreet' ? 'text-blue-950 border-b-2 border-blue-900/60 font-sans' : 'text-slate-950 border-b border-slate-400'}`}>Education & Credentials</h2><div className="space-y-1 mt-1">{(resumeData.education || []).map((edu) => ((edu.degree || edu.institution) && <div key={edu.id} className="flex justify-between items-baseline gap-2"><div className="text-slate-900 leading-snug"><span className="font-bold text-[12.5px]">{edu.degree}</span>{edu.institution && <span className="italic font-medium"> — {edu.institution}</span>}{edu.location && <span className="text-slate-600 text-[11px]">, {edu.location}</span>}</div>{edu.year && <span className="text-[11px] text-slate-700 whitespace-nowrap font-semibold">{edu.year}</span>}</div>))}</div></div>}
                      {careerLevel === 'experienced' && (resumeData.projects || []).some(p => p.name) && <div className="mt-3"><h2 className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-wider pb-0.5 mb-1 ${template === 'wallstreet' ? 'text-blue-950 border-b-2 border-blue-900/60 font-sans' : 'text-slate-950 border-b border-slate-400'}`}>Key Projects</h2><div className="space-y-1.5 mt-1">{(resumeData.projects || []).map((proj) => (proj.name && <div key={proj.id}><div className="flex justify-between items-baseline"><span className="font-bold text-slate-950 text-[12.5px]">{proj.name} {proj.role && <span className="font-normal italic text-slate-700 text-[11.5px]">| {proj.role}</span>}</span>{proj.technologies && <span className="text-[11px] text-slate-600 font-mono">{proj.technologies}</span>}</div>{proj.description && <p className="text-slate-800 text-[11.5px] mt-0.5 leading-snug">{proj.description}</p>}</div>))}</div></div>}
                      {resumeData.skills && <div className="mt-3"><h2 className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-wider pb-0.5 mb-1 ${template === 'wallstreet' ? 'text-blue-950 border-b-2 border-blue-900/60 font-sans' : 'text-slate-950 border-b border-slate-400'}`}>Core Competencies & Professional Skills</h2><p className="text-slate-900 font-medium text-[12px] mt-1 leading-relaxed">{resumeData.skills}</p></div>}
                      {resumeData.certifications && <div className="mt-3"><h2 className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-wider pb-0.5 mb-1 ${template === 'wallstreet' ? 'text-blue-950 border-b-2 border-blue-900/60 font-sans' : 'text-slate-950 border-b border-slate-400'}`}>Certifications & Professional Credentials</h2><ul className="list-disc ml-5 mt-1 space-y-0.5 text-slate-900">{resumeData.certifications.split('\n').filter(Boolean).map((cert, idx) => <li key={idx} className="leading-snug">{cert}</li>)}</ul></div>}
                      {resumeData.languages && <div className="mt-3"><h2 className={`text-[12px] sm:text-[13px] font-bold uppercase tracking-wider pb-0.5 mb-1 ${template === 'wallstreet' ? 'text-blue-950 border-b-2 border-blue-900/60 font-sans' : 'text-slate-950 border-b border-slate-400'}`}>Languages</h2><p className="text-slate-800 text-[12px] mt-1 font-medium">{resumeData.languages}</p></div>}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
