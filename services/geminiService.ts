
import { GoogleGenAI, Type } from "@google/genai";
import { ChannelStats, ChannelSource, Platform } from "../types";

// Always use a named parameter and direct process.env.API_KEY access
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const detectPlatform = (url: string): Platform => {
  const lower = url.toLowerCase();
  if (lower.includes('instagram.com')) return 'instagram';
  if (lower.includes('facebook.com')) return 'facebook';
  return 'youtube';
};

export const analyzeSocialChannel = async (url: string): Promise<ChannelStats> => {
  const ai = getAI();
  const platform = detectPlatform(url);

  // Use googleSearch tool for real-time information retrieval
  const searchResponse = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Find current public statistics for the ${platform} profile at: "${url}". 
    Focus on:
    1. Account/Channel Name.
    2. Follower count (Instagram/Facebook) or Subscriber count (YouTube).
    3. Total number of posts or videos.
    4. Niche/Category.
    5. Recent post metrics (views/likes/comments).
    6. Brief description of their content.`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  // Access the text property directly (it's not a method)
  const rawFacts = searchResponse.text;
  if (!rawFacts || rawFacts.length < 10) {
    throw new Error(`No public data found for this ${platform} URL. Ensure the profile is public.`);
  }

  // Extract URLs from groundingChunks as required by Google Search grounding guidelines
  const groundingChunks = searchResponse.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const sources: ChannelSource[] = groundingChunks
    .filter(chunk => chunk.web && chunk.web.uri)
    .map(chunk => ({
      title: chunk.web?.title || `${platform} Source`,
      uri: chunk.web?.uri || ''
    }));

  const synthesisResponse = await ai.models.generateContent({
    model: 'gemini-3-pro-preview', 
    contents: `Based on these facts: "${rawFacts}", create a valid JSON object for this ${platform} profile. 
    Use "N/A" for missing values. Calculate an "seoScore" (0-100) and "avgEngagementRate" based on followers vs recent activity.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          channelName: { type: Type.STRING },
          subscriberCount: { type: Type.STRING },
          videoCount: { type: Type.STRING },
          avgEngagementRate: { type: Type.STRING },
          description: { type: Type.STRING },
          seoScore: { type: Type.NUMBER },
          category: { type: Type.STRING },
          topPerformingVideos: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                views: { type: Type.STRING }
              }
            }
          },
          tags: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["channelName", "subscriberCount", "seoScore"]
      }
    }
  });

  try {
    // Access the text property directly and parse it
    const jsonStr = synthesisResponse.text?.trim();
    const data = JSON.parse(jsonStr || '{}');
    return { ...data, sources, platform };
  } catch (e) {
    throw new Error("Formatting failed. Please try again.");
  }
};

export const generateQuoteDetails = async (request: any) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Provide a detailed social media management quote for: ${JSON.stringify(request)}. 
    Platforms: ${request.platforms?.join(', ')}.
    Brand: 'Eagles From India'. Pricing in INR (₹).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          estimatedMonthlyPrice: { type: Type.STRING },
          breakdown: { type: Type.ARRAY, items: { type: Type.STRING } },
          serviceStrategy: { type: Type.STRING },
          nextSteps: { type: Type.STRING }
        }
      }
    }
  });
  // Access the text property directly
  return JSON.parse(response.text || '{}');
};
