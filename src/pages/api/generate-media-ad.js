// pages/api/generate-media-ad.js

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { category, businessName, offerText, contactNo, locationText } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const prompt = `You are a top Tamil advertising copywriter. Create a viral WhatsApp ad post and a catchy 15-second voice ad script in Tamil.

Business Name: ${businessName}
Category: ${category}
Offer/Details: ${offerText}
Contact: ${contactNo}
Location: ${locationText}

Output JSON format ONLY:
{
  "whatsappText": "Formatted text with emojis, catchline, bullet points, contact details",
  "voiceScript": "Exciting 15-second audio script in Tamil for radio/whatsapp voice message"
}`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        }
      );

      const data = await response.json();
      const aiRaw = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (aiRaw) {
        const cleanJson = JSON.parse(aiRaw.replace(/```json|```/g, ''));
        return res.status(200).json(cleanJson);
      }
    } catch (err) {
      // Fallback below
    }
  }

  // AI API இல்லையெனில் இயங்கும் ஸ்மார்ட் அகராதி
  const name = businessName || 'நமது நிறுவனம்';
  const loc = locationText || 'நமது ஊர்';
  const phone = contactNo || '9876543210';
  const detail = offerText || 'அனைத்து சிறப்பான சேவைகளும் சிறந்த முறையில் வழங்கப்படும்!';

  const whatsappText = `🌟 *${name}* 🌟
📍 இடம்: ${loc}

💥 *சிறப்புச் சலுகை அறிவிப்பு!* 💥

✨ ${detail}

🔥 தவறவிடாதீர்கள்! இன்றே தொடர்பு கொள்ளுங்கள்:
📞 *அழைக்க / வாட்ஸ்அப்:* ${phone}

#${category} #${name.replace(/\s+/g, '')} #TamilAds`;

  const voiceScript = `🎙️ [ஆடியோ விளம்பரம்]: 
வணக்கம்! ${loc}-ல் அமைந்துள்ள ${name} வழங்கும் பிரம்மாண்டமான அறிவிப்பு! ${detail}. மேலும் விவரங்களுக்கு இன்றே அழையுங்கள்: ${phone}!`;

  return res.status(200).json({ whatsappText, voiceScript });
}
