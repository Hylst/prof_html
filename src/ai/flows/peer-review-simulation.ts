'use server';

/**
 * @fileOverview Implements the Peer Review Simulation flow, which provides AI-driven code analysis and feedback for HTML code.
 *
 * - peerReviewSimulation - A function that takes HTML code as input and returns feedback as a mentor would.
 * - PeerReviewSimulationInput - The input type for the peerReviewSimulation function.
 * - PeerReviewSimulationOutput - The return type for the peerReviewSimulation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PeerReviewSimulationInputSchema = z.object({
  htmlCode: z
    .string()
    .describe('The HTML code to be reviewed.'),
});
export type PeerReviewSimulationInput = z.infer<typeof PeerReviewSimulationInputSchema>;

const PeerReviewSimulationOutputSchema = z.object({
  feedback: z.string().describe('Feedback on the HTML code, as a mentor would provide.'),
});
export type PeerReviewSimulationOutput = z.infer<typeof PeerReviewSimulationOutputSchema>;

export async function peerReviewSimulation(input: PeerReviewSimulationInput): Promise<PeerReviewSimulationOutput> {
  return peerReviewSimulationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'peerReviewSimulationPrompt',
  input: {schema: PeerReviewSimulationInputSchema},
  output: {schema: PeerReviewSimulationOutputSchema},
  prompt: `You are an experienced HTML mentor providing feedback to a student's HTML code.

  Analyze the following HTML code and provide constructive feedback, focusing on best practices, accessibility, and potential improvements. Be kind and helpful, not pedantic.

  HTML Code:
  {{htmlCode}}
  `,
});

const peerReviewSimulationFlow = ai.defineFlow(
  {
    name: 'peerReviewSimulationFlow',
    inputSchema: PeerReviewSimulationInputSchema,
    outputSchema: PeerReviewSimulationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
