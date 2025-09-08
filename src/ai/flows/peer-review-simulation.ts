'use server';

/**
 * @fileOverview Implements the Peer Review Simulation flow, which provides AI-driven code analysis and feedback for HTML code.
 *
 * - peerReviewSimulation - A function that takes HTML code as input and returns structured feedback as a mentor would.
 * - PeerReviewSimulationInput - The input type for the peerReviewSimulation function.
 * - PeerReviewSimulationOutput - The return type for the peerReviewsimulation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PeerReviewSimulationInputSchema = z.object({
  htmlCode: z.string().describe('The HTML code to be reviewed.'),
});
export type PeerReviewSimulationInput = z.infer<typeof PeerReviewSimulationInputSchema>;

const PeerReviewSimulationOutputSchema = z.object({
  correctness: z
    .string()
    .describe('Feedback on the correctness of the code. Does it meet the requirements of the challenge?'),
  bestPractices: z
    .string()
    .describe('Feedback on best practices, such as code style, indentation, and semantic HTML usage.'),
  accessibility: z
    .string()
    .describe('Feedback on the accessibility of the code.'),
});
export type PeerReviewSimulationOutput = z.infer<typeof PeerReviewSimulationOutputSchema>;

export async function peerReviewSimulation(
  input: PeerReviewSimulationInput
): Promise<PeerReviewSimulationOutput> {
  return peerReviewSimulationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'peerReviewSimulationPrompt',
  input: {schema: PeerReviewSimulationInputSchema},
  output: {schema: PeerReviewSimulationOutputSchema},
  prompt: `You are an experienced HTML mentor providing feedback to a student's HTML code.

  Analyze the following HTML code and provide constructive feedback. For each category (correctness, bestPractices, accessibility), provide a short, helpful, and encouraging comment. Be kind and helpful, not pedantic.

  HTML Code:
  \`\`\`html
  {{{htmlCode}}}
  \`\`\`
  `,
});

const peerReviewSimulationFlow = ai.defineFlow(
  {
    name: 'peerReviewSimulationFlow',
    inputSchema: PeerReviewSimulationInputSchema,
    outputSchema: PeerReviewSimulationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
