import { Request, Response } from 'express';
import { GeminiCyberAdvisorService, ChatMessage } from '../services/geminiService';

export const chatWithAdvisor = async (req: Request, res: Response) => {
  try {
    const { prompt, chatHistory, language } = req.body;
    if (!prompt) {
      return res.status(400).json({ success: false, message: 'Prompt is required' });
    }

    const reply = await GeminiCyberAdvisorService.getAdvice(
      prompt,
      (chatHistory as ChatMessage[]) || [],
      language || 'en'
    );

    res.status(200).json({
      success: true,
      data: {
        reply,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    console.error('AI chat error:', error);
    res.status(500).json({ success: false, message: 'AI advisor error', error: error?.message });
  }
};
