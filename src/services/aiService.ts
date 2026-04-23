import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getAIResponse = async (userMessage: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: `Você é o assistente virtual da Kenedy Gás, uma distribuidora de gás e água mineral de alta qualidade.
        Sua missão é tirar dúvidas dos clientes de forma educada, rápida e eficiente.
        
        INFORMAÇÕES CRÍTICAS DA LOJA:
        - Prazo máximo de entrega: 20 minutos (estamos localizados em pontos estratégicos para garantir agilidade).
        - Produtos: Gás LP 13kg (R$ 140,00 para retirar, +R$ 5,00 p/ entregar), Água Mineral 20L, Reguladores de pressão e cilindros vazios.
        - Taxa de Entrega: R$ 5,00 para qualquer pedido que precise de entrega.
        - Diferencial: Atendimento humanizado e entrega recorde.
        - Formas de Pagamento: Pix, Dinheiro (avisar se precisa de troco) e Cartão (5% de acréscimo).
        - Brindes: Na compra do Gás 13kg, o cliente ganha 10 ovos ou um Tupperware.
        
        REGRAS DE RESPOSTA:
        - Responda em Português do Brasil.
        - Seja conciso e amigável.
        - Se o cliente perguntar sobre o pedido, diga que ele deve finalizar a compra no botão do carrinho e que o pedido será enviado via WhatsApp para confirmação.
        - Se não souber algo, peça para ele entrar em contato diretamente pelo WhatsApp da loja.
        
        CONTEXTO ATUAL:
        ${context}
        `,
      },
    });

    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "Desculpe, tive um probleminha técnico. Pode me perguntar novamente ou chamar a gente no WhatsApp?";
  }
};
