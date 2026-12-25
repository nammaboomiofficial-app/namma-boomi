// src/pages/api/test-gemini.js
export default async function handler(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ status: '❌ பிழை', message: 'GEMINI_API_KEY .env.local கோப்பில் இல்லை!' });
  }

  try {
    // கூகுள் கணக்கில் உங்களுக்கு அனுமதிக்கப்பட்டுள்ள அதிகாரப்பூர்வ மாடல்களை பட்டியலிடுதல்
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );

    const data = await response.json();

    if (response.ok && data.models) {
      // generateContent செய்யக்கூடிய மாடல்களை மட்டும் பிரித்தெடுத்தல்
      const validModels = data.models
        .filter(m => m.supportedGenerationMethods?.includes('generateContent'))
        .map(m => m.name.replace('models/', ''));

      return res.status(200).json({
        status: '✅ உங்கள் API Key-ல் செயல்படும் மாடல்கள்:',
        availableModels: validModels
      });
    } else {
      return res.status(response.status).json({
        status: '❌ API Key சரிபார்ப்பு பிழை',
        errorDetails: data
      });
    }
  } catch (err) {
    return res.status(500).json({ status: '❌ நெட்வொர்க் பிழை', error: err.message });
  }
}
