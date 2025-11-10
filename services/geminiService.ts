
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, TestResult, IntelligenceType } from '../types';

// Fix: Adhere to Gemini coding guidelines by initializing with process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
    type: Type.OBJECT,
    properties: {
        introduction: { type: Type.STRING, description: "Uma introdução calorosa e personalizada para o usuário, usando o nome dele. Ex: Olá, {name}! Seu teste revelou um perfil fascinante..." },
        strengthen_highest: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "Título da seção para fortalecer a inteligência mais forte. Ex: Como Fortalecer sua Inteligência {Nome da Inteligência}" },
                suggestions: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "3 sugestões curtas e práticas para o usuário fortalecer sua inteligência mais acentuada."
                }
            }
        },
        develop_chosen: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "Título da seção para desenvolver as inteligências escolhidas. Ex: Desenvolvendo seus Novos Focos" },
                intelligence_1: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        suggestions: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "3 sugestões curtas e práticas para desenvolver a primeira inteligência escolhida."
                        }
                    }
                },
                intelligence_2: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        suggestions: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "3 sugestões curtas e práticas para desenvolver a segunda inteligência escolhida."
                        }
                    }
                }
            }
        },
        profession_suggestions: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "Título da seção de sugestões de profissões. Ex: Profissões que Combinam com Você" },
                professions: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING, description: "Nome da profissão" },
                            description: { type: Type.STRING, description: "Uma breve descrição de por que essa profissão se alinha com o perfil do usuário." }
                        }
                    },
                    description: "Lista de 3 a 4 profissões adequadas, considerando o perfil completo, especialmente as 2 ou 3 inteligências mais altas."
                }
            }
        },
        conclusion: { type: Type.STRING, description: "Uma mensagem final motivadora e positiva." }
    }
};

export const getPersonalizedRecommendations = async (
  profile: UserProfile,
  results: TestResult[],
  toDevelop: IntelligenceType[]
): Promise<string> => {
  const highestIntelligence = results[0];
  const profileSummary = `
    - Nome: ${profile.name}
    - Idade: ${profile.age}
    - Hobbies: ${profile.hobbies}
    - Atividades preferidas: ${profile.activities}
  `;

  const resultsSummary = results.map(r => `- ${r.intelligence}: ${r.score}%`).join('\n');

  const prompt = `
    Você é um especialista em desenvolvimento pessoal e na teoria das Inteligências Múltiplas de Howard Gardner.
    Sua tarefa é criar um relatório personalizado, encorajador e prático para um usuário com base nos dados do teste.
    
    O usuário é:
    ${profileSummary}

    Os resultados do teste foram:
    ${resultsSummary}

    A inteligência mais acentuada do usuário é: ${highestIntelligence.intelligence}.
    O usuário escolheu desenvolver as seguintes duas inteligências: ${toDevelop.join(' e ')}.

    Gere uma resposta em JSON, seguindo estritamente o schema fornecido. O tom deve ser positivo e motivador. As sugestões devem ser práticas e acionáveis.
    Leve em conta os hobbies e atividades do usuário ao sugerir profissões, se possível, para tornar as recomendações mais pessoais.
    O idioma da resposta deve ser Português do Brasil.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate recommendations from Gemini.");
  }
};
