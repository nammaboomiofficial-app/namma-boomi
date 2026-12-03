export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { transcript } = req.body || {};
  if (!transcript || !transcript.trim()) {
    return res.status(400).json({ error: 'Transcript is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  // API Key இல்லாவிட்டால் பாதுகாப்பாக Fallback அனுப்புதல் (எந்தப் பிழையும் வராது)
  if (!apiKey) {
    return res.status(200).json({
      fallback: true,
      shopName: '',
      district: '',
      phone: '',
      cleanedOffer: transcript.trim()
    });
  }

  try {
    const prompt = `நீ ஒரு தமிழ் விளம்பர உதவியாளர். கீழே உள்ள வியாபாரியின் தமிழ்ப் பேச்சிலிருந்து விவரங்களைத் துல்லியமாகப் பிரித்தெடுத்து JSON வடிவில் மட்டும் கொடு.
பேச்சு: "${transcript.trim()}"

JSON வடிவம் (வேறு எந்த விளக்கமும் வேண்டாம்):
{
  "shopName": "கடை அல்லது தொழில் பெயர் (தெரியாவிட்டால் காலி '')",
  "district": "தமிழ்நாடு மாவட்டம் பெயர் தமிழில் (எ.கா: செங்கல்பட்டு, காஞ்சிபுரம், சென்னை - தெரியாவிட்டால் '')",
  "phone": "10 இலக்க தொலைபேசி எண் இருந்தால் மட்டும் (இல்லாவிட்டால் '')",
  "cleanedOffer": "எழுத்துப் பிழைகள் திருத்தப்பட்ட கவர்ச்சிகரமான தமிழ் விளம்பர வசனம்"
}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json'
          }
        })
      }
    );

    if (!response.ok) {
      throw new Error('Gemini API response not ok');
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(rawText);

    return res.status(200).json({
      fallback: false,
      shopName: parsed.shopName || '',
      district: parsed.district || '',
      phone: parsed.phone || '',
      cleanedOffer: parsed.cleanedOffer || transcript.trim()
    });
  } catch (error) {
    // ஏதேனும் பிழை வந்தாலும் ஆப் நிற்காமல் Fallback கொடுக்கும்
    return res.status(200).json({
      fallback: true,
      shopName: '',
      district: '',
      phone: '',
      cleanedOffer: transcript.trim()
    });
  }
}