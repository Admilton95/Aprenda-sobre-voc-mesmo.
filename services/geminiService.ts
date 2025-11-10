
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, TestResult, IntelligenceType } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        introduction: { type: Type.STRING, description: "Introdução calorosa e personalizada." },
        strengthen_highest: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "Título para a seção de fortalecimento." },
                suggestions: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Sugestões para fortalecer a inteligência mais alta."
                }
            },
            required: ['title', 'suggestions']
        },
        develop_chosen: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "Título para a seção de desenvolvimento." },
                intelligence_1: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING, description: "Nome da primeira inteligência a desenvolver." },
                        suggestions: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "Sugestões para a primeira inteligência."
                        }
                    },
                    required: ['name', 'suggestions']
                },
                intelligence_2: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING, description: "Nome da segunda inteligência a desenvolver." },
                        suggestions: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                             description: "Sugestões para a segunda inteligência."
                        }
                    },
                    required: ['name', 'suggestions']
                }
            },
            required: ['title', 'intelligence_1', 'intelligence_2']
        },
        profession_suggestions: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "Título para as sugestões de profissão." },
                professions: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING, description: "Nome da profissão." },
                            description: { type: Type.STRING, description: "Descrição da profissão." }
                        },
                        required: ['name', 'description']
                    },
                    description: "Lista de profissões sugeridas."
                }
            },
            required: ['title', 'professions']
        },
        conclusion: { type: Type.STRING, description: "Conclusão motivacional." }
    },
    required: ['introduction', 'strengthen_highest', 'develop_chosen', 'profession_suggestions', 'conclusion']
};

export const getPersonalizedRecommendations = async (
  profile: UserProfile,
  results: TestResult[],
  toDevelop: IntelligenceType[]
): Promise<string> => {
  const highestIntelligence = results[0];
  const prompt = `
    Analisar o perfil de um usuário e gerar um plano de desenvolvimento pessoal em português do Brasil.
    O usuário é ${profile.name}, com ${profile.age} anos.
    Resultados do teste de múltiplas inteligências (de 0 a 100):
    ${results.map(r => `${r.intelligence}: ${r.score}`).join('\n')}

    A inteligência mais alta é: ${highestIntelligence.intelligence}.
    O usuário escolheu desenvolver as seguintes duas inteligências: ${toDevelop.join(' e ')}.

    Gere um relatório JSON estruturado com as seguintes seções:
    1.  **introduction**: Uma introdução calorosa e personalizada, usando o nome do usuário ({name}).
    2.  **strengthen_highest**: Um título e 3 sugestões de atividades para fortalecer a inteligência mais alta (${highestIntelligence.intelligence}).
    3.  **develop_chosen**: Um título e, para cada uma das duas inteligências escolhidas para desenvolver (${toDevelop.join(' e ')}), forneça o nome da inteligência e 3 sugestões de atividades para desenvolvê-la. Nomeie as chaves como 'intelligence_1' e 'intelligence_2'.
    4.  **profession_suggestions**: Um título e 3 sugestões de profissões que se alinham com o perfil de inteligência do usuário (principalmente a mais alta), cada uma com nome e uma breve descrição.
    5.  **conclusion**: Uma conclusão motivacional e encorajadora.

    O tom deve ser positivo, encorajador e adaptado à faixa etária de ${profile.age} anos. Seja conciso e direto nas sugestões.
    Não adicione markdown ou qualquer outra formatação no JSON. O output deve ser apenas o JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating recommendations:", error);
    throw new Error("Falha ao se comunicar com a IA. Por favor, tente novamente mais tarde.");
  }
};
