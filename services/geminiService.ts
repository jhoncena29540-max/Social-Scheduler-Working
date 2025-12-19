import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
// NOTE: We rely on process.env.API_KEY being present in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateContent = async (topic: string, type: 'script' | 'landing_page' | 'presentation'): Promise<string> => {
  try {
    const promptMap = {
      script: `Write a professional speech script about "${topic}". The tone should be engaging, persuasive, and suitable for a public speaking event. Structure it with an introduction, body, and conclusion.`,
      landing_page: `Generate high-converting landing page copy for a product or service related to "${topic}". Include a Headline, Subheadline, Feature List, and a Call to Action.`,
      presentation: `Create a structured list of talking points for a presentation about "${topic}". Organize it by slides/sections with key bullets for each.`
    };

    const prompt = promptMap[type];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate content. Please check your API key and try again.");
  }
};

export const generateCoachingAdvice = async (inputConfig: { text?: string; goal: string }): Promise<string> => {
  try {
    let prompt = "";
    
    if (inputConfig.text) {
      prompt = `Analyze the following speech text for tone, clarity, and confidence: "${inputConfig.text}".\n\nGoal: ${inputConfig.goal}.\n\nProvide specific, actionable advice to improve it.`;
    } else {
      prompt = `I want to practice speaking about this goal: "${inputConfig.goal}". Provide me with 3 challenging practice prompts or scenarios to help me improve my impromptu speaking skills on this topic.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a world-class public speaking coach. Your feedback is constructive, encouraging, and highly specific."
      }
    });

    return response.text || "No advice generated.";
  } catch (error) {
    console.error("Gemini Coaching Error:", error);
    throw new Error("Failed to get coaching advice.");
  }
};