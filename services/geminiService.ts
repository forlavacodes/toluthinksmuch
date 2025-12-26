
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateExpansion(currentText: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I am writing in a minimalist digital workspace. Here is my current text: "${currentText}". Please provide a short, insightful expansion, a related thought, or a creative prompt that helps me keep writing. Keep the tone calm, professional, and minimalist. Max 50 words.`,
        config: {
          temperature: 0.7,
          maxOutputTokens: 200,
        }
      });
      return response.text || "I couldn't think of anything right now. Keep flowing.";
    } catch (error) {
      console.error("Gemini expansion error:", error);
      return "Flow is interrupted. Continue your thoughts naturally.";
    }
  }

  async getZenMantra(): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Provide a unique, short, and calming zen mantra for focus. Only return the mantra.",
        config: {
          temperature: 1.0,
        }
      });
      return response.text || "Focus on the present moment.";
    } catch (error) {
      return "Focus on the breath.";
    }
  }
}

export const geminiService = new GeminiService();
