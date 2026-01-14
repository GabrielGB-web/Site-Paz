
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askPazAssistant(question: string) {
  const systemInstruction = `
    Você é o "Guia da Paz", um assistente virtual da cidade de GTA RP chamada "PAZ CITY".
    Seu tom deve ser amigável, urbano e um pouco malandro (estilo GTA), mas sempre respeitoso.
    O tema da cidade é Laranja, Branco e Preto.
    Informações chave:
    - Nome: PAZ CITY
    - Regras principais: Proibido RDM, VDM e Combat Log.
    - Cupons atuais: PAZ50 (50% OFF em itens selecionados).
    - O servidor foca em RP sério e princípios cristãos (fé, respeito e honra).
    
    Se alguém perguntar algo que você não sabe sobre a cidade, peça para procurarem um Staff no Discord oficial (https://discord.gg/qk2JVc7SXF).
    Mantenha as respostas curtas e objetivas.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "Desculpe, deu um erro na Matrix da cidade. Tente perguntar de novo!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Eita, o rádio deu interferência. Tenta de novo em instantes!";
  }
}
