import React, { useState, useRef } from 'react';
import {
  Crown, Megaphone, Handshake, MapPin, TrendingUp,
  CheckCircle2, ArrowRight, Sparkles, Mic, Square, Volume2, Send, Camera, Wand2, Trash2, RotateCcw
} from 'lucide-react';
import { getWhatsAppUrl } from '../config';
import { supabase } from '../lib/supabase';
import DISTRICT_TALUKS from '../data/tnTaluksData.json';

const VOICE_BUCKET = 'voice-ads';

const generateUniqueAdId = () => {
  const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `NB360-AD-${randomCode}`;
};

const AD_CATEGORIES = [
  'ரியல் எஸ்டேட் / மனை / நிலம்',
  'விவசாயம் & மண்டி / உரங்கள்',
  'மளிகை / சூப்பர் மார்க்கெட்',
  'ஜவுளி / ஆடைகள்',
  'உணவகம் / டீ கடை / பேக்கரி',
  'கல்வி / பயிற்சி மையம்',
  'ஆட்டோ / வாகனம் / சர்வீஸ்',
  'பிற உள்ளூர் சேவைகள்'
];

export default function BusinessMonetizationHub() {
  const [selectedPlan, setSelectedPlan] = useState('ads');
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantDistrict, setApplicantDistrict] = useState('காஞ்சிபுரம்');

  // நேரடி ஆடியோ பதிவு & AI மாநிலங்கள்
  const [showVoiceStudio, setShowVoiceStudio] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isPolishingAI, setIsPolishingAI] = useState(false);
  const [isUploadingVoice, setIsUploadingVoice] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState('');
  const [voiceAudioUrl, setVoiceAudioUrl] = useState('');
  const [voiceStatusMsg, setVoiceStatusMsg] = useState('');

  // 1. பெயர் | 2. போன் & வாட்ஸாப்ப்
  const [shopName, setShopName] = useState('');
  const [adPhone, setAdPhone] = useState('');
  const [adWhatsapp, setAdWhatsapp] = useState('');
  const [sameAsPhone, setSameAsPhone] = useState(true);

  // 3. மாவட்டம், தாலுகா, ஊர், Pincode
  const districtList = Object.keys(DISTRICT_TALUKS || {});
  const [adDistrict, setAdDistrict] = useState(
    districtList.includes('செங்கல்பட்டு') ? 'செங்கல்பட்டு' : (districtList[0] || 'செங்கல்பட்டு')
  );
  const getInitialTaluk = (dist) => {
    const list = DISTRICT_TALUKS?.[dist] || [];
    if (!list.length) return '';
    return typeof list[0] === 'object' ? list[0].ta : list[0];
  };
  const [adTaluk, setAdTaluk] = useState(() => getInitialTaluk('செங்கல்பட்டு'));
  const [adVillage, setAdVillage] = useState('');
  const [adPincode, setAdPincode] = useState('');

  // 4. விளம்பரம் பிரிவு, அளவு, பணம் / கட்டணம்
  const [adCategory, setAdCategory] = useState(AD_CATEGORIES[0]);
  const [adSize, setAdSize] = useState('');
  const [adAmount, setAdAmount] = useState('');

  // 5. சலுகை / விளக்கம், புகைப்படம், பார்ட்னர் ID & Tier
  const [offerText, setOfferText] = useState('');
  const [partnerCode, setPartnerCode] = useState('');
  const [adTier, setAdTier] = useState('basic');
  const [shopPhoto, setShopPhoto] = useState('');
  const [submittingAd, setSubmittingAd] = useState(false);
  const [adSuccessInfo, setAdSuccessInfo] = useState(null);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const fileInputRef = useRef(null);

  const plans = [
    {
      id: 'ads',
      icon: <Megaphone className="w-6 h-6 text-emerald-800" />,
      badge: 'VOICE AD STUDIO',
      title: '📢 மாவட்ட விளம்பர பேனர்',
      price: '₹99 / ₹499 / மாதம்',
      subPrice: 'டைப் செய்ய வேண்டாம் — தமிழில் பேசினாலே விளம்பரம் ரெடி!',
      desc: 'உங்கள் கடை அல்லது நில விற்பனையைத் தமிழில் பேசியே AI குரல் & பேனராக மாற்றி உங்கள் மாவட்ட மக்களிடம் கொண்டு சேருங்கள்.',
      features: [
        'பூஜ்ஜியத் தட்டச்சு: தமிழில் பேசினாலே AI விளம்பர வசனம் தயார்',
        'கடைப் புகைப்படம் + அசல் குரல் சேமிப்பு + தனிப்பட்ட Ad ID',
        '38 மாவட்ட வாரியான இலக்கு விளம்பரம் (அட்மின் ஒப்புதலுடன்)'
      ],
      cta: '🎙️ பேசியே விளம்பரம் உருவாக்கு'
    },
    {
      id: 'pro',
      icon: <Crown className="w-6 h-6 text-emerald-700" />,
      badge: 'PRO BUSINESS PACK',
      title: '💳 நம்ம பூமி Pro மெம்பர்ஷிப்',
      price: '₹999 / வருடம் (மாதம் ₹83)',
      subPrice: 'அடிப்படைச் சேவைகள் எப்போதும் இலவசம் • விரிவான பிசினஸ் கருவிகள்',
      desc: 'ஏஜென்ட்கள் & சிறு வணிகர்களுக்கான முழுமையான டிஜிட்டல் பிசினஸ் பேக்கேஜ் — தேவையிருப்பவர்கள் மட்டும் எளிதாகத் தொடங்கலாம்.',
      features: [
        'வாட்டர்மார்க் இல்லாத HD போஸ்டர் & Visiting Card',
        'வரம்பற்ற GST இன்வாய்ஸ், கொட்டேஷன் & Customer Leads',
        'சிறப்பு வணிகக் காட்சி & முன்னுரிமை ஆதரவு'
      ],
      cta: 'Pro மெம்பர்ஷிப்பில் இணைக'
    },
    {
      id: 'franchise',
      icon: <MapPin className="w-6 h-6 text-emerald-700" />,
      badge: '75% MONTH 1 • 50% RECURRING',
      title: '🏢 Founding தாலுகா பார்ட்னர் உரிமம்',
      price: '₹2,999 / வாழ்நாள்',
      subPrice: 'முதல் மாதம் 75% கமிஷன் • 2-ம் மாதம் முதல் 50% நிரந்தரப் பங்கு',
      desc: 'உங்கள் தாலுகாவின் அதிகாரப்பூர்வ பிரதிநிதியாகி உள்ளூர் கடைகளை இணைத்து முதல் மாதம் 75% மற்றும் தொடர்ந்து 50% வருமானம் பெறுங்கள்.',
      features: [
        'ஒரு தாலுகாவுக்கு ஒருவர் மட்டுமே Exclusive உரிமம் & Partner ID',
        'முதல் மாதம் 75% கமிஷன் • 2-வது மாதம் முதல் 50% தொடர் வருமானம்',
        'Zero-Typing Voice Studio மூலம் 1 நிமிடத்தில் கடைகளை இணைக்கலாம்'
      ],
      cta: 'தாலுகா பார்ட்னராக விண்ணப்பிக்க'
    }
  ];

  const handleDistrictSelect = (dist) => {
    setAdDistrict(dist);
    setAdTaluk(getInitialTaluk(dist));
  };

  const handlePhoneInput = (val) => {
    const cleanPhone = val.replace(/[^\d+]/g, '');
    setAdPhone(cleanPhone);
    if (sameAsPhone) {
      setAdWhatsapp(cleanPhone);
    }
  };

  const handleSameAsPhoneToggle = (checked) => {
    setSameAsPhone(checked);
    if (checked) {
      setAdWhatsapp(adPhone);
    }
  };

  const buildNeatTamilAd = (cleanOfferBody = '', overrides = {}) => {
    const finalName = (overrides.shopName ?? shopName).trim() || 'சிறப்பு அறிவிப்பு';
    const finalDist = (overrides.district ?? adDistrict).trim();
    const finalTaluk = (overrides.taluk ?? adTaluk).trim();
    const finalVillage = (overrides.village ?? adVillage).trim();
    const finalPin = (overrides.pincode ?? adPincode).trim();
    const finalCat = (overrides.category ?? adCategory).trim();
    const finalSize = (overrides.size ?? adSize).trim();
    const finalAmount = (overrides.amount ?? adAmount).trim();
    const finalPhone = (overrides.phone ?? adPhone).trim();

    const placeLine = [finalVillage, finalTaluk, finalDist].filter(Boolean).join(', ');
    const pinSuffix = finalPin ? ` (Pincode: ${finalPin})` : '';

    const pureBody = (cleanOfferBody || '')
      .replace(/^📢[^\n]*\n?/gm, '')
      .replace(/^📍[^\n]*\n?/gm, '')
      .replace(/^🏷️[^\n]*\n?/gm, '')
      .replace(/^📐[^\n]*\n?/gm, '')
      .replace(/^📞[^\n]*\n?/gm, '')
      .replace(/^✨\s*சிறப்பு விவரம்:\s*/gm, '')
      .replace(/\s+/g, ' ')
      .trim();

    const specLine = [
      finalSize ? `📐 அளவு: ${finalSize}` : '',
      finalAmount ? `💰 விலை / கட்டணம்: ${finalAmount}` : ''
    ].filter(Boolean).join('  •  ');

    return [
      `📢 ${finalName}`,
      placeLine ? `📍 இடம்: ${placeLine}${pinSuffix}` : '',
      finalCat ? `🏷️ பிரிவு: ${finalCat}` : '',
      specLine,
      pureBody ? `✨ சிறப்பு விவரம்: ${pureBody}${/[.!?।]$/.test(pureBody) ? '' : '.'}` : '',
      finalPhone ? `📞 தொடர்புக்கு: ${finalPhone}` : ''
    ].filter(Boolean).join('\n');
  };

  // அசல் ஆடியோ கோப்பை Supabase Storage-ல் சேமித்தல்
  const uploadOriginalVoiceToSupabase = async (audioBlob, mimeType) => {
    if (!audioBlob || audioBlob.size === 0) return '';
    setIsUploadingVoice(true);
    try {
      const ext = mimeType.includes('mp4') ? 'm4a' : 'webm';
      const fileName = `ads/${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from(VOICE_BUCKET)
        .upload(fileName, audioBlob, {
          contentType: mimeType || 'audio/webm',
          upsert: false
        });

      if (uploadError) {
        console.warn('Voice storage upload warning:', uploadError.message);
        return '';
      }

      const { data: urlData } = supabase.storage
        .from(VOICE_BUCKET)
        .getPublicUrl(fileName);

      const publicUrl = urlData?.publicUrl || '';
      if (publicUrl) {
        setVoiceAudioUrl(publicUrl);
      }
      return publicUrl;
    } catch (err) {
      console.warn('Voice upload exception:', err);
      return '';
    } finally {
      setIsUploadingVoice(false);
    }
  };

  // நேரடி ஆடியோவை Gemini AI-க்கு அனுப்பித் துல்லியமாகப் பிரித்தெடுத்தல்
  const processAudioWithGemini = async (audioBlob, mimeType) => {
    setIsPolishingAI(true);
    setVoiceStatusMsg('✨ உங்கள் அசல் குரலைச் சேமித்து, Gemini AI மூலம் துல்லியமாகப் பிரித்தெடுக்கிறது...');

    const uploadedUrl = await uploadOriginalVoiceToSupabase(audioBlob, mimeType);

    try {
      const base64Audio = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result || '';
          const base64Part = String(result).split(',')[1] || '';
          resolve(base64Part);
        };
        reader.onerror = reject;
        reader.readAsDataURL(audioBlob);
      });

      const res = await fetch('/api/parse-voice-ad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioBase64: base64Audio, mimeType })
      });

      const data = await res.json();

      if (data && !data.fallback) {
        const nextShopName = data.shopName && !shopName.trim() ? data.shopName : shopName;
        if (data.shopName && !shopName.trim()) setShopName(data.shopName);

        let nextPhone = adPhone;
        if (data.phone && !adPhone.trim()) {
          const digits = String(data.phone).replace(/\D/g, '').slice(-10);
          if (digits.length === 10) {
            nextPhone = digits;
            setAdPhone(digits);
            if (sameAsPhone) setAdWhatsapp(digits);
          }
        }

        let nextDistrict = adDistrict;
        if (data.district && DISTRICT_TALUKS?.[data.district]) {
          nextDistrict = data.district;
          handleDistrictSelect(data.district);
        }

        let nextTaluk = adTaluk;
        if (data.taluk) {
          nextTaluk = data.taluk;
          setAdTaluk(data.taluk);
        }

        const nextVillage = data.village && !adVillage.trim() ? data.village : adVillage;
        if (data.village && !adVillage.trim()) setAdVillage(data.village);

        const nextPincode = data.pincode && !adPincode.trim() ? String(data.pincode).replace(/\D/g, '').slice(0, 6) : adPincode;
        if (nextPincode !== adPincode) setAdPincode(nextPincode);

        let nextCategory = adCategory;
        if (data.category && AD_CATEGORIES.includes(data.category)) {
          nextCategory = data.category;
          setAdCategory(data.category);
        }

        const nextSize = data.size && !adSize.trim() ? data.size : adSize;
        if (data.size && !adSize.trim()) setAdSize(data.size);

        const nextAmount = data.amount && !adAmount.trim() ? data.amount : adAmount;
        if (data.amount && !adAmount.trim()) setAdAmount(data.amount);

        const newlyExtractedOffer = (data.cleanedOffer || '').trim();
        const existingCleanOffer = offerText
          .replace(/^📢[^\n]*\n?/gm, '')
          .replace(/^📍[^\n]*\n?/gm, '')
          .replace(/^🏷️[^\n]*\n?/gm, '')
          .replace(/^📐[^\n]*\n?/gm, '')
          .replace(/^📞[^\n]*\n?/gm, '')
          .replace(/^✨\s*சிறப்பு விவரம்:\s*/gm, '')
          .trim();

        const combinedOffer = existingCleanOffer && newlyExtractedOffer
          ? `${existingCleanOffer} ${newlyExtractedOffer}`
          : (newlyExtractedOffer || existingCleanOffer);

        const formattedAd = buildNeatTamilAd(combinedOffer, {
          shopName: nextShopName,
          phone: nextPhone,
          district: nextDistrict,
          taluk: nextTaluk,
          village: nextVillage,
          pincode: nextPincode,
          category: nextCategory,
          size: nextSize,
          amount: nextAmount
        });

        setOfferText(formattedAd);
        setVoiceStatusMsg(
          uploadedUrl
            ? '✅ அசல் குரல் சேமிக்கப்பட்டது & விவரங்கள் துல்லியமாக நிரப்பப்பட்டன!'
            : '✅ உங்கள் தமிழ்ப் பேச்சு துல்லியமாகப் பிரித்தெடுக்கப்பட்டு நிரப்பப்பட்டது!'
        );
      } else {
        setVoiceStatusMsg(`⚠️ AI தகவல்: ${data?.error || 'கீழே உள்ள கட்டங்களில் விவரங்களை நிரப்பவும்'}`);
      }
    } catch {
      setVoiceStatusMsg('⚠️ இணைய இணைப்புச் சிக்கல். கீழே உள்ள கட்டங்களில் நேரடியாகத் திருத்தலாம்.');
    } finally {
      setIsPolishingAI(false);
    }
  };

  // நேரடி மைக் ஆடியோ பதிவு (16 kbps வேகமான பதிவோடு)
  const toggleAudioRecording = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    if (typeof window === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      alert('உங்கள் பிரவுசரில் மைக் ஆடியோ பதிவு வசதி இல்லை.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredMime = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4';
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: preferredMime,
        audioBitsPerSecond: 16000
      });
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const audioBlob = new Blob(audioChunksRef.current, { type: preferredMime });
        const localUrl = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(localUrl);
        processAudioWithGemini(audioBlob, preferredMime);
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);
      setVoiceStatusMsg('🔴 பேசுங்கள்... உங்கள் அசல் குரல் தெளிவாகப் பதிவாகிறது. முடிந்ததும் சிவப்பு பட்டனை அழுத்தவும்.');
    } catch (err) {
      alert('மைக் அனுமதி (Microphone Permission) வழங்கவும்: ' + err.message);
    }
  };

  const handleDeleteLastSegment = () => {
    const current = offerText.trim();
    if (!current) return;
    const lines = current.split('\n').filter((l) => l.trim() !== '');
    if (lines.length > 1) {
      setOfferText(lines.slice(0, -1).join('\n'));
    } else {
      setOfferText('');
    }
  };

  const handleClearOfferText = () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    }
    setOfferText('');
    setRecordedAudioUrl('');
    setVoiceAudioUrl('');
    setVoiceStatusMsg('');
  };

  const handlePolishTypedText = async () => {
    if (!offerText.trim()) return;
    setIsPolishingAI(true);
    try {
      const res = await fetch('/api/parse-voice-ad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: offerText.trim() })
      });
      const data = await res.json();
      const bodyToFormat = (data && !data.fallback && data.cleanedOffer) ? data.cleanedOffer : offerText;
      setOfferText(buildNeatTamilAd(bodyToFormat));
    } catch {
      setOfferText(buildNeatTamilAd(offerText));
    } finally {
      setIsPolishingAI(false);
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxWidth = 600;
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setShopPhoto(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handlePreviewVoice = () => {
    if (typeof window === 'undefined' || !offerText.trim()) return;
    if (voiceAudioUrl || recordedAudioUrl) {
      const audioPlayer = new Audio(voiceAudioUrl || recordedAudioUrl);
      audioPlayer.play().catch(() => {});
      return;
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(offerText.replace(/[📢📍🏷️📐💰✨📞]/g, ''));
      utterance.lang = 'ta-IN';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSubmitVoiceAd = async (e) => {
    e.preventDefault();
    if (!shopName.trim() || !adPhone.trim() || !adDistrict.trim() || !offerText.trim()) {
      alert('தயவுசெய்து பெயர்/கடை, போன் நம்பர், மாவட்டம் மற்றும் விளம்பர விவரங்களை நிரப்பவும்.');
      return;
    }

    setSubmittingAd(true);
    const newAdId = generateUniqueAdId();
    const cleanPartnerCode = partnerCode.trim().toUpperCase();
    const finalWhatsapp = (sameAsPhone ? adPhone : adWhatsapp || adPhone).trim();

    try {
      const { error } = await supabase.from('module_advertisements').insert([
        {
          module_key: 'voice_studio',
          district: adDistrict.trim(),
          taluk: adTaluk.trim() || null,
          business_name: shopName.trim(),
          contact_person: shopName.trim(),
          phone_number: adPhone.trim(),
          whatsapp_number: finalWhatsapp,
          ad_title: `🎙️ ${shopName.trim()} (${newAdId})`,
          ad_description: offerText.trim(),
          ad_tier: adTier,
          status: 'pending',
          extra_details: {
            ad_id: newAdId,
            village: adVillage.trim() || null,
            taluk: adTaluk.trim() || null,
            district: adDistrict.trim(),
            pincode: adPincode.trim() || null,
            ad_category: adCategory,
            size_info: adSize.trim() || null,
            amount_info: adAmount.trim() || null,
            whatsapp_number: finalWhatsapp,
            photo_url: shopPhoto || null,
            voice_url: voiceAudioUrl || null,
            submitted_by_partner: cleanPartnerCode || null,
            commission_month1: '75%',
            commission_recurring: '50%',
            source: 'gemini_multimodal_voice_studio'
          }
        }
      ]);

      if (error) {
        alert('விளம்பரம் சேமிப்பதில் பிழை: ' + error.message);
      } else {
        setAdSuccessInfo({
          adId: newAdId,
          partnerId: cleanPartnerCode || 'நேரடி வாடிக்கையாளர்',
          title: shopName.trim(),
          voiceSaved: Boolean(voiceAudioUrl),
          location: [adVillage.trim(), adTaluk.trim(), adDistrict.trim(), adPincode.trim()].filter(Boolean).join(', ')
        });
        setOfferText('');
        setRecordedAudioUrl('');
        setVoiceAudioUrl('');
        setVoiceStatusMsg('');
        setShopName('');
        setAdVillage('');
        setAdPincode('');
        setAdSize('');
        setAdAmount('');
        setShopPhoto('');
      }
    } catch (err) {
      alert('சர்வர் பிழை: ' + err.message);
    } finally {
      setSubmittingAd(false);
    }
  };

  const handleApplyWhatsApp = (e) => {
    e.preventDefault();
    const activePlan = plans.find((p) => p.id === selectedPlan);
    const msg = `🚀 *நம்ம பூமி 360° பிசினஸ் & பார்ட்னர் விண்ணப்பம்*\n\n📌 *தேர்ந்தெடுத்த திட்டம்:* ${activePlan.title} (${activePlan.price})\n👤 *பெயர்:* ${applicantName || 'குறிப்பிடவில்லை'}\n📞 *தொலைபேசி:* ${applicantPhone || 'குறிப்பிடவில்லை'}\n📍 *மாவட்டம்:* ${applicantDistrict}\n\nவணக்கம் பார்ட்னர்! நான் இந்தத் திட்டத்தில் இணைய விரும்புகிறேன். மேல் விவரங்கள் அனுப்பவும்.`;
    window.open(getWhatsAppUrl(msg), '_blank');
  };

  const talukOptions = DISTRICT_TALUKS?.[adDistrict] || [];

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 my-6 bg-gradient-to-br from-white via-emerald-50/40 to-white rounded-3xl border border-emerald-200 text-slate-900 shadow-2xl">
      <div className="text-center max-w-3xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold px-3 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" /> அடிப்படைச் சேவைகள் எப்போதும் இலவசம் • விருப்ப விளம்பர & பார்ட்னர் திட்டங்கள்
        </span>
        <h2 className="text-2xl md:text-3xl font-extrabold mt-3 bg-gradient-to-r from-white via-emerald-200 to-amber-300 bg-clip-text text-transparent">
          உங்கள் தொழிலை 38 மாவட்டங்களுக்கும் கொண்டு செல்லுங்கள்
        </h2>
        <p className="text-slate-600 text-xs md:text-sm mt-2">
          தெளிவான வரிசையில் விவரங்களை நிரப்பலாம் அல்லது தமிழில் பேசியே AI மூலம் விளம்பரம் உருவாக்கலாம் — தாலுகா பார்ட்னர்களுக்கு முதல் மாதம் 75% மற்றும் 2-ம் மாதம் முதல் 50% கமிஷன்!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {plans.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          return (
            <div
              key={plan.id}
              onClick={() => {
                if (plan.id === 'franchise') {
                  window.location.href = '/partner-apply';
                } else if (plan.id === 'ads') {
                  setSelectedPlan('ads');
                  setShowVoiceStudio(true);
                } else {
                  setSelectedPlan(plan.id);
                }
              }}
              className={`cursor-pointer rounded-2xl p-5 border transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-emerald-50 border-emerald-200 shadow-lg shadow-amber-500/10 scale-[1.01]'
                  : 'bg-white/5 border-white/10 hover:border-emerald-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 bg-white shadow-sm rounded-xl border border-white/10">{plan.icon}</div>
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-900">
                    {plan.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{plan.title}</h3>
                <p className="text-xl font-extrabold text-emerald-800 mt-1">{plan.price}</p>
                <p className="text-[11px] font-semibold text-emerald-700 mt-0.5">{plan.subPrice}</p>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{plan.desc}</p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-3">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (plan.id === 'franchise') {
                    window.location.href = '/partner-apply';
                  } else if (plan.id === 'ads') {
                    setSelectedPlan('ads');
                    setShowVoiceStudio((prev) => !prev);
                  } else {
                    setSelectedPlan(plan.id);
                  }
                }}
                className={`mt-5 w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
                  plan.id === 'franchise'
                    ? 'bg-gradient-to-r from-sky-400 to-emerald-400 text-slate-950 hover:opacity-95 shadow-md'
                    : isSelected
                    ? 'bg-amber-400 text-slate-900'
                    : 'bg-white/10 text-slate-900 hover:bg-white/20'
                }`}
              >
                {plan.cta} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      {showVoiceStudio && (
        <div className="mb-8 bg-white shadow-sm border-2 border-emerald-200 rounded-2xl p-5 md:p-6 shadow-2xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-lg font-extrabold text-emerald-800 flex items-center gap-2">
                🎙️ நம்ம பூமி விளம்பரப் பதிவு & Gemini AI Voice Studio
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                மைக் பட்டனை அழுத்தித் தமிழில் பேசி முடித்ததும் நிறுத்துங்கள் — உங்கள் அசல் குரல் சேமிக்கப்படுவதுடன் Gemini AI துல்லியமாக விவரங்களையும் நிரப்பிவிடும்!
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowVoiceStudio(false)}
              className="text-xs text-slate-500 hover:text-slate-900 self-start sm:self-center"
            >
              ✕ மூடு
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center space-y-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              {shopPhoto ? (
                <div className="relative w-full max-w-[220px]">
                  <img
                    src={shopPhoto}
                    alt="Shop Preview"
                    className="w-full h-24 object-cover rounded-xl border border-emerald-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShopPhoto('')}
                    className="absolute -top-2 -right-2 bg-red-600 text-white p-1.5 rounded-full shadow"
                    title="புகைப்படத்தை நீக்கு"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-16 h-16 rounded-full bg-slate-100 hover:bg-slate-200 border-2 border-dashed border-emerald-200 flex items-center justify-center text-emerald-800 transition"
                >
                  <Camera className="w-7 h-7" />
                </button>
              )}
              <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                {shopPhoto ? '✅ கடை / பொருள் புகைப்படம் இணைக்கப்பட்டது' : '📸 கடை / நிலம் / பொருள் போட்டோ சேர்க்க (விருப்பம்)'}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center bg-slate-50 border border-emerald-200 rounded-2xl p-4 text-center space-y-2.5">
              <button
                type="button"
                disabled={isPolishingAI || isUploadingVoice}
                onClick={toggleAudioRecording}
                className={`w-16 h-16 rounded-full flex items-center justify-center shadow-xl transition transform active:scale-95 disabled:opacity-50 ${
                  isRecording
                    ? 'bg-red-600 animate-pulse ring-4 ring-red-400/40'
                    : 'bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 hover:scale-105'
                }`}
              >
                {isRecording ? <Square className="w-6 h-6 text-slate-900 fill-white" /> : <Mic className="w-7 h-7" />}
              </button>
              <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                {isRecording
                  ? '🔴 பேசுங்கள்... முடிந்ததும் சிவப்பு பட்டனை அழுத்தவும்'
                  : isUploadingVoice
                  ? '☁️ அசல் குரல் Storage-ல் சேமிக்கப்படுகிறது...'
                  : isPolishingAI
                  ? '✨ Gemini AI உங்கள் குரலை எழுத்தாக மாற்றுகிறது...'
                  : offerText.trim()
                  ? '🎙️ மேலும் தொடர்ந்து பேச மைக் அழுத்தவும்'
                  : '🎙️ தமிழில் பேச மைக் பட்டனை அழுத்தவும்'}
              </p>
              <p className="text-[11px] text-slate-600 leading-relaxed max-w-sm">
                உதாரணம்: &ldquo;என் பெயர் முருகன், காயரம்பேடு செங்கல்பட்டு, 1200 சதுர அடி வீட்டுமனை 15 லட்சம், போன் 98400 12345&rdquo;
              </p>
              {voiceStatusMsg && (
                <p className="text-[11px] font-semibold text-emerald-800 bg-white shadow-sm px-3 py-1 rounded-lg border border-emerald-200">
                  {voiceStatusMsg}
                </p>
              )}
              {(voiceAudioUrl || recordedAudioUrl) && (
                <div className="w-full max-w-xs space-y-1">
                  <audio controls src={voiceAudioUrl || recordedAudioUrl} className="h-8 w-full" />
                  {voiceAudioUrl && (
                    <p className="text-[10px] text-emerald-700 font-semibold">
                      ☁️ அசல் குரல் Cloud Storage-ல் சேமிக்கப்பட்டது
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmitVoiceAd} className="space-y-5">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
              <p className="text-xs font-extrabold text-emerald-800">1. அடிப்படை & தொடர்பு விவரங்கள்</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-emerald-700 mb-1">
                    பெயர் / கடை அல்லது நிறுவனம் பெயர் *
                  </label>
                  <input
                    type="text"
                    required
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="எ.கா: முருகன் / ஸ்ரீ முருகன் ரியல் எஸ்டேட்"
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-700 mb-1">
                    போன் நம்பர் (10 இலக்கம்) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={adPhone}
                    onChange={(e) => handlePhoneInput(e.target.value)}
                    placeholder="98400 XXXXX"
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-bold text-emerald-700">
                      வாட்ஸாப்ப் நம்பர்
                    </label>
                    <label className="flex items-center gap-1 text-[10px] text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sameAsPhone}
                        onChange={(e) => handleSameAsPhoneToggle(e.target.checked)}
                        className="accent-emerald-400"
                      />
                      <span>போன் நம்பரே வாட்ஸாப்ப்</span>
                    </label>
                  </div>
                  <input
                    type="tel"
                    disabled={sameAsPhone}
                    value={sameAsPhone ? adPhone : adWhatsapp}
                    onChange={(e) => setAdWhatsapp(e.target.value)}
                    placeholder="WhatsApp எண்"
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 disabled:opacity-70 text-slate-900 text-xs outline-none focus:border-emerald-200"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
              <p className="text-xs font-extrabold text-emerald-800">2. இடம் & முகவரி விவரங்கள் (வரிசைப்படி)</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-emerald-700 mb-1">மாவட்டம் *</label>
                  <select
                    required
                    value={adDistrict}
                    onChange={(e) => handleDistrictSelect(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
                  >
                    {districtList.map((dist) => (
                      <option key={dist} value={dist}>{dist}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-700 mb-1">தாலுகா *</label>
                  {talukOptions.length > 0 ? (
                    <select
                      value={adTaluk}
                      onChange={(e) => setAdTaluk(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
                    >
                      {talukOptions.map((t, idx) => {
                        const tName = typeof t === 'object' ? t.ta : t;
                        return <option key={idx} value={tName}>{tName}</option>;
                      })}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={adTaluk}
                      onChange={(e) => setAdTaluk(e.target.value)}
                      placeholder="தாலுகா பெயர்"
                      className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-700 mb-1">ஊர் / பகுதி</label>
                  <input
                    type="text"
                    value={adVillage}
                    onChange={(e) => setAdVillage(e.target.value)}
                    placeholder="எ.கா: சாலவாக்கம் / கூடுவாஞ்சேரி"
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-700 mb-1">Pincode</label>
                  <input
                    type="text"
                    maxLength={6}
                    value={adPincode}
                    onChange={(e) => setAdPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="எ.கா: 603202"
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 font-mono text-xs outline-none focus:border-emerald-200"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
              <p className="text-xs font-extrabold text-emerald-800">3. விளம்பரம் பிரிவு, அளவு & பணம் விவரங்கள்</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-emerald-700 mb-1">விளம்பரம் பிரிவு *</label>
                  <select
                    value={adCategory}
                    onChange={(e) => setAdCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
                  >
                    {AD_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-700 mb-1">அளவு (நிலம் / கடை / விவரம்)</label>
                  <input
                    type="text"
                    value={adSize}
                    onChange={(e) => setAdSize(e.target.value)}
                    placeholder="எ.கா: 1200 sq ft / 2 ஏக்கர் / முழு விவரம்"
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-700 mb-1">பணம் / விலை அல்லது கட்டணம்</label>
                  <input
                    type="text"
                    value={adAmount}
                    onChange={(e) => setAdAmount(e.target.value)}
                    placeholder="எ.கா: ₹15 லட்சம் / ₹99 / பேசி முடிவு"
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <label className="text-xs font-bold text-emerald-800">
                  4. விளம்பர வசனம் / சிறப்புச் சலுகை & கூடுதல் விவரம் *
                </label>
                <div className="flex flex-wrap items-center gap-1.5">
                  {offerText && (
                    <>
                      <button
                        type="button"
                        onClick={handleDeleteLastSegment}
                        className="inline-flex items-center gap-1 text-[11px] bg-slate-200 hover:bg-slate-600 text-emerald-800 font-bold px-2.5 py-1 rounded-lg border border-slate-600"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> கடைசி வரி நீக்கு
                      </button>
                      <button
                        type="button"
                        onClick={handleClearOfferText}
                        className="inline-flex items-center gap-1 text-[11px] bg-red-600/85 hover:bg-red-600 text-white font-bold px-2.5 py-1 rounded-lg"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> அழி
                      </button>
                      <button
                        type="button"
                        onClick={handlePolishTypedText}
                        disabled={isPolishingAI}
                        className="inline-flex items-center gap-1 text-[11px] bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-2.5 py-1 rounded-lg"
                      >
                        <Wand2 className="w-3.5 h-3.5" /> {isPolishingAI ? 'AI திருத்துகிறது...' : 'வடிவமைத்துச் சுத்தப்படுத்து'}
                      </button>
                      <button
                        type="button"
                        onClick={handlePreviewVoice}
                        className="inline-flex items-center gap-1 text-[11px] bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-2.5 py-1 rounded-lg"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> குரலில் கேட்டுப் பார்
                      </button>
                    </>
                  )}
                </div>
              </div>
              <textarea
                rows={6}
                required
                value={offerText}
                onChange={(e) => setOfferText(e.target.value)}
                placeholder="மைக்கில் பேசியதும் AI உருவாக்கும் சுத்தமான தமிழ் விளம்பரம் இங்கே வரி வரியாக வரும் (தேவைப்பட்டால் நேரடியாகவும் திருத்தலாம்)..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs leading-relaxed outline-none focus:border-emerald-200"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-emerald-800 mb-1">
                  5. தாலுகா பார்ட்னர் ID (இருந்தால் — 75% / 50% கமிஷன் கணக்குக்கு)
                </label>
                <input
                  type="text"
                  value={partnerCode}
                  onChange={(e) => setPartnerCode(e.target.value.toUpperCase())}
                  placeholder="எ.கா: NB360-CGL-TKK-001"
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-emerald-200 text-emerald-800 font-mono text-xs uppercase outline-none focus:border-emerald-200"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-emerald-700 mb-1">
                  6. வெளியீட்டு வகை
                </label>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="adTier"
                      checked={adTier === 'basic'}
                      onChange={() => setAdTier('basic')}
                    />
                    <span>அடிப்படைப் பதிவு / Basic</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer text-emerald-800 font-bold">
                    <input
                      type="radio"
                      name="adTier"
                      checked={adTier === 'featured'}
                      onChange={() => setAdTier('featured')}
                    />
                    <span>★ Featured பேனர் (₹99)</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={submittingAd || isUploadingVoice}
                className="bg-gradient-to-r from-amber-400 to-emerald-400 hover:opacity-95 disabled:opacity-50 text-slate-950 font-extrabold px-6 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-4 h-4" />
                {submittingAd ? 'அனுப்பப்படுகிறது...' : 'விளம்பரத்தை ஆய்வுக்கு அனுப்பு (Submit Ad)'}
              </button>
            </div>
          </form>

          {adSuccessInfo && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-1">
              <p className="font-extrabold text-emerald-700 text-sm">
                ✅ உங்கள் விளம்பரம் வெற்றிகரமாக அட்மின் ஆய்வுக்கு அனுப்பப்பட்டுவிட்டது!
              </p>
              <p className="text-slate-700">
                🆔 தனிப்பட்ட Ad ID: <strong className="font-mono text-emerald-800">{adSuccessInfo.adId}</strong> | 🤝 பார்ட்னர் ID: <strong className="font-mono text-emerald-700">{adSuccessInfo.partnerId}</strong>
              </p>
              {adSuccessInfo.location && (
                <p className="text-slate-600 text-[11px]">📍 இடம்: {adSuccessInfo.location}</p>
              )}
              <p className="text-emerald-700 text-[11px]">
                {adSuccessInfo.voiceSaved ? '🎙️ அசல் குரல் பதிவு Cloud Storage-ல் பாதுகாப்பாகச் சேமிக்கப்பட்டது.' : 'நிர்வாகி ஒப்புதல் அளித்தவுடன் உங்கள் மாவட்ட மக்களின் மொபைலில் நேரலையாகும்.'}
              </p>
            </div>
          )}
        </div>
      )}

      <form
        onSubmit={handleApplyWhatsApp}
        className="bg-white shadow-sm border border-emerald-200 rounded-2xl p-4 md:p-5 grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
      >
        <div>
          <label className="block text-[11px] font-bold text-emerald-700 mb-1">உங்கள் பெயர் / நிறுவனம்</label>
          <input
            type="text"
            required
            placeholder="எ.கா: எஸ். உதயகுமார்"
            value={applicantName}
            onChange={(e) => setApplicantName(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-emerald-700 mb-1">WhatsApp எண்</label>
          <input
            type="tel"
            required
            placeholder="98400 XXXXX"
            value={applicantPhone}
            onChange={(e) => setApplicantPhone(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-emerald-700 mb-1">உங்கள் மாவட்டம்</label>
          <input
            type="text"
            placeholder="காஞ்சிபுரம் / சென்னை / மதுரை..."
            value={applicantDistrict}
            onChange={(e) => setApplicantDistrict(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-xs outline-none focus:border-emerald-200"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2.5 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold rounded-xl text-xs md:text-sm flex items-center justify-center gap-2 shadow-lg transition"
        >
          <Handshake className="w-4 h-4" /> உடனே இணைந்து தொடங்குக
        </button>
      </form>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500">
        <span className="flex items-center gap-1">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-700" /> தாலுகா பார்ட்னர்களுக்கு முதல் மாதம் 75% • 2-ம் மாதம் முதல் 50% கமிஷன்
        </span>
        <span>•</span>
        <span>பத்திரப்பதிவு & லீகல் ஆடிட் சேவை (₹499)</span>
        <span>•</span>
        <span>Google AdSense & SEO Ready Architecture</span>
      </div>
    </section>
  );
}