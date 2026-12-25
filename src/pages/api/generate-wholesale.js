// src/pages/api/generate-wholesale.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { product, district, quantity } = req.body;

    if (!product) {
      return res.status(400).json({ error: 'பொருளின் பெயர் அவசியம்.' });
    }

    const cleanProduct = product.trim();
    const userDistrict = district || 'தமிழ்நாடு';
    const userQty = quantity || '100 மூட்டை';

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY அமைக்கப்படவில்லை.' });
    }

    // 1. Fetch all currently available models for this API Key dynamically
    let validModels = [];
    try {
      const modelListRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
      );
      if (modelListRes.ok) {
        const modelData = await modelListRes.json();
        if (modelData.models) {
          validModels = modelData.models
            .filter(m => m.supportedGenerationMethods?.includes('generateContent'))
            .map(m => m.name.replace('models/', ''))
            .filter(name => !name.includes('tts') && !name.includes('image') && !name.includes('transcribe'));
        }
      }
    } catch (e) {
      console.error("Error fetching dynamic model list:", e);
    }

    // Fallback model list if dynamic fetch encounters network issues
    if (validModels.length === 0) {
      validModels = ['gemini-2.5-flash', 'gemini-3.8-flash', 'gemini-2.0-flash'];
    }

    const prompt = `Search live B2B wholesale prices in Tamil Nadu right now and provide accurate real-time details in Tamil for:
Product: "${cleanProduct}"
Destination District: "${userDistrict}"
Quantity: "${userQty}"

Respond strictly with ONLY a raw valid JSON object (NO markdown code blocks, NO text outside JSON):
{
  "priceRange": "Give exact current live wholesale market price range in Tamil for ${cleanProduct}.",
  "topHubs": "List major mill and mandi hub towns in Tamil Nadu for ${cleanProduct}.",
  "logistics": "Calculate lorry freight charge estimate in Tamil to move ${userQty} of ${cleanProduct} to ${userDistrict}.",
  "gstTip": "Actual GST % and E-Way bill rules in Tamil for ${cleanProduct}.",
  "smartTip": "1 practical smart buying advice in Tamil for ${cleanProduct}.",
  "priceComparison": [
    { "hub": "Hub Town 1", "price": "Wholesale Price Range", "quality": "Grade Spec" },
    { "hub": "Hub Town 2", "price": "Wholesale Price Range", "quality": "Grade Spec" }
  ]
}`;

    // 2. Iterate through available models with a 6-second timeout per attempt
    for (const modelName of validModels) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000); // 6-second timeout per model

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }]
            }),
            signal: controller.signal
          }
        );

        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();
          const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const jsonMatch = rawText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
              const parsed = JSON.parse(jsonMatch[0]);
              return res.status(200).json(parsed);
            }
          }
        }
      } catch (err) {
        console.error(`Skipping model ${modelName} due to error/timeout:`, err.message);
      }
    }

    return res.status(503).json({ error: 'நேரலை AI சேவையில் தற்காலிகத் தாமதம். தயவுசெய்து மீண்டும் ஒருமுறை முயற்சிக்கவும்.' });

  } catch (globalError) {
    console.error("Global Handler Error:", globalError);
    return res.status(500).json({ error: 'சேவையகத்தில் இணைப்புப் பிழை ஏற்பட்டது.' });
  }
}
