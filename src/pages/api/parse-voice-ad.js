export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { transcript, audioBase64, mimeType } = req.body || {};

  if ((!transcript || !transcript.trim()) && !audioBase64) {
    return res.status(400).json({ error: 'Audio or transcript is required' });
  }

  const apiKey = (process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || '').trim();

  if (!apiKey) {
    return res.status(200).json({
      fallback: true,
      error: 'Vercel-ல் GEMINI_API_KEY காணவில்லை',
      cleanedOffer: (transcript || '').trim(),
    });
  }

  const cleanMimeType = (mimeType || 'audio/webm').split(';')[0].trim();

  const prompt = `நீ ஒரு தமிழ்நாடு உள்ளூர் விளம்பர AI உதவியாளர். 
கொடுக்கப்பட்டுள்ள தமிழ் குரல் பதிவை (Audio) அல்லது உரையை மிகத் துல்லியமாகக் கேட்டு, வியாபாரி சொன்ன விவரங்களைப் பிரித்தெடுத்து சுத்தமான தமிழ் JSON வடிவில் மட்டும் கொடு.

முக்கிய விதிகள்:
1. பேச்சில் "தப்பா சேர்க்க", "மாவட்டம்", "பின்கோடு நம்பர்" போன்ற தேவையற்ற பேச்சு வார்த்தைகளை நீக்கிவிட்டு, வாடிக்கையாளர்களுக்குப் புரியும் அழகான விளம்பர வசனமாக (cleanedOffer) மாற்று.
2. எண்களை (போன் நம்பர், Pincode, விலை, அளவு) மிகச் சரியாகப் புரிந்துகொள் (எ.கா: "ஆறு பூஜ்யம் மூன்று இரண்டு பூஜ்யம் இரண்டு" -> "603202").
3. தெரியாத விவரங்களுக்கு காலி "" கொடு, ஊகித்துத் தவறாக எழுதாதே.

JSON வடிவம் (வேறு எந்த விளக்கமும் வேண்டாம்):
{
  "shopName": "கடை / நிறுவனம் / நபர் பெயர்",
  "phone": "10 இலக்க மொபைல் எண் (எண்கள் மட்டும்)",
  "district": "தமிழ்நாடு மாவட்டம் பெயர் தமிழில் (எ.கா: செங்கல்பட்டு, காஞ்சிபுரம், சென்னை)",
  "taluk": "தாலுகா பெயர் தமிழில்",
  "village": "ஊர் அல்லது பகுதி பெயர் தமிழில்",
  "pincode": "6 இலக்க Pincode எண் மட்டும்",
  "category": "கீழே உள்ளவற்றில் பொருத்தமான ஒன்று: ரியல் எஸ்டேட் / மனை / நிலம் | விவசாயம் & மண்டி / உரங்கள் | மளிகை / சூப்பர் மார்க்கெட் | ஜவுளி / ஆடைகள் | உணவகம் / டீ கடை / பேக்கரி | கல்வி / பயிற்சி மையம் | ஆட்டோ / வாகனம் / சர்வீஸ் | பிற உள்ளூர் சேவைகள்",
  "size": "நிலம் / கடை அளவு அல்லது நாட்கள் (எ.கா: 1200 sq ft, 2 ஏக்கர்)",
  "amount": "விலை அல்லது கட்டணம் (எ.கா: ₹15 லட்சம், ₹99)",
  "cleanedOffer": "சலுகை மற்றும் சிறப்பு அம்சங்கள் மட்டும் அடங்கிய சுத்தமான, கவர்ச்சிகரமான தமிழ் விளம்பர வாக்கியம் (பெயர், போன், ஊர் விவரங்களை இதில் திரும்ப எழுத வேண்டாம்)"
}`;

  const parts = [{ text: prompt }];

  if (audioBase64) {
    parts.push({
      inline_data: {
        mime_type: cleanMimeType,
        data: audioBase64,
      },
    });
  } else if (transcript) {
    parts.push({ text: `வியாபாரியின் பேச்சு: "${transcript.trim()}"` });
  }

  const modelsToTry = ['gemini-3.8-flash', 'gemini-3.0-flash', 'gemini-2.5-flash'];
  let lastErrorMsg = '';

  for (const modelName of modelsToTry) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: {
              temperature: 0.1,
              thinkingConfig: {
                thinkingBudget: 0,
              },
            },
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        lastErrorMsg = data?.error?.message || `HTTP ${response.status}`;
        continue;
      }

      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const cleanedJsonText = rawText.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(cleanedJsonText);

      return res.status(200).json({
        fallback: false,
        shopName: parsed.shopName || '',
        phone: parsed.phone || '',
        district: parsed.district || '',
        taluk: parsed.taluk || '',
        village: parsed.village || '',
        pincode: parsed.pincode || '',
        category: parsed.category || '',
        size: parsed.size || '',
        amount: parsed.amount || '',
        cleanedOffer: parsed.cleanedOffer || (transcript || '').trim(),
      });
    } catch (error) {
      lastErrorMsg = error.message;
    }
  }

  return res.status(200).json({
    fallback: true,
    error: lastErrorMsg || 'Gemini AI பதில் அளிக்கவில்லை',
    cleanedOffer: (transcript || '').trim(),
  });
}