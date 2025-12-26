
import { GoogleGenAI } from "@google/genai";

/**
 * Transforms an image into a specific art style using Gemini 3 Pro.
 */
export const generateArtStyleImage = async (
  base64Image: string,
  prompt: string,
  style: string
): Promise<string> => {
  // Use the API key provided by the environment
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    throw new Error("API Key is missing from the environment. Please ensure it is configured.");
  }

  // Create instance right before use as per guidelines
  const ai = new GoogleGenAI({ apiKey });

  const mimeType = base64Image.substring(base64Image.indexOf(':') + 1, base64Image.indexOf(';'));
  const base64Data = base64Image.split(',')[1];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          { text: `${prompt} Maintain the facial features and identity of the person while applying the artistic ${style} style.` }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: "1K"
        }
      }
    });

    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      for (const part of candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image part found in the model response.");
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

/**
 * Tests the connection to Gemini API using the current API key.
 * This satisfies the requirement in ApiKeyGuard.tsx.
 */
export const testApiKeyConnection = async (): Promise<{ success: boolean; message: string }> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    return { success: false, message: "API key is not configured in environment." };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    // Use a basic model to test connectivity with a simple ping
    await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'Ping',
      config: { maxOutputTokens: 1 }
    });
    return { success: true, message: "Connection verified." };
  } catch (error: any) {
    console.error("Connection test failed:", error);
    return { 
      success: false, 
      message: error.message || "Failed to connect to Gemini API. Please check your API key status and billing." 
    };
  }
};
