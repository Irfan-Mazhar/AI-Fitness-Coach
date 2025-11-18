'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'

export function WorkoutPlan({ data }: { data: any[] }) {
  const safePlan = data || [];
  
  // Extract just the first day for display to avoid crashing
  // (In a real app, you'd add a selector for Monday/Tuesday etc.)
  const currentDay = safePlan[0] || { day: 'Today', exercises: [] };
  const exercises = currentDay.exercises || [];

  if (exercises.length === 0) {
    return (
      <div className="p-8 text-center glass rounded-xl border-white/20">
        <p className="text-muted-foreground">No workout generated for today.</p>
      </div>
    )
  }

  const playExerciseAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-foreground">
            {currentDay.day || 'Daily'} Routine
        </h2>
      </div>

      <div className="grid gap-4">
        {exercises.map((exercise: any, idx: number) => (
          <Card key={idx} className="glass border-white/20 dark:border-white/10 overflow-hidden shadow-lg">
            <div className="flex flex-col md:flex-row items-start gap-4 p-4 md:p-6">
              
              <div className="w-full md:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden shadow-md bg-gray-200">
                <img 
                   src={`https://image.pollinations.ai/prompt/gym%20exercise%20${exercise.name}?nologo=true`} 
                   alt={exercise.name}
                   className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="flex-1 w-full">
                <h3 className="text-lg font-semibold text-foreground mb-2">{exercise.name}</h3>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="glass-light rounded-lg p-2 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Sets</p>
                    <p className="text-sm font-semibold text-foreground">{exercise.sets}</p>
                  </div>
                  <div className="glass-light rounded-lg p-2 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Reps</p>
                    <p className="text-sm font-semibold text-foreground">{exercise.reps}</p>
                  </div>
                  {/* Some AI responses don't include rest, so we fallback */}
                  <div className="glass-light rounded-lg p-2 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Rest</p>
                    <p className="text-sm font-semibold text-foreground">{exercise.rest || '60s'}</p>
                  </div>
                </div>

                <Button 
                  size="sm" 
                  onClick={() => playExerciseAudio(`${exercise.name}. Do ${exercise.sets} sets of ${exercise.reps}.`)}
                  className="gradient-primary text-white gap-2 w-full md:w-auto"
                >
                  <Play className="w-3 h-3" /> Play Guide
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}