
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ToneType, Platform } from "../types";

const API_KEY = process.env.API_KEY || '';

export const generateBrandedContent = async (
  rawThoughts: string,
  tone: ToneType,
  platform: Platform,
  clonedContext: string
) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemInstruction = `
    Act as a Premium Social Media Ghostwriter and Viral Growth Expert. 
    Your goal is to transform raw, unstructured thoughts from the user into high-conversion ${platform} posts.
    
    CLONED TONE CONTEXT: ${clonedContext}
    TARGET TONE: ${tone}

    Instructions:
    - Tone: Avoid corporate jargon. Use short, punchy sentences. 
    - Hook: Start with a 'Hook' that stops the scroll.
    - Structure: Use the 'Problem-Agitation-Solution' (PAS) or 'Bridge' framework.
    - Constraints: NEVER use 'AI-typical' words like 'delve', 'unlock', 'comprehensive', 'tapestry', 'testament'. 
    - Format: Keep the language human, relatable, and easy to read with line breaks.
    - Visuals: At the end of your response, provide a distinct section labeled "IMAGE_PROMPT:" with a detailed descriptive prompt for a realistic or stylized brand-consistent visual that matches the mood.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Transform these thoughts: ${rawThoughts}`,
    config: {
      systemInstruction,
      temperature: 0.8,
    },
  });

  const text = response.text || '';
  
  // Extract image prompt
  const parts = text.split('IMAGE_PROMPT:');
  const postContent = parts[0].trim();
  const imagePrompt = parts[1] ? parts[1].trim() : 'A professional modern creative workspace with aesthetic lighting';

  return { postContent, imagePrompt };
};

export const generateVisual = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `High-quality professional social media branding visual for: ${prompt}. Cinematic lighting, minimalist style, 4k, clean composition.` }
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
