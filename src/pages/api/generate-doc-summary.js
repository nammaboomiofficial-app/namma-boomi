// pages/api/generate-doc-summary.js

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { docType, docText } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const prompt = `You are a legal and land document expert in Tamil Nadu.
Analyze the following document text and provide a comprehensive, simple, bulleted summary in formal Tamil.

Document Type: ${docType === 'ec' ? 'Encumbrance Certificate (EC)' : docType === 'deed' ? 'Sale Deed/Land Document' : 'Government Order'}
Document Content: ${docText}

Format the response in clear Tamil with:
1. 📌 ஆவண வகை & முக்கிய சுருக்கம் (Doc Type & Summary)
2. 🏡 சொத்து விவரங்கள் (Property details: Village, Survey No, Extent/Size)
3. 👤 தரப்பினர் விவரங்கள் (Parties involved: Seller/Buyer/Executants)
4. 🏢 பதிவு அலுவலக விவரம் (Registration Office & Doc No)
5. ⚠️ கவனிக்கும் குறிப்புகள் (Important takeaways/safety checks)`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        }
      );

      const data = await response.json();
      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (aiText) {
        return res.status(200).json({ summary: aiText });
      }
    } catch (err) {
      // Fallback below
    }
  }

  // எக்ஸ்ட்ராக்ஷன் எஞ்சின் (உரையில் உள்ள விவரங்களைப் பிரித்தெடுக்கும் லாஜிக்)
  let typeTitle = docType === 'ec' ? 'வில்லங்கச் சான்று (EC) ஆய்வு' : docType === 'deed' ? 'நிலப் பத்திர விளக்கம்' : 'அரசாணை சுருக்கம்';
  
  // வரிகளைப் பிரித்துத் தூய்மைப்படுத்துதல்
  const lines = docText.split('\n').filter(line => line.trim() !== '');
  const formattedDetails = lines.map(line => `• ${line.trim()}`).join('\n');

  const summary = `📌 ${typeTitle}

ஆவணத்தில் கண்டறியப்பட்ட முக்கிய விவரங்கள்:
${formattedDetails}

---
💡 சரிபார்ப்பு வழிகாட்டுதல்:
1. ஆவணத்தில் உள்ள சர்வே எண் மற்றும் ஆவண எண் சரிதானா எனச் சரிபார்க்கவும்.
2. பட்டா மற்றும் வில்லங்கச் சான்றிதழில் பெயர்கள் சரியாகப் பொருந்துகிறதா எனச் சரிபார்க்கவும்.`;

  return res.status(200).json({ summary });
}
