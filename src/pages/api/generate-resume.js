import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  try {
    // Frontend-ல் இருந்து வரும் 'resumeData' பெட்டியை அப்படியே பெறுகிறோம்
    const { resumeData } = req.body;
    
    const prompt = `
      You are an expert Harvard-level ATS Resume writer. 
      Read the following user inputs (which might be in Tamil, Tanglish, or broken English):
      ${JSON.stringify(resumeData)}
      
      Convert the summary, achievements, experience, and project descriptions into highly professional, grammatically perfect ATS-standard English.
      Output STRICTLY in the following JSON format without any markdown tags:
      {
        "summary": "Professional executive summary here...",
        "achievements": "Bullet points...",
        "experience": [
          {
            "title": "Professional Title",
            "company": "Company Name",
            "period": "Duration",
            "location": "Location",
            "responsibilities": "Strong ATS bullet points..."
          }
        ],
        "education": [],
        "projects": [],
        "skills": "Skill1, Skill2...",
        "certifications": "...",
        "languages": "..."
      }
    `;

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // நாம் பார்த்த பட்டியலில் உள்ள லேட்டஸ்ட் மாடலைப் பயன்படுத்துகிறோம்
    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });
    
    const result = await model.generateContent(prompt);
    const responseText = result.response.text().replace(/```json|```/gi, '').trim();
    
    const parsedData = JSON.parse(responseText);
    
    // UI-க்குத் தேவையான 'data' என்ற பெயரில் திருப்பி அனுப்புகிறோம்
    res.status(200).json({ data: parsedData });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to generate ATS content" });
  }
}
