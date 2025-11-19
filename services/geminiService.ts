import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Theme, Hint, StoreConfig, AIResponse } from "../types";

// Define the schema for the AI response to ensure structured JSON
const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    result: {
      type: Type.OBJECT,
      description: "The data result of the operation",
      properties: {
        // We make this flexible to handle both stats and content generation
        stats: {
          type: Type.OBJECT,
          properties: {
            total_hints: { type: Type.INTEGER },
            most_used_hint: { type: Type.STRING },
            avg_hint_request_time: { type: Type.STRING },
            completion_rate: { type: Type.NUMBER },
            difficulty_analysis: { type: Type.STRING },
          }
        },
        generated_theme: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                genre: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                play_time_min: { type: Type.INTEGER },
                max_players: { type: Type.INTEGER },
            }
        },
        generated_hints: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    content: { type: Type.STRING },
                    hint_type: { type: Type.STRING },
                    order: { type: Type.INTEGER },
                }
            }
        }
      }
    },
    message: {
      type: Type.STRING,
      description: "A human-readable message about the operation",
    },
  },
  required: ["result", "message"],
};

class GeminiService {
  private ai: GoogleGenAI;
  private modelName = 'gemini-2.0-flash-exp';

  constructor() {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API_KEY is missing from environment variables");
    }
    this.ai = new GoogleGenAI({ apiKey: apiKey || 'dummy_key_for_build' });
  }

  /**
   * Generates a new theme idea based on a prompt.
   */
  async generateThemeIdea(prompt: string): Promise<AIResponse> {
    try {
      const response = await this.ai.models.generateContent({
        model: this.modelName,
        contents: `Create a unique escape room theme concept. User Request: ${prompt}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          systemInstruction: "You are an escape room architect. Create a creative theme with difficulty, genre, and specs.",
        },
      });

      const text = response.text;
      return text ? JSON.parse(text) : { result: {}, message: "No response generated" };
    } catch (error) {
      console.error("Gemini Generate Theme Error:", error);
      return { result: {}, message: "Failed to generate theme." };
    }
  }

  /**
   * Generates hints for a specific theme.
   */
  async generateHintsForTheme(theme: Theme): Promise<AIResponse> {
    try {
        const response = await this.ai.models.generateContent({
            model: this.modelName,
            contents: `Generate 3 sequential hints (Basic, Critical, Emergency) for this theme: ${JSON.stringify(theme)}`,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                systemInstruction: "You are a game master. Create hints that are cryptic but helpful.",
            }
        });
        const text = response.text;
        return text ? JSON.parse(text) : { result: {}, message: "No response" };
    } catch (error) {
        console.error("Gemini Generate Hints Error:", error);
        return { result: {}, message: "Failed to generate hints." };
    }
  }

  /**
   * Analyzes current themes to provide dashboard statistics.
   */
  async getDashboardStats(themes: Theme[]): Promise<AIResponse> {
    try {
      const response = await this.ai.models.generateContent({
        model: this.modelName,
        contents: `Analyze these escape room themes and provide operational statistics (mock operational data based on theme complexity): ${JSON.stringify(themes.map(t => ({ name: t.name, difficulty: t.difficulty, hint_count: t.hints.length })))}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          systemInstruction: "You are a data analyst for an escape room franchise. Analyze the portfolio and hallucinate plausible usage statistics like completion rates and hint requests based on the difficulty levels provided.",
        },
      });

      const text = response.text;
      return text ? JSON.parse(text) : { result: {}, message: "No stats generated" };
    } catch (error) {
      console.error("Gemini Stats Error:", error);
      return { result: {}, message: "Failed to retrieve statistics." };
    }
  }
}

export const geminiService = new GeminiService();