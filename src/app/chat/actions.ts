'use server';

import { answerDishQuestions, type AnswerDishQuestionsInput, type AnswerDishQuestionsOutput } from '@/ai/flows/answer-dish-questions';

export interface ChatActionState {
  answer: string | null;
  error: string | null;
}

export async function getChatResponse(question: string): Promise<ChatActionState> {
  if (!question || question.trim() === "") {
    return { answer: null, error: "Question cannot be empty." };
  }

  const input: AnswerDishQuestionsInput = { question };

  try {
    const result: AnswerDishQuestionsOutput = await answerDishQuestions(input);
    if (result.answer) {
      return { answer: result.answer, error: null };
    } else {
      return { answer: "I couldn't find an answer to that. Could you try rephrasing?", error: null };
    }
  } catch (error) {
    console.error("Error getting chat response:", error);
    return { answer: null, error: "Sorry, I'm having trouble connecting. Please try again later." };
  }
}
