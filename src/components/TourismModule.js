import React, { useState, useMemo } from 'react';
import circuitsData from '../data/circuitsData.json';
import districtsDirectory from '../data/districtsData.json';
import { getWhatsAppUrl } from '../config';

const GOVT_TOURISM_PORTALS = [
  {
    code: 'TTDC TAMIL NADU',
    name: 'தமிழ்நாடு சுற்றுலா வளர்ச்சிக் கழகம் (TTDC Hotels & Tours)',
    tag: 'அரசு தங்கும் விடுதிகள் & பேக்கேஜ் டூர்',
    url: 'https://www.ttdconline.com/'
  },
  {
    code: 'TN FOREST ECO-TOUR',
    name: 'தமிழ்நாடு வனத்துறை சூழல் சுற்றுலா (Mudumalai / Topslip / Valparai)',
    tag: 'வனவிலங்கு சஃபாரி & காட்டேஜ் புக்கிங்',
    url: 'https://www.forests.tn.gov.in/'
  },
  {
    code: 'KANYAKUMARI FERRY',
    name: 'கன்னியாகுமரி விவேகானந்தர் பாறை & திருவள்ளுவர் சிலை படகு புக்கிங்',
    tag: 'பூம்புகார் கப்பல் போக்குவரத்துக் கழகம்',
    url: 'https://www.tamilnadutourism.tn.gov.in/'
  },
  {
    code: 'IRCTC TOURISM',
    name: 'IRCTC ரயில் சுற்றுலா & பாரத் கௌரவ் ஆன்மீக ரயில்கள்',
    tag: 'இந்திய ரயில்வே சுற்றுலாத் தளம்',
    url: 'https://www.irctctourism.com/'
  }
];

