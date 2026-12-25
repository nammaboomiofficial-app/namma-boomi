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

    // Dynamic model list fetch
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
      console.error("Dynamic model fetch error:", e);
    }

    if (validModels.length === 0) {
      validModels = ['gemini-2.5-flash', 'gemini-3.8-flash', 'gemini-2.0-flash'];
    }

    // Strictly Formatted Prompt with Wholesale vs Retail Breakdown
    const prompt = `You are a strict B2B Wholesale & Retail Market Analyst for Tamil Nadu.
Analyze current live figures for:
Product: "${cleanProduct}"
Destination District: "${userDistrict}"
Quantity requested: "${userQty}"

STRICT GUIDELINES:
1. WHOLESALE MANDI PRICE: Provide current bulk mandi price with standard unit (e.g. ₹X per 50kg bag or 1 Quintal, and base cost per kg).
2. RETAIL PRICE: Provide estimated current local retail shop price per kg in Tamil Nadu (சில்லறை விற்பனை விலை).
3. LOGISTICS & COOLIE: Lorry freight + loading/unloading (ஏற்ற இறக்கு கூலி).
4. FINAL LANDED COST: Final bulk landed cost per kg (Base + Transport + Coolie).

Respond strictly with ONLY a raw valid JSON object (NO markdown code blocks, NO text outside JSON):
{
  "priceRange": "Mandi wholesale price in Tamil (e.g., ₹2,200 - ₹2,600 per 50kg bag | Base: ₹44 - ₹52/kg).",
  "retailPrice": "Estimated local retail shop price in Tamil per kg (e.g., சில்லறை கடை விலை: ₹85 - ₹90 / கிலோ).",
  "topHubs": "Major mill and wholesale mandi hub towns in Tamil Nadu for ${cleanProduct}.",
  "logistics": "Detailed freight + loading/unloading breakdown in Tamil for transporting ${userQty} to ${userDistrict}.",
  "landedCost": "Calculated Estimated Final Wholesale Landed Cost per kg in Tamil (including base + transport + coolie).",
  "gstTip": "Actual GST % and E-Way bill rules in Tamil for ${cleanProduct}.",
  "smartTip": "1 practical smart buying advice in Tamil for ${cleanProduct}.",
  "priceComparison": [
    { "hub": "Hub Town 1", "price": "Wholesale Price per unit", "quality": "Grade Spec" },
    { "hub": "Hub Town 2", "price": "Wholesale Price per unit", "quality": "Grade Spec" }
  ]
}`;

    for (const modelName of validModels) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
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
        console.error(`Skipping ${modelName}:`, err.message);
      }
    }

    return res.status(503).json({ error: 'AI சேவையில் தற்காலிகத் தாமதம். மீண்டும் முயற்சிக்கவும்.' });

  } catch (globalError) {
    console.error("Global Handler Error:", globalError);
    return res.status(500).json({ error: 'சேவையகத்தில் இணைப்புப் பிழை ஏற்பட்டது.' });
  }
}
