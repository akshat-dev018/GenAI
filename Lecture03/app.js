import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'
import readlineSync from "readline-sync";

const ai = new GoogleGenAI({});

async function main() {
  const chat = ai.chats.create({
    model: "gemini-3.1-flash-ligte",
    config:{
        systemInstruction:`Current user name is Akshat Tiwari.
        -Today date is ${new Date()}
        -You will only answer question related to coding only
        -You will answer in 10 words only
        - communicate in Cavemen language
        `
    },
    history: [],
  });


   while(true){
     
    const question = readlineSync.question("Ask me Question: ");
    
    if(question=='exit'){
        break;
    }

    const response = await chat.sendMessage({
        message: question
    })

    console.log("Response: ", response.text);

   }

}


await main();




// const ai = new GoogleGenAI({});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-3.1-flash-lite",
//     config:{
//         systemInstruction:`Current user name is Akshat Tiwari.
//         -Today date is ${new Date()}
//         -You will only answer question related to coding only
//         `
        
//     },
//     contents: "what is current time in india"
//   });
//   console.log(response.text);
// }

// await main();
// qe_hrBMxj6yY7IWGhFjjRk0C9gGTVBfIb65