export default function TourismModule({ setCurrentModule }) {
  const [activeTab, setActiveTab] = useState('planner'); // 'planner' | 'ai_trip' | 'districts' | 'highway' | 'expenses'
  const [selectedCircuit, setSelectedCircuit] = useState('navagraha');
  const [selectedDistrict, setSelectedDistrict] = useState('சென்னை');
  const [selectedHighway, setSelectedHighway] = useState('nh45');
  const [travelersCount, setTravelersCount] = useState(4);
  const [searchQuery, setSearchQuery] = useState('');

  // AI தனிப்பயன் பயணத் திட்டமிடல் (Custom AI Trip Planner)
  const [aiTripForm, setAiTripForm] = useState({
    fromCity: 'சென்னை',
    destination: 'ஊட்டி & முதுமலை (நீலகிரி)',
    days: '3 நாட்கள் / 2 இரவுகள்',
    tripStyle: 'குடும்பச் சுற்றுலா & இயற்கை காட்சிகள்'
  });
  const [aiTripPlan, setAiTripPlan] = useState('');
  const [isAiTripLoading, setIsAiTripLoading] = useState(false);

  const highwayDirectory = {
    nh45: {
      name: 'NH 45 (GST சாலை) - சென்னை ➔ திருச்சி ➔ மதுரை ➔ தென் தமிழகம்',
      subtitle: 'தமிழ்நாட்டின் மிக பரபரப்பான முதன்மை நெடுஞ்சாலை (4 & 6 வழிச்சாலை)',
      distance: '~460 கி.மீ',
      stops: [
        {
          km: 'கி.மீ 65',
          spot: 'செங்கல்பட்டு / மறைமலைநகர் பிட்ஸ்டாப்',
          restrooms: '🟢 மிக சுத்தமான கழிப்பறைகள் (Clean Washrooms)',
          food: 'ஆனந்த பவன் (A2B), வசந்த பவன், மெக்டொனால்ட்ஸ்.',
          fuel: 'IOCL & Tata Power 60kW EV Fast Charger',
          mapQuery: 'Chengalpattu+Highway+Food'
        },
        {
          km: 'கி.மீ 125',
          spot: 'திண்டிவனம் & விக்கிரவாண்டி டோல்கேட் பிளாசா',
          restrooms: '🟢 ஏசி உணவகத்துடன் கூடிய சுத்தமான ஓய்வறைகள்',
          food: 'ஹோட்டல் ஹைவே கிராண்ட், மெர்க்குரி ஹோட்டல் (பாரம்பரிய டிபன் & டிகிரி காபி).',
          fuel: 'BPCL Ghar Outlet (24x7) & Jio-BP EV Charger',
          mapQuery: 'Vikravandi+Highway+Food'
        },
        {
          km: 'கி.மீ 165',
          spot: 'விழுப்புரம் & உளுந்தூர்பேட்டை பைபாஸ்',
          restrooms: '🟢 குடும்ப ஓய்வறைகள் & குழந்தைகள் விளையாட்டு பூங்கா',
          food: 'ஹோட்டல் ஆர்யாஸ், உளுந்தூர்பேட்டை அனந்தாஸ், சூடான வடகறி & பொங்கல்.',
          fuel: 'HPCL Auto Care & Shell Petrol Pump',
          mapQuery: 'Ulundurpet+Highway+Food'
        },
        {
          km: 'கி.மீ 320',
          spot: 'திருச்சிராப்பள்ளி பைபாஸ் & சமயபுரம் முனை',
          restrooms: '🟢 அதிநவீன பிட்ஸ்டாப் வசதிகள்',
          food: 'மணப்பாறை அசல் கைமுறுக்கு ஸ்டால், ஸ்ரீ சங்கீதாஸ் சைவ உணவகம்.',
          fuel: 'IOCL Swagat Plaza & Zeon EV Supercharger',
          mapQuery: 'Trichy+Bypass+Food+Court'
        },
        {
          km: 'கி.மீ 420',
          spot: 'திண்டுக்கல் - மதுரை அணுகுசாலை',
          restrooms: '🟢 சுத்தமான உணவு வளாக கழிப்பறைகள்',
          food: 'திண்டுக்கல் தலப்பாகட்டி / வேணு பிரியாணி, மதுரை பாரம்பரிய ஜிகர்தண்டா.',
          fuel: 'BPCL Company Owned Pump (24x7)',
          mapQuery: 'Dindigul+Bypass+Biryani'
        }
      ]
    },
    nh32: {
      name: 'NH 32 (ECR & சோழ மண்டல கடற்கரை சாலை)',
      subtitle: 'சென்னை ➔ புதுச்சேரி ➔ கடலூர் ➔ சிதம்பரம் ➔ காரைக்கால் ➔ நாகை',
      distance: '~340 கி.மீ',
      stops: [
        {
          km: 'கி.மீ 55',
          spot: 'மாமல்லபுரம் ECR சந்திப்பு',
          restrooms: '🟢 ரிசார்ட் தர கழிப்பறைகள்',
          food: 'சிங்கிள் டீ கடை, கடல் உணவு ரெஸ்டாரன்ட்கள், பிரெஷ் இளநீர்.',
          fuel: 'Shell Petrol Pump & Statiq EV Charger',
          mapQuery: 'Mahabalipuram+ECR+Food'
        },
        {
          km: 'கி.மீ 145',
          spot: 'புதுச்சேரி (Puducherry) பைபாஸ்',
          restrooms: '🟢 நவீன டூரிஸ்ட் பிட்ஸ்டாப்கள்',
          food: 'பிரெஞ்சு பேக்கரி க்ரோசண்ட்ஸ் (Croissants), பில்டர் காபி & இத்தாலியன் பிட்சா.',
          fuel: 'IOCL Outlet & Tata Power EV',
          mapQuery: 'Pondicherry+Bypass+Food'
        },
        {
          km: 'கி.மீ 220',
          spot: 'சிதம்பரம் - சீர்காழி பைபாஸ்',
          restrooms: '🟢 கோவில் யாத்ரீகர் வசதிகள்',
          food: 'மயிலாடுதுறை காளியாகுடி வாழை இலை சாப்பாடு, பண்ருட்டி முந்திரி & பலகாரங்கள்.',
          fuel: 'HPCL Fuel Station',
          mapQuery: 'Chidambaram+Highway+Food'
        }
      ]
    },
    nh44_544: {
      name: 'NH 44 / NH 544 (கொங்கு மண்டல அதிவேக விரைவுச்சாலை)',
      subtitle: 'கிருஷ்ணகிரி ➔ தர்மபுரி ➔ சேலம் ➔ ஈரோடு ➔ கோயம்புத்தூர்',
      distance: '~380 கி.மீ',
      stops: [
        {
          km: 'கி.மீ 90',
          spot: 'கிருஷ்ணகிரி - தர்மபுரி தொப்பூர் கணவாய்',
          restrooms: '🟢 மலையடிவார பிளாசா ஓய்வறைகள்',
          food: 'ஹோட்டல் சரவணா பவன், தர்மபுரி தட்டப்பயிர் வடை, ராகி கூழ்.',
          fuel: 'BPCL Ghar Outlet (Heavy Vehicle & Car Park)',
          mapQuery: 'Thoppur+Highway+Food'
        },
        {
          km: 'கி.மீ 190',
          spot: 'சேலம் புறவழிச்சாலை (Salem Bypass)',
          restrooms: '🟢 மாடர்ன் ஹைவே ரெஸ்ட்ரூம்ஸ்',
          food: 'சேலம் தட்டுவடை செட், கோல்டன் பேலஸ் அசைவ உணவகம், பில்டர் காபி.',
          fuel: 'IOCL Swagat Fuel & Relux EV Fast Charger',
          mapQuery: 'Salem+Bypass+Food'
        },
        {
          km: 'கி.மீ 280',
          spot: 'பெருந்துறை - ஈரோடு பைபாஸ்',
          restrooms: '🟢 சுத்தமான குடும்ப ஓய்வறைகள்',
          food: 'பள்ளிபாளையம் சிக்கன் ஸ்டால்ஸ், ஊத்துக்குளி வெண்ணெய் தோசை.',
          fuel: 'HPCL 24x7 Outlet',
          mapQuery: 'Perundurai+Highway+Food'
        }
      ]
    },
    nh48: {
      name: 'NH 48 (சென்னை ➔ காஞ்சிபுரம் ➔ வேலூர் ➔ பெங்களூரு வழி)',
      subtitle: 'தொழில்துறை & ஆன்மீக முக்கியத்துவம் வாய்ந்த 6 வழிச்சாலை',
      distance: '~330 கி.மீ',
      stops: [
        {
          km: 'கி.மீ 70',
          spot: 'ஸ்ரீபெரும்புதூர் - காஞ்சிபுரம் டோல்கேட்',
          restrooms: '🟢 சர்வதேச தர கழிப்பறைகள்',
          food: 'மெக்டொனால்ட்ஸ், ஸ்டார்பக்ஸ், அசல் காஞ்சிபுரம் சுக்கு இட்லி.',
          fuel: 'Shell Petrol Station & Tata Power Fast Charger',
          mapQuery: 'Sriperumbudur+Highway+Food'
        },
        {
          km: 'கி.மீ 135',
          spot: 'வேலூர் & ஆம்பூர் பைபாஸ்',
          restrooms: '🟢 உணவக வளாக ஓய்வறைகள்',
          food: 'உலகப் புகழ்பெற்ற ஆம்பூர் ஸ்டார் பிரியாணி, ஆற்காடு மக்கன் பேடா.',
          fuel: 'IOCL Coco Outlet',
          mapQuery: 'Ambur+Star+Biryani+Highway'
        }
      ]
    }
  };

  const currentCircuit = circuitsData.find((c) => c.id === selectedCircuit) || circuitsData[0];
  const grandTotalBudget =
    (currentCircuit?.budget?.fuel || 0) +
    (currentCircuit?.budget?.toll || 0) +
    (currentCircuit?.budget?.food || 0) +
    (currentCircuit?.budget?.stay || 0);

  // செலவுப் பட்டியல் (Live Dynamic Expense Tracker)
  const [expenses, setExpenses] = useState([
    { id: 1, title: 'எரிபொருள் (Fuel - தோராய மதிப்பு)', amount: currentCircuit?.budget?.fuel || 4500, paidBy: 'பொது' },
    { id: 2, title: 'டோல்கேட் கட்டணம்', amount: currentCircuit?.budget?.toll || 1200, paidBy: 'பொது' },
    { id: 3, title: 'ஹோட்டல் / தங்குமிடம்', amount: currentCircuit?.budget?.stay || 3500, paidBy: 'பொது' }
  ]);
  const [newExp, setNewExp] = useState({ title: '', amount: '', paidBy: '' });

  const liveTrackedTotal = useMemo(() => {
    return expenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [expenses]);

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!newExp.title || !newExp.amount) return;
    setExpenses([
      ...expenses,
      { id: Date.now(), title: newExp.title, amount: Number(newExp.amount), paidBy: newExp.paidBy || 'பொது' }
    ]);
    setNewExp({ title: '', amount: '', paidBy: '' });
  };

  const handleGenerateAiTrip = async () => {
    setIsAiTripLoading(true);
    setAiTripPlan('');
    try {
      const res = await fetch('/api/polish-petition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formData: {
            applicantName: 'சுற்றுலா பயணி',
            taluk: aiTripForm.fromCity,
            district: aiTripForm.destination,
            subject: `${aiTripForm.fromCity} முதல் ${aiTripForm.destination} வரை (${aiTripForm.days} | ${travelersCount} நபர்கள் | ${aiTripForm.tripStyle})`
          },
          selectedForm: '360 Tamil Nadu AI Custom Trip Planner',
          applicationMode: 'education',
          customNote: `தமிழ்நாடு 360 சுற்றுலா வழிகாட்டியாக, ${aiTripForm.fromCity}-லிருந்து ${aiTripForm.destination}-க்கு ${aiTripForm.days} பயணத்திற்கான 100% முழுமையான அட்டவணையைத் தருக.`
        })
      });
      const data = await res.json();
      if (data.polishedText) {
        setAiTripPlan(data.polishedText);
      }
    } catch (err) {
      console.error('AI Trip Error:', err);
    } finally {
      setIsAiTripLoading(false);
    }
  };

  const handleWhatsAppShare = () => {
    const text =
      `🌟 *நம்ம பூமி 360° சுற்றுலா திட்டம்: ${currentCircuit.title}*\n\n` +
      `📍 *வழித்தடம்:* ${currentCircuit.subtitle}\n` +
      `⏱️ *கால அளவு:* ${currentCircuit.badge} | தூரம்: ${currentCircuit.distance}\n\n` +
      `💰 *மொத்த திட்ட மதிப்பீடு:* ₹${grandTotalBudget.toLocaleString()} (${travelersCount} நபர்கள்)\n` +
      `👤 *ஒரு நபருக்கான பங்கு:* ₹${Math.round(grandTotalBudget / travelersCount).toLocaleString()}\n\n` +
      `நம்ம பூமி தமிழ்நாடு முழுமையான சுற்றுலா வழிகாட்டி மூலம் உருவாக்கப்பட்டது! 🌿🚗`;
    window.open(getWhatsAppUrl(text, ''), '_blank');
  };

  const handleGoogleMapsRoute = () => {
    const routeUrls = {
      navagraha:
        'https://www.google.com/maps/dir/Chennai,+Tamil+Nadu/Sooriyanar+Kovil,+Thanjavur/Kailasanathar+Temple,+Thingalur/Vaitheeswarankoil/Thiruvengadu+Budhan+Temple/Alangudi+Guru+Temple/Agneeswarar+Temple+Kanjanur/Thirunallar+Saneeswaran+Temple/Thirunageswaram+Rahu+Temple/Keezhaperumpallam+Kethu+Temple',
      arupadai:
        'https://www.google.com/maps/dir/Chennai,+Tamil+Nadu/Swaminathaswamy+Temple,+Swamimalai/Thiruparankundram+Murugan+Temple,+Madurai/Pazhamudircholai+Murugan+Temple/Subramaniya+Swamy+Temple,+Tiruchendur/Arulmigu+Dhandayuthapani+Swamy+Temple,+Palani/Tiruttani+Murugan+Temple/Chennai,+Tamil+Nadu',
      hills_falls:
        'https://www.google.com/maps/dir/Chennai,+Tamil+Nadu/Kodaikanal+Lake,+Tamil+Nadu/Pillar+Rocks,+Kodaikanal/Courtallam+Main+Falls,+Tenkasi/Old+Courtallam+Waterfalls/Chennai,+Tamil+Nadu',
      agri:
        'https://www.google.com/maps/dir/Chennai,+Tamil+Nadu/Pollachi,+Tamil+Nadu/Sethumadai,+Tamil+Nadu/Aliyar+Dam+Park/Masani+Amman+Temple/Chennai,+Tamil+Nadu'
    };
    const url = routeUrls[selectedCircuit] || routeUrls.navagraha;
    window.open(url, '_blank');
  };

  const activeDistrictData = districtsDirectory[selectedDistrict] || districtsDirectory['சென்னை'];
  const activeHighwayData = highwayDirectory[selectedHighway];

  const filteredDistrictSpots = useMemo(() => {
    const spots = activeDistrictData?.spots || [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return spots;
    return spots.filter(
      (s) =>
        s.name?.toLowerCase().includes(q) ||
        s.desc?.toLowerCase().includes(q) ||
        s.type?.toLowerCase().includes(q)
    );
  }, [activeDistrictData, searchQuery]);

  // AI பதிலில் உள்ள 3 பிரதான பிரிவுகளை (1. பார்க்க வேண்டியவை, 2. உணவுகள், 3. செலவுகள்) மட்டும் துல்லியமாகப் பிரிக்கும் எளிய தர்க்கம்
  const parsedSections = useMemo(() => {
    if (!aiTripPlan) return [];
    const text = aiTripPlan.trim();

    const foodIndex = text.search(/\n?\s*(?:2\.|2\s*-)\s*???????/i);
    const budgetIndex = text.search(/\n?\s*(?:3\.|3\s*-)\s*????????/i);

    let scheduleText = text;
    let foodText = '';
    let budgetText = '';

    if (foodIndex !== -1 && budgetIndex !== -1 && budgetIndex > foodIndex) {
      scheduleText = text.substring(0, foodIndex).trim();
      foodText = text.substring(foodIndex, budgetIndex).trim();
      budgetText = text.substring(budgetIndex).trim();
    } else if (foodIndex !== -1) {
      scheduleText = text.substring(0, foodIndex).trim();
      foodText = text.substring(foodIndex).trim();
    }

    const sections = [];
    if (scheduleText) sections.push({ type: 'schedule', title: '??? 360� ??? ???????', text: scheduleText });
    if (foodText) sections.push({ type: 'food', title: '?? ??????? ??????? ???????', text: foodText });
    if (budgetText) sections.push({ type: 'budget', title: '?? ?????? ???????? & ???????????', text: budgetText });

    return sections;
  }, [aiTripPlan]);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        color: '#0f172a',
        padding: '16px 12px',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}
      className="text-left"
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* TOP APP BAR */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              type="button"
              onClick={() => setCurrentModule && setCurrentModule('home')}
              style={{
                padding: '8px 16px',
                background: '#ffffff',
                color: '#047857',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 'bold'
              }}
            >
              ⬅ முகப்புத் திரை
            </button>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '900', color: '#047857', letterSpacing: '0.5px' }}>
                நம்ம பூமி 360° சுற்றுலா OS
              </div>
              <div style={{ fontSize: '11px', color: '#64748b' }}>
                தமிழ்நாடு முழுமையான ஆன்மீகம், மலைகள், அருவிகள், அக்ரி, 38 மாவட்டங்கள் & நெடுஞ்சாலை கையேடு
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: '#334155' }}>பயணிகள்:</span>
            <input
              type="number"
              min="1"
              max="20"
              value={travelersCount}
              onChange={(e) => setTravelersCount(Math.max(1, Number(e.target.value)))}
              style={{
                width: '55px',
                padding: '6px 8px',
                background: '#ffffff',
                border: '1px solid #cbd5e1', color: '#0f172a',
                borderRadius: '6px',
                textAlign: 'center',
                fontWeight: 'bold',
                fontSize: '13px'
              }}
            />
          </div>
        </div>

        {/* PRIMARY NAVIGATION TABS (5 Tabs) */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '20px' }}>
          {[
            { id: 'planner', label: '🎯 1. முதன்மை சுற்றுலா சுற்றுகள்' },
            { id: 'ai_trip', label: '🤖 2. AI தனிப்பயன் பயணத் திட்டம்' },
            { id: 'districts', label: '📍 3. 38 மாவட்ட கையேடு & தலங்கள்' },
            { id: 'highway', label: '🚗 4. ஹைவே பிட்ஸ்டாப் & உணவுகள்' },
            { id: 'expenses', label: '💰 5. நேரடி பட்ஜெட் & TTDC போர்ட்டல்கள்' }
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '10px 18px',
                borderRadius: '10px',
                border: 'none',
                background: activeTab === tab.id ? 'linear-gradient(135deg, #047857 0%, #065f46 100%)' : '#ffffff',
                color: activeTab === tab.id ? '#ffffff' : '#334155',
                fontWeight: 'bold',
                fontSize: '13px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: activeTab === tab.id ? '0 4px 14px rgba(4, 120, 87, 0.25)' : 'none'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 2: AI CUSTOM TRIP PLANNER */}
        {activeTab === 'ai_trip' && (
          <div style={{ background: '#ffffff', border: '1px solid #a7f3d0', borderRadius: '16px', padding: '20px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
              <div>
                <h3 style={{ color: '#065f46', fontSize: '18px', fontWeight: 'bold', margin: '0 0 4px 0' }}>
                  🤖 AI தனிப்பயன் சுற்றுலாத் திட்டமிடல் (38 மாவட்டங்கள் & மலைவாசஸ்தலங்கள்)
                </h3>
                <div style={{ fontSize: '12px', color: '#64748b' }}>
                  புறப்படும் ஊர், செல்லும் இடம் மற்றும் நாட்களைக் கொடுத்தால் AI முழுமையான 360° பயண அட்டவணையை உருவாக்கும்.
                </div>
              </div>
              <button
                type="button"
                onClick={handleGenerateAiTrip}
                disabled={isAiTripLoading}
                style={{
                  padding: '10px 18px',
                  background: '#047857', color: '#ffffff',
                  border: 'none',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                {isAiTripLoading ? 'AI பயணத் திட்டம் தயாராகிறது... ⚡' : '✨ பயணத் திட்டம் உருவாக்கு'}
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px', marginBottom: '16px' }}>
              <div>
                <label style={{ fontSize: '11px', color: '#334155', display: 'block', marginBottom: '4px' }}>புறப்படும் ஊர்:</label>
                <input
                  type="text"
                  value={aiTripForm.fromCity}
                  onChange={(e) => setAiTripForm({ ...aiTripForm, fromCity: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', borderRadius: '8px', fontSize: '13px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '11px', color: '#334155', display: 'block', marginBottom: '4px' }}>செல்ல விரும்பும் இடம் / மாவட்டம்:</label>
                <input
                  type="text"
                  value={aiTripForm.destination}
                  onChange={(e) => setAiTripForm({ ...aiTripForm, destination: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', borderRadius: '8px', fontSize: '13px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '11px', color: '#334155', display: 'block', marginBottom: '4px' }}>பயண நாட்கள்:</label>
                <select
                  value={aiTripForm.days}
                  onChange={(e) => setAiTripForm({ ...aiTripForm, days: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', borderRadius: '8px', fontSize: '13px' }}
                >
                  <option value="1 நாள் (One Day Trip)">1 நாள் (One Day Trip)</option>
                  <option value="2 நாட்கள் / 1 இரவு">2 நாட்கள் / 1 இரவு</option>
                  <option value="3 நாட்கள் / 2 இரவுகள்">3 நாட்கள் / 2 இரவுகள்</option>
                  <option value="4 நாட்கள் / 3 இரவுகள்">4 நாட்கள் / 3 இரவுகள்</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '11px', color: '#334155', display: 'block', marginBottom: '4px' }}>சுற்றுலா வகை:</label>
                <input
                  type="text"
                  value={aiTripForm.tripStyle}
                  onChange={(e) => setAiTripForm({ ...aiTripForm, tripStyle: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', borderRadius: '8px', fontSize: '13px' }}
                />
              </div>
            </div>

            {aiTripPlan && (
              <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#047857', borderBottom: '2px solid #047857', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  🗺️ <span>உங்களுக்கான 360° AI பயணத் திட்டம்</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '18px' }}>
                  {parsedSections.map((sec, idx) => {
                    let cardBg = '#ffffff';
                    let borderLeftColor = '#059669';

                    if (sec.type === 'food') {
                      cardBg = '#f0fdf4';
                      borderLeftColor = '#16a34a';
                    } else if (sec.type === 'budget') {
                      cardBg = '#ecfdf5';
                      borderLeftColor = '#047857';
                    }

                    return (
                      <div
                        key={idx}
                        style={{
                          padding: '20px 22px',
                          background: cardBg,
                          borderRadius: '14px',
                          borderLeft: `6px solid ${borderLeftColor}`,
                          borderTop: '1px solid #cbd5e1',
                          borderRight: '1px solid #cbd5e1',
                          borderBottom: '1px solid #cbd5e1',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.04)'
                        }}
                      >
                        <div style={{ fontSize: '15px', fontWeight: 'bold', color: borderLeftColor, marginBottom: '10px' }}>
                          {sec.title}
                        </div>
                        <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8', fontSize: '13px', color: '#0f172a', fontWeight: '500' }}>
                          {sec.text}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: HIGHWAY PITSTOPS & LEGENDARY FOODS */}
        {activeTab === 'highway' && (
          <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h3 style={{ color: '#047857', fontSize: '18px', fontWeight: 'bold', margin: '0 0 4px 0' }}>
                  🚗 நெடுஞ்சாலை பிட்ஸ்டாப் & உணவு வழிகாட்டி (Highway Pitstops)
                </h3>
                <div style={{ fontSize: '12px', color: '#64748b' }}>
                  சுத்தமான கழிப்பறை வசதிகள், 24 மணி நேர பெட்ரோல் / EV பாயிண்ட்கள் & வரலாற்றுச் சிறப்புமிக்க உணவகங்கள்
                </div>
              </div>
              <div>
                <select
                  value={selectedHighway}
                  onChange={(e) => setSelectedHighway(e.target.value)}
                  style={{
                    background: '#ffffff',
                    color: '#047857',
                    border: '1px solid #a7f3d0',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    maxWidth: '300px'
                  }}
                >
                  <option value="nh45">NH 45 (GST சாலை - தென் தமிழகம்)</option>
                  <option value="nh32">NH 32 (ECR & சோழ மண்டலம்)</option>
                  <option value="nh44_544">NH 44 / 544 (கொங்கு மண்டலம்)</option>
                  <option value="nh48">NH 48 (சென்னை - பெங்களூரு வழி)</option>
                </select>
              </div>
            </div>

            <div style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#047857', margin: '0 0 4px 0' }}>{activeHighwayData.name}</h4>
                  <div style={{ fontSize: '13px', color: '#047857' }}>🛣️ {activeHighwayData.subtitle}</div>
                </div>
                <div style={{ background: '#f8fafc', border: '1px solid #a7f3d0', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', color: '#047857', fontWeight: 'bold' }}>
                  தூரம்: {activeHighwayData.distance}
                </div>
              </div>

              <div style={{ marginTop: '12px', background: '#ffffff', padding: '10px 14px', borderRadius: '8px', border: '1px dashed #e2e8f0', fontSize: '12px', color: '#334155' }}>
                <span style={{ color: '#059669', fontWeight: 'bold' }}>💡 குடும்பப் பயணிகள் குறிப்பு: </span>
                கீழே குறிப்பிடப்பட்டுள்ள அனைத்து பிட்ஸ்டாப்களும் பெண்கள் மற்றும் முதியோர்களுக்கான{' '}
                <strong>சுத்தமான கழிப்பறை வசதி (Clean Washrooms)</strong>, போதுமான கார் பார்க்கிங் மற்றும் 24 மணி நேரமும் செயல்படும் எரிபொருள் நிலையங்களைக் கொண்டவை.
              </div>
            </div>

            <div style={{ display: 'grid', gap: '14px' }}>
              {activeHighwayData.stops.map((stop, idx) => (
                <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ background: '#047857', color: '#ffffff', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold' }}>
                        {stop.km}
                      </span>
                      <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#0f172a' }}>{stop.spot}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => window.open(`https://www.google.com/maps/search/${stop.mapQuery}`, '_blank')}
                      style={{ padding: '6px 12px', background: '#ffffff', color: '#047857', border: '1px solid #a7f3d0', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                    >
                      🗺️ இந்த பிட்ஸ்டாப் மேப் &gt;
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px', fontSize: '12px', color: '#334155' }}>
                    <div style={{ background: '#ffffff', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <div style={{ color: '#059669', fontWeight: 'bold', marginBottom: '4px' }}>🚻 கழிப்பறை தரம்:</div>
                      <div>{stop.restrooms}</div>
                    </div>
                    <div style={{ background: '#ffffff', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <div style={{ color: '#b45309', fontWeight: 'bold', marginBottom: '4px' }}>🍲 பிரசித்தி பெற்ற உணவகங்கள்:</div>
                      <div>{stop.food}</div>
                    </div>
                    <div style={{ background: '#ffffff', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                      <div style={{ color: '#047857', fontWeight: 'bold', marginBottom: '4px' }}>⛽ பெட்ரோல் & EV சார்ஜிங்:</div>
                      <div>{stop.fuel}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 1: AI TOUR PLANNER & CIRCUITS */}
        {activeTab === 'planner' && (
          <div>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '16px', marginBottom: '24px' }}>
              <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px', fontWeight: 'bold' }}>
                தமிழ்நாடு முதன்மை சுற்றுலா சுற்றுகள் (Choose Your Circuit):
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
                <div
                  onClick={() => setSelectedCircuit('navagraha')}
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    background: selectedCircuit === 'navagraha' ? 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)' : '#ffffff',
                    border: selectedCircuit === 'navagraha' ? '2px solid #047857' : '1px solid #e2e8f0'
                  }}
                >
                  <div style={{ fontSize: '20px', marginBottom: '4px' }}>🛕 ☀️</div>
                  <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#0f172a' }}>நவகிரக 9 தலங்கள் சுற்று</div>
                  <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>2 நாட்கள் • கும்பகோணம் மையம் • பரிகார யாத்திரை</div>
                </div>

                <div
                  onClick={() => setSelectedCircuit('arupadai')}
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    background: selectedCircuit === 'arupadai' ? '#047857' : '#ffffff',
                    border: selectedCircuit === 'arupadai' ? '2px solid #047857' : '1px solid #e2e8f0'
                  }}
                >
                  <div style={{ fontSize: '20px', marginBottom: '4px' }}>🔱 ⛰️</div>
                  <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#0f172a' }}>முருகன் அறுபடை வீடுகள் சுற்று</div>
                  <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>4 நாட்கள் • தமிழ்நாடு முழுதும் • மகா யாத்திரை</div>
                </div>

                <div
                  onClick={() => setSelectedCircuit('hills_falls')}
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    background: selectedCircuit === 'hills_falls' ? '#047857' : '#ffffff',
                    border: selectedCircuit === 'hills_falls' ? '2px solid #34d399' : '1px solid #e2e8f0'
                  }}
                >
                  <div style={{ fontSize: '20px', marginBottom: '4px' }}>🏔️ 🌊</div>
                  <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#0f172a' }}>கொடைக்கானல் & குற்றால அருவிகள்</div>
                  <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>3 நாட்கள் • மலை வாசஸ்தலம் • மூலிகை நீர்வீழ்ச்சி</div>
                </div>

                <div
                  onClick={() => setSelectedCircuit('agri')}
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    background: selectedCircuit === 'agri' ? '#047857' : '#ffffff',
                    border: selectedCircuit === 'agri' ? '2px solid #059669' : '1px solid #e2e8f0'
                  }}
                >
                  <div style={{ fontSize: '20px', marginBottom: '4px' }}>🌾 🐄</div>
                  <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#0f172a' }}>பொள்ளாச்சி - ஆனைமலை அக்ரி சுற்றுலா</div>
                  <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>2 நாட்கள் • தென்னஞ்சோலை • இயற்கை பண்ணை தங்குமிடம்</div>
                </div>
              </div>
            </div>

            {/* CIRCUIT HERO BANNER */}
            <div style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)', border: `1px solid ${currentCircuit.accentColor}`, borderRadius: '16px', padding: '20px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <span style={{ background: 'rgba(255, 255, 255, 0.1)', color: currentCircuit.accentColor, padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase' }}>
                    {currentCircuit.heroTag}
                  </span>
                  <h2 style={{ fontSize: '22px', fontWeight: '900', color: '#0f172a', margin: '8px 0 4px 0' }}>{currentCircuit.title}</h2>
                  <div style={{ fontSize: '13px', color: '#64748b' }}>📍 {currentCircuit.subtitle}</div>
                </div>

                <div style={{ textAlign: 'right', background: '#f8fafc', padding: '12px 18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>மொத்த திட்ட மதிப்பீடு ({travelersCount} நபர்)</div>
                  <div style={{ fontSize: '22px', fontWeight: '900', color: '#059669' }}>₹{grandTotalBudget.toLocaleString()}</div>
                  <div style={{ fontSize: '11px', color: '#047857' }}>தனிநபர் பங்கு: ₹{Math.round(grandTotalBudget / travelersCount).toLocaleString()}</div>
                </div>
              </div>

              {/* ACTION TOOLBAR */}
              <div style={{ display: 'flex', gap: '10px', marginTop: '18px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  style={{ flex: 1, minWidth: '180px', padding: '12px 18px', background: '#16a34a', color: '#ffffff', border: 'none', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold', fontSize: '13px' }}
                >
                  <span>📲</span> வாட்ஸ்அப்பில் பயணத் திட்டம் பகிர்க
                </button>
                <button
                  type="button"
                  onClick={handleGoogleMapsRoute}
                  style={{ flex: 1, minWidth: '180px', padding: '12px 18px', background: '#047857', color: '#ffffff', border: 'none', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 'bold', fontSize: '13px' }}
                >
                  <span>🗺️</span> கூகுள் மேப் முழு வழித்தடம்
                </button>
              </div>
            </div>

            {/* VISUAL METRO TIMELINE */}
            <div style={{ marginBottom: '28px' }}>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>🛤️</span> நிமிட வாரியான மெட்ரோ டிராவல் டைம்லைன் (Live Step-by-Step Route)
              </div>

              <div style={{ display: 'grid', gap: '20px' }}>
                {currentCircuit?.itinerary?.map((dayPlan, dIdx) => (
                  <div key={dIdx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #e2e8f0', paddingBottom: '10px' }}>
                      <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#047857' }}>{dayPlan.day}</div>
                      <div style={{ fontSize: '12px', color: currentCircuit.accentColor }}>{dayPlan.zone}</div>
                    </div>

                    <div style={{ position: 'relative', paddingLeft: '24px', borderLeft: '2px dashed #e2e8f0', display: 'grid', gap: '16px' }}>
                      {dayPlan?.steps?.map((step, sIdx) => (
                        <div key={sIdx} style={{ position: 'relative' }}>
                          <div
                            style={{
                              position: 'absolute',
                              left: '-31px',
                              top: '4px',
                              width: '12px',
                              height: '12px',
                              borderRadius: '50%',
                              background:
                                step.type === 'temple'
                                  ? '#f59e0b'
                                  : step.type === 'waterfall'
                                  ? '#047857'
                                  : step.type === 'farm'
                                  ? '#059669'
                                  : step.type === 'food'
                                  ? '#10b981'
                                  : step.type === 'stay'
                                  ? '#8b5cf6'
                                  : '#64748b',
                              boxShadow: '0 0 10px currentColor'
                            }}
                          ></div>

                          <div style={{ background: '#ffffff', padding: '12px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '4px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '16px' }}>{step.icon}</span>
                                <span style={{ fontWeight: 'bold', fontSize: '14px', color: '#0f172a' }}>{step.title}</span>
                              </div>
                              <span style={{ fontSize: '12px', color: currentCircuit.accentColor, fontWeight: 'bold' }}>{step.time}</span>
                            </div>
                            <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.5' }}>{step.desc}</div>

                            <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                              {step.crowd && (
                                <span style={{ fontSize: '11px', background: 'rgba(2, 132, 199, 0.15)', color: '#047857', padding: '2px 8px', borderRadius: '4px' }}>
                                  👥 {step.crowd}
                                </span>
                              )}
                              {step.alert && (
                                <span style={{ fontSize: '11px', background: 'rgba(239, 68, 68, 0.2)', color: '#f87171', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>
                                  ⚠️ {step.alert}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SPECIAL GUIDELINES CARDS */}
            <div style={{ marginBottom: '28px' }}>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#0f172a', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>💡</span> அத்தியாவசிய வழிகாட்டி & சிறப்பு குறிப்புகள்
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
                {currentCircuit?.tips?.map((tip, tIdx) => (
                  <div key={tIdx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px' }}>
                    <div style={{ color: '#047857', fontWeight: 'bold', fontSize: '13px', marginBottom: '6px' }}>{tip.title}</div>
                    <div style={{ color: '#334155', fontSize: '12px', lineHeight: '1.5' }}>{tip.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* சுற்றுலா & தங்குமிடம் நடத்துவோருக்கான பார்ட்னர்ஷிப் கார்டு */}
            <div
              style={{
                marginTop: '24px',
                marginBottom: '24px',
                padding: '20px 24px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                boxShadow: '0 8px 32px #0f172a',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px'
              }}
            >
              <div style={{ flex: '1 1 300px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '1.3rem' }}>🤝</span>
                  <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: '600', color: '#047857' }}>
                    சுற்றுலா & தங்குமிடம் நடத்துவோரா நீங்கள்?
                  </h4>
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#334155', lineHeight: '1.5' }}>
                  உங்கள் ஹோட்டல், இயற்கை பண்ணை இல்லம் (Farmstay) அல்லது சுற்றுலா வாகனங்களை &apos;நம்ம பூமி&apos; தளத்தில் இணைத்து பயணிகளை நேரடியாகச் சென்றடைய எங்களைத் தொடர்பு கொள்ளவும்.
                </p>
              </div>

              <div>
                <a
                  href={getWhatsAppUrl('வணக்கம் நம்ம பூமி 360, எனது ஹோட்டல் / பண்ணை இல்லம் (Farmstay) அல்லது சுற்றுலா வாகனங்களை தளத்தில் இணைக்க விரும்புகிறேன்.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    borderRadius: '10px',
                    backgroundColor: '#25D366',
                    color: '#0f172a',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    textDecoration: 'none',
                    boxShadow: '0 4px 14px rgba(37, 211, 102, 0.35)'
                  }}
                >
                  <span>💬</span>
                  <span>வாட்ஸ்அப்பில் இணைய</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DISTRICT EXPLORER (38 முழுமையான மாவட்டங்கள்) */}
        {activeTab === 'districts' && (
          <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h3 style={{ color: '#047857', fontSize: '18px', fontWeight: 'bold', margin: '0 0 4px 0' }}>
                  📍 தமிழ்நாடு 38 மாவட்ட சுற்றுலா & ஆன்மீகக் கையேடு
                </h3>
                <div style={{ fontSize: '12px', color: '#64748b' }}>
                  மாவட்டத்தைத் தேர்ந்தெடுத்து அங்குள்ள முக்கிய தலங்கள், உணவுகள் மற்றும் வழிகளைப் பாருங்கள்
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder="🔍 இம்மாவட்டத்தில் தேடுக..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ background: '#ffffff', color: '#0f172a', border: '1px solid #e2e8f0', padding: '8px 12px', borderRadius: '8px', fontSize: '12px' }}
                />
                <select
                  value={selectedDistrict}
                  onChange={(e) => {
                    setSelectedDistrict(e.target.value);
                    setSearchQuery('');
                  }}
                  style={{
                    background: '#ffffff',
                    color: '#047857',
                    border: '1px solid #a7f3d0',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    maxWidth: '280px'
                  }}
                >
                  {Object.keys(districtsDirectory).map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 4px 0' }}>{selectedDistrict}</h4>
                  <div style={{ fontSize: '13px', color: '#047857' }}>✨ {activeDistrictData.tag}</div>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => window.open(`https://www.google.com/maps/search/${activeDistrictData.mapQuery}`, '_blank')}
                    style={{ padding: '8px 16px', background: '#047857', color: '#ffffff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                  >
                    🗺️ இந்த மாவட்டத்தின் மேப்
                  </button>
                </div>
              </div>

              <div style={{ marginTop: '12px', background: '#ffffff', padding: '10px 14px', borderRadius: '8px', border: '1px dashed #e2e8f0' }}>
                <span style={{ fontSize: '12px', color: '#b45309', fontWeight: 'bold' }}>🍲 புகழ்பெற்ற உள்ளூர் உணவுகள் & ஸ்பெஷல்: </span>
                <span style={{ fontSize: '12px', color: '#0f172a' }}>{activeDistrictData.famousFood}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
              {filteredDistrictSpots.map((spot, idx) => (
                <div key={idx} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
                      <span style={{ fontWeight: 'bold', fontSize: '15px', color: '#0f172a' }}>{spot.name}</span>
                      <span style={{ fontSize: '10px', background: '#f8fafc', color: '#047857', padding: '2px 8px', borderRadius: '12px', whiteSpace: 'nowrap' }}>
                        {spot.type}
                      </span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.5', marginBottom: '10px' }}>{spot.desc}</div>
                  </div>

                  <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', color: '#059669' }}>🕒 உகந்த நேரம்: {spot.bestTime}</span>
                    <button
                      type="button"
                      onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(spot.name + ' ' + selectedDistrict)}`, '_blank')}
                      style={{ padding: '4px 10px', background: '#ffffff', color: '#0f172a', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '11px' }}
                    >
                      வழி &gt;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: EXPENSES, SPLIT CALCULATOR & TTDC GOVT PORTALS */}
        {activeTab === 'expenses' && (
          <div style={{ display: 'grid', gap: '20px' }}>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px' }}>
              <h3 style={{ color: '#047857', fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
                💰 டூர் நேரடி பட்ஜெட் & செலவு கணக்கீட்டுக் கருவி ({currentCircuit.title})
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '24px' }}>
                <div style={{ background: '#ffffff', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>மொத்த நேரடிச் செலவு</div>
                  <div style={{ fontSize: '22px', fontWeight: '900', color: '#047857' }}>₹{liveTrackedTotal.toLocaleString()}</div>
                </div>
                <div style={{ background: '#ffffff', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>பயணிகள் எண்ணிக்கை</div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#0f172a', marginTop: '4px' }}>{travelersCount} நபர்கள்</div>
                </div>
                <div style={{ background: '#ffffff', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>1 நபருக்கான பங்கு</div>
                  <div style={{ fontSize: '22px', fontWeight: '900', color: '#047857' }}>
                    ₹{Math.round(liveTrackedTotal / travelersCount).toLocaleString()}
                  </div>
                </div>
              </div>

              <form onSubmit={handleAddExpense} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <input
                  type="text"
                  placeholder="செலவு விபரம் (எ.கா: மதிய உணவு / டிக்கெட்)"
                  value={newExp.title}
                  onChange={(e) => setNewExp({ ...newExp, title: e.target.value })}
                  style={{ flex: '2', minWidth: '160px', padding: '10px 14px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', borderRadius: '8px', fontSize: '13px' }}
                />
                <input
                  type="number"
                  placeholder="தொகை ₹"
                  value={newExp.amount}
                  onChange={(e) => setNewExp({ ...newExp, amount: e.target.value })}
                  style={{ flex: '1', minWidth: '100px', padding: '10px 14px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', borderRadius: '8px', fontSize: '13px' }}
                />
                <input
                  type="text"
                  placeholder="கட்டியவர் பெயர்"
                  value={newExp.paidBy}
                  onChange={(e) => setNewExp({ ...newExp, paidBy: e.target.value })}
                  style={{ flex: '1', minWidth: '100px', padding: '10px 14px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', borderRadius: '8px', fontSize: '13px' }}
                />
                <button
                  type="submit"
                  style={{ padding: '10px 20px', background: '#22c55e', color: '#052e16', fontWeight: 'bold', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }}
                >
                  + செலவைச் சேர்
                </button>
              </form>

              <div style={{ display: 'grid', gap: '8px' }}>
                {expenses.map((item) => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <div>
                      <span style={{ color: '#0f172a', fontSize: '14px', fontWeight: 'bold', display: 'block' }}>{item.title}</span>
                      <span style={{ fontSize: '11px', color: '#64748b' }}>செலவு செய்தவர்: {item.paidBy}</span>
                    </div>
                    <span style={{ fontWeight: 'bold', color: '#047857', fontSize: '15px' }}>₹{item.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* TTDC & அரசு சுற்றுலா போர்ட்டல்கள் */}
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px' }}>
              <h4 style={{ color: '#047857', fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>
                🏛️ தமிழ்நாடு அரசு (TTDC) & வனத்துறை அதிகாரப்பூர்வ சுற்றுலா முன்பதிவு தளங்கள்
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
                {GOVT_TOURISM_PORTALS.map((portal) => (
                  <div key={portal.url} style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px' }}>
                    <div>
                      <span style={{ fontSize: '10px', fontWeight: 'bold', color: '#047857' }}>{portal.code}</span>
                      <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#0f172a', marginTop: '4px' }}>{portal.name}</div>
                      <div style={{ fontSize: '11px', color: '#059669', marginTop: '4px' }}>{portal.tag}</div>
                    </div>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ padding: '8px 12px', background: '#047857', color: '#ffffff', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', textAlign: 'center', textDecoration: 'none' }}
                    >
                      அதிகாரப்பூர்வ தளம் செல்ல ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}