import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { z } from 'zod';

export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const { userStats } = await req.json();

    const result = await generateObject({
      // Use the model that worked for you (flash-latest or gemini-pro)
      model: google('gemini-2.5-flash'), 
      schema: z.object({
        workout: z.array(z.object({
          title: z.string(),
          sets: z.string(),
          reps: z.string(),
          rest: z.string(),
        })),
        diet: z.array(z.object({
          name: z.string(),
          type: z.string(),
          calories: z.number(),
          protein: z.number(),
        })),
        // NEW: AI Tips Section
        tips: z.object({
            posture: z.string().describe("Specific posture advice for their workout"),
            lifestyle: z.string().describe("Lifestyle tip based on their stress level"),
            motivation: z.string().describe("A short punchy quote"),
        })
      }),
      prompt: `
        Generate a personalized fitness plan for this user:
        ${JSON.stringify(userStats)}
        
        Key Requirements:
        1. Workout: Create 4-6 exercises. If they have medical issues (${userStats.medicalHistory}), ADJUST the exercises to be safe (e.g., no heavy spinal loading for back pain).
        2. Diet: Create 4 distinct meals matching their preference (${userStats.dietaryPreference}).
        3. Tips: 
           - Give a specific posture tip for one of the exercises.
           - Give a lifestyle tip to help manage their stress level (${userStats.stressLevel}).
      `,
    });

    return result.toJsonResponse();
  } catch (error) {
    console.error('AI Generation Error:', error);
    return new Response(JSON.stringify({ error: 'Failed to generate plan' }), { status: 500 });
  }
}