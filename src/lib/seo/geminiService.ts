import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedBlog, GroundingSource, ContentTone, ContentLength } from "./types";

/**
 * Extracts video content from a YouTube URL using Gemini's native capabilities.
 */
export const extractYouTubeContent = async (
  youtubeUrl: string,
  apiKey: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-3-flash-preview";

  const systemInstruction = `
    Você é um especialista em análise de conteúdo de vídeo.
    Sua tarefa é extrair o conteúdo detalhado de um vídeo do YouTube a partir da URL fornecida.
    
    Use a ferramenta Google Search para encontrar informações sobre o vídeo, como:
    1. Transcrição ou resumo detalhado do conteúdo.
    2. Pontos principais abordados.
    3. O "gancho" inicial e a conclusão.
    4. Estilo de linguagem do apresentador.
    
    Forneça uma extração densa e detalhada que possa ser usada para criar um post de blog fiel ao vídeo original.
  `;

  const prompt = `Extraia o conteúdo completo e detalhado deste vídeo do YouTube: ${youtubeUrl}`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
      },
    });

    return response.text || "Não foi possível extrair o conteúdo do vídeo.";
  } catch (error) {
    console.error("YouTube extraction failed:", error);
    throw new Error("Falha ao extrair conteúdo do YouTube. Verifique a URL ou a chave da API.");
  }
};

export const generateBlogPost = async (
  sourceUrl: string,
  manualContent: string,
  tone: ContentTone,
  length: ContentLength,
  targetKeyword: string,
  apiKey: string
): Promise<GeneratedBlog> => {
  let finalContent = manualContent;

  // If a YouTube URL is provided and no manual content, try to extract it
  if (sourceUrl && sourceUrl.includes('youtube.com') || sourceUrl.includes('youtu.be')) {
    try {
      const extracted = await extractYouTubeContent(sourceUrl, apiKey);
      finalContent = `${manualContent ? manualContent + "\n\n" : ""}CONTEÚDO EXTRAÍDO DO VÍDEO:\n${extracted}`;
    } catch (e) {
      console.warn("YouTube extraction failed, proceeding with sourceUrl as reference only", e);
    }
  }

  const ai = new GoogleGenAI({ apiKey });

  const toneInstruction = {
    conversion: "Foco total em vendas e conversão. Use gatilhos mentais (escassez, urgência, prova social). Linguagem direta e persuasiva.",
    informative: "Foco em autoridade e educação. Explique conceitos de forma clara, use dados e seja objetivo. Tom de especialista.",
    entertaining: "Foco em engajamento e storytelling. Use humor, analogias criativas e uma linguagem mais leve e vibrante."
  }[tone];

  const lengthInstruction = {
    short: "Post curto e direto (300-400 palavras). Focado em leitura rápida no celular.",
    medium: "Post padrão de blog (600-800 palavras). Equilíbrio entre profundidade e escaneabilidade.",
    long: "Post completo tipo 'Guia Definitivo' (1200+ palavras). Explore todos os detalhes e nuances."
  }[length];

  const systemInstruction = `
    Você é um Estrategista de SEO e Copywriter de elite, especializado em SEO Semântico e Otimização de Conversão.

    SUA MISSÃO EM TRÊS ETAPAS:
    1. PESQUISA DE PALAVRAS-CHAVE EM TEMPO REAL: Use o Google Search para identificar termos relacionados, perguntas frequentes (LSI) e tendências de busca sobre o assunto da fonte e sobre a palavra-chave alvo "${targetKeyword}".
    2. ANÁLISE ESTILÍSTICA: Analise o tom e o vocabulário da fonte (vídeo ou artigo). O post resultante deve soar natural e fiel à voz original (linguagem simples, gírias se houver, ou tom técnico se houver).
    3. REDAÇÃO OTIMIZADA PARA RANKING: Escreva um post PRONTO PARA PUBLICAR.

    REGRAS DE SEO:
    - A palavra-chave "${targetKeyword}" deve aparecer no Título, no primeiro parágrafo, em pelo menos um H2 e de forma fluida no texto.
    - Use as palavras-chave secundárias encontradas na pesquisa do Google para criar relevância tópica.
    - O texto deve ser natural (humano), evitando "keyword stuffing".

    DIRETRIZES:
    - TOM: ${toneInstruction}
    - TAMANHO: ${lengthInstruction}
    - IDIOMA: Português do Brasil (PT-BR).
    - FORMATAÇÃO: Markdown impecável (H2, H3, listas, negritos).
    - FOCO: Gerar um conteúdo que o Google adore e que o leitor consuma até o fim.
  `;

  const userPrompt = `
    DADOS DA FONTE:
    - URL: ${sourceUrl || 'Não fornecida'}
    - TEXTO/TRANSCRIPT: ${finalContent || 'Não fornecido'}
    - PALAVRA-CHAVE ALVO (FOCO): ${targetKeyword || 'Extrair a principal do conteúdo'}

    AÇÃO:
    Realize a pesquisa no Google para fundamentar o post com dados atuais e termos de busca relevantes.
    Crie o post seguindo o estilo da fonte mas com a estrutura de um blog de alta performance.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        tools: [{ googleSearch: {} }],
        thinkingConfig: { thinkingBudget: 4000 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Título H1 otimizado com a palavra-chave alvo" },
            metaDescription: { type: Type.STRING, description: "Meta descrição atraente (máx 160 caracteres)" },
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Lista de palavras-chave (alvo + pesquisadas no Google)"
            },
            content: { type: Type.STRING, description: "Conteúdo completo em Markdown pronto para o CMS" },
            cta: { type: Type.STRING, description: "Chamada para ação estratégica" }
          },
          required: ["title", "metaDescription", "keywords", "content", "cta"]
        }
      },
    });

    const resultData = JSON.parse(response.text || '{}');

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title,
        uri: chunk.web.uri,
      }));

    return {
      title: resultData.title,
      metaDescription: resultData.metaDescription,
      keywords: resultData.keywords,
      content: resultData.content,
      cta: resultData.cta,
      sources: sources,
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Erro ao gerar post. Verifique sua conexão ou se a fonte é válida.");
  }
};
