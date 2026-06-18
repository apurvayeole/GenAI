// import { GoogleGenAI } from "@google/genai";
// import readlineSync from "readline-sync";

// const ai = new GoogleGenAI({apiKey : process.env.GEMINI_API_KEY});

// const contents = [];

// async function GeneResponse(userPrompt) {

//   contents.push({
//     role : 'user',
//     parts:[{text:userPrompt}]
//   });
//   const chat = ai.chats.create({
//     model: "gemini-3.5-flash",
//     history: contents,
//   });

//   const response = await chat.sendMessage({
//   message: userPrompt
// });
// console.log("Chat response 1:", response.text);

//  contents.push({
//     role : 'model',
//     parts:[{text:response.text}]
//   }); 
// }

 
// async function main() {
//   while (true) {
//     const userPrompt = readlineSync.question("Ask me anything: ");
//     await GeneResponse(userPrompt);
//   }
// }
// await main();

import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const contents = [];

async function GeneResponse(userPrompt) {

  contents.push({
    role: "user",
    parts: [{ text: userPrompt }]
  });

  const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    history: contents
  });

  const response = await chat.sendMessage({
    message: userPrompt
  });

  contents.push({
    role: "model",
    parts: [{ text: response.text }]
  });

  console.log("\nGemini:", response.text, "\n");
}

async function main() {
  while (true) {
    const userPrompt = readlineSync.question("You: ");

    if (userPrompt.toLowerCase() === "exit") {
      break;
    }

    await GeneResponse(userPrompt);
  }
}

main();