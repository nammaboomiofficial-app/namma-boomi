// pages/api/generate-wholesale.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { product, district, quantity } = req.body;

  if (!product) {
    return res.status(400).json({ error: 'பொருளின் பெயர் அவசியம்.' });
  }

  const userDistrict = district || 'தமிழ்நாடு';
  const userQty = quantity || 'மொத்த அளவு';

  // 1. Gemini AI Live Search Engine (No Hardcoded Data)
  if (process.env.GEMINI_API_KEY) {
    try {
      const prompt = `Search live Google Search for actual B2B wholesale market information in Tamil Nadu for product query "${product}" (understand English, Tanglish, or Tamil), destination district "${userDistrict}", quantity "${userQty}".
Find actual active suppliers, real wholesale price range, and real mandis.

Return ONLY a strict raw JSON object with NO markdown tags:
{
  "priceRange": "Real wholesale market price range per kg/bag/ton in Tamil for ${product}.",
  "topHubs": "Actual manufacturing/wholesale hub towns in TN for ${product}.",
  "logistics": "Calculated freight cost estimate in Tamil to transport ${userQty} of ${product} to ${userDistrict}.",
  "gstTip": "Actual GST rate % and E-Way bill rules in Tamil for ${product}.",
  "smartTip": "Actionable buying tip in Tamil for ${product}.",
  "priceComparison": [
    { "hub": "Real Hub/Mandi Name 1", "price": "Real Wholesale Price", "quality": "Quality Grade" },
    { "hub": "Real Hub/Mandi Name 2", "price": "Real Wholesale Price", "quality": "Quality Grade" }
  ],
  "associationInfo": "Real Millers/Traders Association guidance for ${product} in TN.",
  "suppliers": [
    {
      "name": "REAL company/mill/mandi name found via search",
      "district": "${userDistrict}",
      "address": "Real address or town in TN",
      "phone": "Real contact phone number",
      "verified": true
    }
  ]
}`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            tools: [{ googleSearch: {} }]
          })
        }
      );

      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (rawText) {
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return res.status(200).json(JSON.parse(jsonMatch[0]));
        }
      }
    } catch (err) {
      console.error("Gemini Search Engine Error:", err);
    }
  }

  // 2. Groq AI Engine (Fallback without hardcoded values)
  if (process.env.GROQ_API_KEY) {
    try {
      const prompt = `Analyze real B2B market data in Tamil for product "${product}", district "${userDistrict}", quantity "${userQty}". Output ONLY a valid JSON object with keys: priceRange, topHubs, logistics, gstTip, smartTip, priceComparison, associationInfo, suppliers (array of objects with real TN mill/trader details).`;

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.1
        })
      });

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;

      if (content) {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return res.status(200).json(JSON.parse(jsonMatch[0]));
        }
      }
    } catch (err) {
      console.error("Groq Engine Error:", err);
    }
  }

  // 100% Clean Error Response (Zero Hardcoded Data)
  return res.status(500).json({
    error: 'நேரலைச் சந்தைத் தரவு பெறப்படவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.'
  });
}