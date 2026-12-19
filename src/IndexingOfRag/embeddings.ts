// import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";


const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) throw new Error("GEMINI_API_KEY is not set");

const genai = new GoogleGenAI({ apiKey });

export async function embeddings(chunks: string[]) {
  const embeddings = await genai.models.embedContent({
    model: "gemini-embedding-001", // Or "gemini-embedding-2" for multimodal/longer inputs
    contents: chunks,
    config: {
      // Optional: specify a task type (e.g., RETRIEVAL_DOCUMENT, RETRIEVAL_QUERY, SEMANTIC_SIMILARITY)
      taskType: "RETRIEVAL_DOCUMENT",
      // Optional: reduce vector size from the default 3072 (e.g., 768 or 1536)
      outputDimensionality: 1536, 
    }
})

  return embeddings?.embeddings?.map((item) => item.values) || [];
}