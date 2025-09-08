'use server';

/**
 * @fileOverview Implements a Genkit flow for adaptive learning path adjustment based on user performance.
 *
 * - suggestLearningContent - A function that suggests learning content based on user performance.
 * - SuggestLearningContentInput - The input type for the suggestLearningContent function.
 * - SuggestLearningContentOutput - The return type for the suggestLearningContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestLearningContentInputSchema = z.object({
  userPerformanceData: z
    .string()
    .describe(
      'A string containing the user performance data, including completed modules, quiz scores, and areas of difficulty.'
    ),
  currentCurriculum: z
    .string()
    .describe('A string describing the current curriculum being followed by the user.'),
});
export type SuggestLearningContentInput = z.infer<typeof SuggestLearningContentInputSchema>;

const SuggestLearningContentOutputSchema = z.object({
  suggestedContent: z
    .string()
    .describe(
      'A string containing suggestions for the next learning content, focusing on areas where the user needs more practice.'
    ),
  reasoning: z
    .string()
    .describe('A string explaining the reasoning behind the content suggestions.'),
});
export type SuggestLearningContentOutput = z.infer<typeof SuggestLearningContentOutputSchema>;

export async function suggestLearningContent(
  input: SuggestLearningContentInput
): Promise<SuggestLearningContentOutput> {
  return suggestLearningContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLearningContentPrompt',
  input: {schema: SuggestLearningContentInputSchema},
  output: {schema: SuggestLearningContentOutputSchema},
  prompt: `You are an AI learning assistant that dynamically adjusts the curriculum based on the user's performance.

Analyze the user performance data and the current curriculum, and suggest the next learning content, focusing on areas where the user needs more practice.

User Performance Data: {{{userPerformanceData}}}
Current Curriculum: {{{currentCurriculum}}}

Based on this information, suggest the next learning content and explain your reasoning.`,
});

const suggestLearningContentFlow = ai.defineFlow(
  {
    name: 'suggestLearningContentFlow',
    inputSchema: SuggestLearningContentInputSchema,
    outputSchema: SuggestLearningContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
