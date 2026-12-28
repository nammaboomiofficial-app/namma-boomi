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

  // Frontend-ல் இருந்து வரும் subCategory தகவலையும் இங்கு பெறுகிறோம்
  const { category, subCategory = '', voiceText, language = 'ta-IN', senderInfo = '', receiverInfo = '' } = req.body || {};

  if (!voiceText || !voiceText.trim()) {
    return res.status(400).json({ error: 'Petition details or voice input is required' });
  }

  const apiKey = (process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || '').trim();

  if (!apiKey) {
    return res.status(200).json({
      fallback: true,
      error: 'GEMINI_API_KEY காணவில்லை',
      generatedDocument: voiceText,
    });
  }

  const systemPrompt = `நீ ஒரு மூத்த வழக்குரைஞர் மற்றும் தமிழ்நாடு அரசு சட்டப்பூர்வ மனுக்கள் தயாரிப்பு AI நிபுணர். 
பயனர் தரும் விவரங்களை வைத்து, 100% அதிகாரப்பூர்வமான சட்டப்பூர்வ அரசாங்க மனுக்கள், வாடகை ஒப்பந்தங்கள், வாரிசு NOC மற்றும் ஆட்சேபனையின்மைச் சான்றிதழ்களை A4 அச்சு வடிவத்தில் தூய தமிழ்/ஆங்கிலத்தில் தயார் செய்து கொடுக்க வேண்டும்.

6 மாட்யூல் வகைகள்:
1. commercial_rent: வணிகக் கடை / வீட்டு வாடகை மற்றும் குத்தகை ஒப்பந்தப் பத்திரம்
2. post_death_transfer: இறந்த உரிமையாளர் சொத்து/பட்டா/மின்சார இணைப்பு பெயர் மாற்றம்
3. heirship_noc: வாரிசு உரிமை, வாரிசுகளின் ஆட்சேபனையின்மைச் சான்றிதழ் (NOC) & உரிமைத் துறப்பு
4. govt_civic: வருவாய் துறை, பட்டா, குடிநீர், கழிவுநீர், உள்ளாட்சி மனுக்கள்
5. police_legal: காவல்துறைப் புகார், காணாமல் போன ஆவணங்கள் NOC, சட்ட அறிவிப்பு (Legal Notice)
6. banking_education: வங்கி கடன், CIBIL, கல்வி உதவித்தொகை, TC, அனைத்து வகை NOC

விதிகள்:
- மனுவின் தலைப்பு, அனுப்புநர், பெறுநர், பொருள், பார்வை (பொருந்தினால்), மனுவின் சட்ட ரீதியான விவரங்கள், நிபந்தனைகள், உறுதிமொழி மற்றும் கையொப்பக் கோடுகளை உள்ளடக்கி A4 அச்சுக்குத் தயாராக உருவாக்கவும்.
- பயனர் தேர்ந்தெடுத்துள்ள 'உட்பிரிவு' (Sub-category) எதுவோ, அதற்கேற்ப சட்ட வாசகங்கள் மற்றும் நிபந்தனைகளைத் துல்லியமாக மாற்றவும் (எ.கா: வீடு என்றால் குடியிருப்பு விதிகள், கடை என்றால் வணிக விதிகள்).

வழங்க வேண்டிய JSON வடிவம்:
{
  "documentTitle": "மனு / ஒப்பந்தத்தின் அதிகாரப்பூர்வ தலைப்பு",
  "category": "${category || 'govt_civic'}",
  "senderInfo": "அனுப்புநர் / முதல் தரப்பு விவரங்கள்",
  "recipientInfo": "பெறுநர் / இரண்டாம் தரப்பு விவரங்கள்",
  "subjectLine": "பொருள் மற்றும் பார்வை வரிகள்",
  "bodyParagraphs": [
    "மனுவின் முதல் பத்தி...",
    "மனுவின் இரண்டாவது பத்தி மற்றும் சட்ட விதிகள்...",
    "முடிவு பத்தி மற்றும் கோரிக்கை..."
  ],
  "termsOrConditions": [
    "நிபந்தனை 1 (பொருந்தினால்)",
    "நிபந்தனை 2 (பொருந்தினால்)"
  ],
  "declarationText": "மேற்கண்ட விபரங்கள் அனைத்தும் உண்மை என உறுதி கூறுகிறேன்.",
  "signatories": ["மனுதாரர் கையொப்பம்", "சாட்சி 1", "சாட்சி 2"]
}`;

  // AI-க்கான கட்டளையில் உட்பிரிவு (Sub-category) சேர்க்கப்பட்டுள்ளது
  const userPrompt = `பிரிவு: ${category || 'அனைத்து வகை மனு'}
உட்பிரிவு (Sub-category): ${subCategory}
மொழி: ${language === 'en-US' ? 'English' : 'Tamil'}

முதல் தரப்பு / அனுப்புநர் விவரங்கள்:
"${senderInfo}"

இரண்டாம் தரப்பு / பெறுநர் விவரங்கள்:
"${receiverInfo}"

மனுவின் முக்கிய கோரிக்கை / விவரங்கள்: 
"${voiceText.trim()}"

முக்கிய குறிப்பு: நான் மேலே கொடுத்துள்ள 'முதல் தரப்பு' விவரங்களை JSON-ன் "senderInfo" பகுதியிலும், 'இரண்டாம் தரப்பு' விவரங்களை "recipientInfo" பகுதியிலும் எந்த மாற்றமும் இன்றி உள்ளிடவும்.`;

  const modelsToTry = ['gemini-3.5-flash', 'gemini-3.5-flash-lite'];
  let lastError = '';

  for (const modelName of modelsToTry) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: systemPrompt },
                  { text: userPrompt }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: 'application/json'
            }
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        lastError = data?.error?.message || `HTTP ${response.status}`;
        continue;
      }

      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const parsed = JSON.parse(rawText.replace(/```json|```/g, '').trim());

      return res.status(200).json({
        success: true,
        data: parsed
      });
    } catch (err) {
      lastError = err.message;
    }
  }

  return res.status(200).json({
    success: false,
    error: lastError || 'Gemini AI மனுவை உருவாக்க முடியவில்லை'
  });
}
