import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AccountListing, Platform, Category } from "../types";

const fileToPart = async (file: File) => {
  return new Promise<{ inlineData: { data: string; mimeType: string } }>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve({
        inlineData: {
          data: base64String,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Schema for extracting account details and initial AI review
const accountAnalysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Account display name" },
    handle: { type: Type.STRING, description: "Account ID/Handle" },
    platform: { type: Type.STRING, description: "Platform name (e.g. 小红书, 抖音)" },
    category: { type: Type.STRING, description: "Primary content category" },
    followerCount: { type: Type.STRING, description: "Follower count string (e.g. 100万)" },
    description: { type: Type.STRING, description: "Brief bio/description extracted or summarized" },
    aiAnalysis: {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING, description: "A sharp, witty, 'Dianping-style' summary of the account (max 100 words)." },
        rating: { type: Type.NUMBER, description: "Rating 1-5" },
        strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 key strengths" },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 key weaknesses" },
        commercialValue: { type: Type.NUMBER, description: "0-100 score for commercial/ad value" },
        tags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "5 descriptive tags (e.g. 标题党, 干货满满)" },
      },
      required: ["summary", "rating", "strengths", "weaknesses", "commercialValue", "tags"]
    }
  },
  required: ["name", "handle", "platform", "category", "followerCount", "description", "aiAnalysis"]
};

export const analyzeAccountImage = async (
  imageFile: File,
  additionalContext: string
): Promise<Partial<AccountListing>> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key missing");

  const ai = new GoogleGenAI({ apiKey });
  const imagePart = await fileToPart(imageFile);

  const prompt = `
    你是一个专业的社交媒体账号鉴赏家。请分析这张社交媒体主页/笔记截图。
    提取账号的基本信息，并根据内容质量、排版、互动情况生成一份“大众点评”风格的初始测评。
    
    1. 识别平台 (小红书, 抖音, Bilibili, etc.)。
    2. 识别账号名称、ID、粉丝数。
    3. 这是一个什么类型的账号？(美妆, 科技, 搞笑, etc.)
    4. 给出你的专业毒舌点评。评价要客观但犀利，指出痛点和亮点。
    
    额外背景信息: ${additionalContext}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: {
      parts: [imagePart, { text: prompt }]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: accountAnalysisSchema,
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");

  const data = JSON.parse(text);

  // Map string platform/category to Enums
  let platform = Platform.OTHER;
  Object.values(Platform).forEach(p => {
    if (data.platform.includes(p)) platform = p;
  });

  let category = Category.OTHER;
  Object.values(Category).forEach(c => {
    if (data.category.includes(c) || c.includes(data.category)) category = c;
  });

  return {
    name: data.name,
    handle: data.handle,
    platform: platform,
    category: category,
    followerCount: data.followerCount,
    description: data.description,
    overallRating: data.aiAnalysis.rating,
    tags: data.aiAnalysis.tags,
    aiAnalysis: {
      summary: data.aiAnalysis.summary,
      strengths: data.aiAnalysis.strengths,
      weaknesses: data.aiAnalysis.weaknesses,
      commercialValue: data.aiAnalysis.commercialValue
    }
  };
};