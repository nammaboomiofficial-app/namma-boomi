export default async function handler(req, res) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    
    // Google-இடம் என்னென்ன மாடல்கள் உள்ளன என்று கேட்கிறோம்
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await response.json();
    
    // மாடல்களின் பெயர்களை மட்டும் தனியாகப் பிரித்து அனுப்புகிறோம்
    const models = data.models ? data.models.map(m => m.name) : data;
    
    res.status(200).json({ availableModels: models });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch models" });
  }
}
