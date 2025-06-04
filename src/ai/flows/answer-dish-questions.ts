'use server';

/**
 * @fileOverview A flow that answers user questions about dishes, ingredients, or dietary information.
 *
 * - answerDishQuestions - A function that handles the question answering process.
 * - AnswerDishQuestionsInput - The input type for the answerDishQuestions function.
 * - AnswerDishQuestionsOutput - The return type for the answerDishQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerDishQuestionsInputSchema = z.object({
  question: z.string().describe('The question to ask about a dish, ingredient, or dietary information.'),
});
export type AnswerDishQuestionsInput = z.infer<typeof AnswerDishQuestionsInputSchema>;

const AnswerDishQuestionsOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AnswerDishQuestionsOutput = z.infer<typeof AnswerDishQuestionsOutputSchema>;

export async function answerDishQuestions(input: AnswerDishQuestionsInput): Promise<AnswerDishQuestionsOutput> {
  return answerDishQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerDishQuestionsPrompt',
  input: {schema: AnswerDishQuestionsInputSchema},
  output: {schema: AnswerDishQuestionsOutputSchema},
  prompt: `You are a helpful AI assistant that answers questions about dishes, ingredients, and dietary information.

  Question: {{{question}}}
  Answer: `,
});

const answerDishQuestionsFlow = ai.defineFlow(
  {
    name: 'answerDishQuestionsFlow',
    inputSchema: AnswerDishQuestionsInputSchema,
    outputSchema: AnswerDishQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
