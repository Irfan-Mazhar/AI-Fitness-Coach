import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { z } from 'zod';

export async function POST(req: Request) {
    console.log("API Key exists?", !!process.env.GOOGLE_GENERATIVE_AI_API_KEY);
  try {
    const { userStats } = await req.json();

    // This forces the AI to ONLY return structured JSON data
    const result = await generateObject({
      model: google('gemini-2.5-flash'),
      schema: z.object({
        workoutPlan: z.array(z.object({
          day: z.string(),
          exercises: z.array(z.object({
            name: z.string(),
            sets: z.string(),
            reps: z.string(),
          })),
        })),
        dietPlan: z.array(z.object({
          meal: z.string(),
          food: z.string(),
          calories: z.string(),
          protein: z.string(),
        })),
        motivation: z.string(),
      }),
      prompt: `
        You are an elite fitness trainer. Create a personalized plan for this user:
        ${JSON.stringify(userStats)}
        
        - Workout: Create a split (e.g., Push/Pull/Legs) if they are advanced, or Full Body if beginner.
        - Diet: Match their dietary preference (Veg/Non-Veg).
        - Motivation: A short, punchy quote suitable for their goal.
      `,
    });

    return result.toJsonResponse();
  } catch (error) {
    console.error(error);
    return new Response("Failed to generate plan", { status: 500 });
  }
}