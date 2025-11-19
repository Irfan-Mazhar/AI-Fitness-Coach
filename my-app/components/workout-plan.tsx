'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'
import {motion } from 'framer-motion'

export function WorkoutPlan({ data }: { data: any[] }) {
  const safePlan = data || [];

  if (safePlan.length === 0) {
    return (
      <div className="p-8 text-center glass rounded-xl border-white/20">
        <p className="text-muted-foreground">No workout generated.</p>
      </div>
    )
  }

  let exercises = [];
  let dayTitle = "Your Routine";

  if (safePlan[0]?.exercises) {
    exercises = safePlan[0].exercises;
    dayTitle = safePlan[0].day || "Today's Routine";
  } else {
    exercises = safePlan;
  }

  const playExerciseAudio = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 no-print">
        <h2 className="text-xl font-bold text-foreground">{dayTitle}</h2>
      </div>

      <div className="grid gap-4 print:block print:space-y-4">
        {exercises.map((exercise: any, idx: number) => (
          <motion.div key={idx} initial={{ opacity: 0, scale: 0.4, y: 100 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 50 }}
        viewport={{ once: true }}>

          <Card  className="glass border-white/20 dark:border-white/10 overflow-hidden shadow-lg print:shadow-none print:border-gray-300 print:break-inside-avoid">
            <div  className="flex flex-col md:flex-row items-start gap-4 p-4 md:p-6 print:block">
              
              {/* Image Container - Hidden on Print */}
              <div className="w-full md:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden shadow-md bg-gray-200 print:hidden">
                <img 
                   src={`https://image.pollinations.ai/prompt/gym%20exercise%20${exercise.name || exercise.title}?nologo=true`} 
                   alt={exercise.name || exercise.title}
                   className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="flex-1 w-full">
                <h3 className="text-lg font-semibold text-foreground mb-2 print:text-black print:text-xl">{exercise.name || exercise.title}</h3>
                
                <div className="grid grid-cols-3 gap-4 mb-4 print:grid-cols-3 print:gap-2">
                  <div className="glass-light rounded-lg p-2 text-center print:border print:border-gray-200">
                    <p className="text-xs text-muted-foreground mb-1 print:text-gray-600">Sets</p>
                    <p className="text-sm font-semibold text-foreground print:text-black">{exercise.sets}</p>
                  </div>
                  <div className="glass-light rounded-lg p-2 text-center print:border print:border-gray-200">
                    <p className="text-xs text-muted-foreground mb-1 print:text-gray-600">Reps</p>
                    <p className="text-sm font-semibold text-foreground print:text-black">{exercise.reps}</p>
                  </div>
                  <div className="glass-light rounded-lg p-2 text-center print:border print:border-gray-200">
                    <p className="text-xs text-muted-foreground mb-1 print:text-gray-600">Rest</p>
                    <p className="text-sm font-semibold text-foreground print:text-black">{exercise.rest || '60s'}</p>
                  </div>
                </div>

                <Button 
                  size="sm" 
                  onClick={() => playExerciseAudio(`${exercise.name || exercise.title}. Do ${exercise.reps} reps for ${exercise.sets} sets and take a break of ${exercise.rest} after each set.`)} 
                  className="hover:cursor-pointer hover:opacity-90 gradient-primary text-white gap-2 w-full md:w-auto no-print"
                >
                  <Play className="w-3 h-3" /> Play Guide
                </Button>
              </div>
            </div>
          </Card>
                  </motion.div>
        ))}
      </div>
    </div>
  )
}