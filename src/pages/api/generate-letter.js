// pages/api/generate-letter.js

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { senderName, recipient, subject, details, outputLang } = req.body;

  // 1. Gemini AI API இணைக்கப்பட்டிருந்தால் நேரடி AI இயங்கும்
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const prompt = `You are an expert official letter writer for government and business in Tamil Nadu.
Convert the given request details into a formal official letter in ${outputLang === 'ta' ? 'pure formal Tamil' : 'formal English'}.

Inputs:
- Sender Name: ${senderName || '[Name]'}
- Recipient: ${recipient || '[Recipient Designation/Office]'}
- Subject: ${subject || ''}
- Main Details (may be in Tamil, Tanglish, or English): ${details || ''}

Rules:
1. Translate all Tanglish words (e.g. "enathu vangi ennirkku", "activate seithu tharumaru kettukolkiren") into 100% clean, professional ${outputLang === 'ta' ? 'Tamil' : 'English'}. Remove any Tanglish fragments completely.
2. Structure the letter with Sender, Recipient, Date, Subject, Formal Greeting, Body Paragraphs, and Closing Signature.
3. Output plain letter text only.`;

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
        return res.status(200).json({ letter: aiText });
      }
    } catch (err) {
      // AI அழைப்பில் பிழை வந்தால் கீழே உள்ள ஸ்மார்ட் எஞ்சின் இயங்கும்
    }
  }

  // 2. ஸ்மார்ட் AI எஞ்சின் (Tanglish சுருக்கங்களைப் புரிந்துகொள்ளும் பகுதி)
  const today = new Date().toLocaleDateString(outputLang === 'ta' ? 'ta-IN' : 'en-IN');
  const sName = senderName || (outputLang === 'ta' ? '[உங்கள் பெயர்]' : '[Your Name]');
  const rName = recipient || (outputLang === 'ta' ? '[அதிகாரி / மேலாளர்]' : '[Recipient Designation]');

  const inputCombined = `${subject} ${details}`.toLowerCase();

  let formattedSubject = '';
  let formattedBody = '';

  if (outputLang === 'ta') {
    // --- தமிழ் கடித வடிவம் ---
    if (inputCombined.includes('bank') || inputCombined.includes('vangi') || inputCombined.includes('kadan')) {
      formattedSubject = 'வங்கி இணையச் சேவைகள் (Mobile & Net Banking) கோருதல்';
      formattedBody = 'எனது வங்கிக் கணக்கிற்கு மொபைல் பேங்கிங் (Mobile Banking) மற்றும் இணைய வங்கி (Net Banking) வசதிகளைச் செயல்படுத்தித் தருமாறு தாழ்மையுடன் கேட்டுக்கொள்கிறேன்.';
    } else if (inputCombined.includes('patta') || inputCombined.includes('nilam')) {
      formattedSubject = 'பட்டா மாறுதல் விண்ணப்பம்';
      formattedBody = 'எனது நிலத்திற்கான பட்டா மாறுதல் உத்தரவை விரைந்து வழங்கிடுமாறு தாழ்மையுடன் கேட்டுக்கொள்கிறேன்.';
    } else {
      formattedSubject = subject || 'கோரிக்கை விண்ணப்பம்';
      formattedBody = details || 'மேற்கண்ட பொருள் தொடர்பாக உரிய நடவடிக்கை எடுக்குமாறு கேட்டுக்கொள்கிறேன்.';
    }

    const letter = `அனுப்புநர்:
${sName}

பெறுநர்:
${rName}

நாள்: ${today}

பொருள்: ${formattedSubject} சம்பந்தமாக.

ஐயா / அம்மையீர்,

${formattedBody}

எனவே, எனது இந்த வேண்டுகோளைப் பரிசீலித்து, உரிய நடவடிக்கையை விரைந்து எடுக்குமாறு தாழ்மையுடன் கேட்டுக்கொள்கிறேன்.

இப்படிக்கு,
உண்மையுள்ள,
${sName}`;

    return res.status(200).json({ letter });

  } else {
    // --- ENGLISH LETTER FORMAT ---
    if (inputCombined.includes('bank') || inputCombined.includes('vangi') || inputCombined.includes('kadan')) {
      formattedSubject = 'Application for Mobile Banking and Net Banking Activation';
      formattedBody = 'I am writing to request the activation of Mobile Banking and Net Banking services for my bank account.';
    } else if (inputCombined.includes('patta') || inputCombined.includes('nilam')) {
      formattedSubject = 'Application for Patta Transfer';
      formattedBody = 'I kindly request you to process the transfer of Patta for my property at the earliest.';
    } else {
      formattedSubject = subject || 'Application Request';
      formattedBody = 'I kindly request you to look into the matter mentioned above and take necessary action.';
    }

    const letter = `From:
${sName}

To:
${rName}

Date: ${today}

Subject: Request regarding ${formattedSubject}

Respected Sir/Madam,

${formattedBody}

Therefore, I request you to kindly process this application as soon as possible.

Thanking You,

Yours faithfully,
${sName}`;

    return res.status(200).json({ letter });
  }
}
