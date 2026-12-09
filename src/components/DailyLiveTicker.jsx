import React, { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, Sprout, Sun, Clock, Radio } from 'lucide-react';

function getTodayTamilInfo() {
  const now = new Date();
  const istTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const dayIndex = istTime.getDay();

  const tamilDays = ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'];
  const tamilMonths = [
    'ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்',
    'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்'
  ];

  const panchangamByDay = {
    0: { nallaNeram: 'காலை 07:45 - 08:45 • மாலை 03:15 - 04:15', rahuKalam: 'மாலை 04:30 - 06:00' },
    1: { nallaNeram: 'காலை 06:15 - 07:15 • மாலை 04:45 - 05:45', rahuKalam: 'காலை 07:30 - 09:00' },
    2: { nallaNeram: 'காலை 07:45 - 08:45 • மாலை 04:45 - 05:45', rahuKalam: 'மதியம் 03:00 - 04:30' },
    3: { nallaNeram: 'காலை 09:15 - 10:15 • மாலை 04:45 - 05:45', rahuKalam: 'மதியம் 12:00 - 01:30' },
    4: { nallaNeram: 'காலை 10:30 - 11:30 • மாலை 04:45 - 05:45', rahuKalam: 'மதியம் 01:30 - 03:00' },
    5: { nallaNeram: 'காலை 09:15 - 10:15 • மாலை 04:45 - 05:45', rahuKalam: 'காலை 10:30 - 12:00' },
    6: { nallaNeram: 'காலை 07:45 - 08:45 • மாலை 04:45 - 05:45', rahuKalam: 'காலை 09:00 - 10:30' },
  };

  return {
    date: `${tamilDays[dayIndex]}, ${istTime.getDate()} ${tamilMonths[istTime.getMonth()]} ${istTime.getFullYear()}`,
    gold22k: '₹11,715 / கிராம்',
    mandiRate: 'தக்காளி ₹28 • சின்ன வெங்காயம் ₹54',
    nallaNeram: panchangamByDay[dayIndex].nallaNeram,
    rahuKalam: panchangamByDay[dayIndex].rahuKalam,
  };
}

export default function DailyLiveTicker() {
  const [rates, setRates] = useState(getTodayTamilInfo);

  useEffect(() => {
    fetch('/api/live-rates')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.date) setRates(data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto my-4 px-3">
      <div className="bg-white shadow-sm border border-emerald-200 rounded-2xl p-3.5 shadow-xl text-slate-900">
        {/* மேல் தலைப்பு */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2.5 text-xs">
          <span className="flex items-center gap-1.5 font-bold text-emerald-800">
            <Radio className="w-3.5 h-3.5 animate-pulse" /> LIVE PULSE
          </span>
          <span className="text-emerald-800 font-semibold">📅 {rates.date}</span>
        </div>

        {/* 4 லைவ் தகவல் கார்டுகள் */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          <div className="bg-slate-100 p-2.5 rounded-xl border border-emerald-200 flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-[11px]">22K ஆபரணத் தங்கம்</p>
              <p className="text-emerald-800 font-bold text-sm mt-0.5">{rates.gold22k}</p>
            </div>
            <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold">LIVE</span>
          </div>

          <div className="bg-slate-100 p-2.5 rounded-xl border border-emerald-200 flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-[11px]">கோயம்பேடு மண்டி</p>
              <p className="text-emerald-700 font-bold mt-0.5">{rates.mandiRate}</p>
            </div>
            <Sprout className="w-4 h-4 text-emerald-700 shrink-0" />
          </div>

          <div className="bg-slate-100 p-2.5 rounded-xl border border-emerald-200 flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-[11px]">இன்றைய நல்ல நேரம்</p>
              <p className="text-emerald-700 font-semibold mt-0.5">{rates.nallaNeram}</p>
            </div>
            <Sun className="w-4 h-4 text-emerald-800 shrink-0" />
          </div>

          <div className="bg-slate-100 p-2.5 rounded-xl border border-emerald-200 flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-[11px]">ராகு காலம்</p>
              <p className="text-emerald-800 font-semibold mt-0.5">{rates.rahuKalam}</p>
            </div>
            <Clock className="w-4 h-4 text-emerald-800 shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}