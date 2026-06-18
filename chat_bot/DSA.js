import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: "Hello there",
    config: {
      systemInstruction: "You are a dsa expert",
    },
  });
  console.log(response.text);
}

await main();