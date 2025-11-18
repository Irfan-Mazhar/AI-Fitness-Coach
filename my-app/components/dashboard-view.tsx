'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Download, Volume2, RotateCcw } from 'lucide-react'
import { WorkoutPlan } from './workout-plan'
import { DietPlan } from './diet-plan'

interface DashboardViewProps {
  userData: any
  planData: any
  onRegenerate: () => void
}

export function DashboardView({ userData, planData, onRegenerate }: DashboardViewProps) {
  const [activeTab, setActiveTab] = useState('workout')
  
  const quote = planData?.motivation || "Consistency is key!"

  // VOICE FEATURE
  const handleSpeak = () => {
    let textToRead = ""
    if (activeTab === 'workout') {
      // Read the first day's workout
      const dayPlan = planData.workoutPlan?.[0] || {};
      const exercises = dayPlan.exercises || [];
      textToRead = `Here is your workout for ${dayPlan.day || 'today'}. ` + 
                   exercises.map((e: any) => `${e.name} for ${e.sets} sets`).join('. ');
    } else {
      // Read the diet
      const meals = planData.dietPlan || [];
      textToRead = `Here is your diet plan. ` + 
                   meals.map((e: any) => `For ${e.meal}, have ${e.food}`).join('. ');
    }
    
    const utterance = new SpeechSynthesisUtterance(textToRead);
    window.speechSynthesis.speak(utterance);
  }

  const handlePrint = () => {
    window.print();
  }

  return (
    <div className="min-h-screen gradient-subtle">
      <div className="glass border-b border-white/20 dark:border-white/10 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome, {userData.name}! 🎯</h1>
          <p className="text-muted-foreground italic">"{quote}"</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 glass border-white/20 dark:border-white/10">
                <TabsTrigger value="workout" className="data-[state=active]:bg-gradient-primary data-[state=active]:text-white">Workout Plan</TabsTrigger>
                <TabsTrigger value="diet" className="data-[state=active]:bg-gradient-primary data-[state=active]:text-white">Diet Plan</TabsTrigger>
              </TabsList>

              <TabsContent value="workout" className="mt-6">
                {/* We pass the ENTIRE workout plan structure now */}
                <WorkoutPlan data={planData.workoutPlan} />
              </TabsContent>

              <TabsContent value="diet" className="mt-6">
                {/* We pass the ENTIRE diet plan structure now */}
                <DietPlan data={planData.dietPlan} />
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-1">
            <Card className="glass border-white/20 dark:border-white/10 p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-foreground mb-6">Quick Actions</h3>
              <div className="space-y-3">
                <Button onClick={handlePrint} className="w-full gradient-primary hover:opacity-90 text-white flex items-center justify-center gap-2 shadow-lg">
                  <Download className="w-4 h-4" /> Download PDF
                </Button>
                <Button onClick={handleSpeak} className="w-full glass border-white/20 dark:border-white/10 text-foreground hover:bg-white/20 dark:hover:bg-white/10 flex items-center justify-center gap-2">
                  <Volume2 className="w-4 h-4" /> Listen to Plan
                </Button>
                <Button onClick={onRegenerate} className="w-full glass border-white/20 dark:border-white/10 text-foreground hover:bg-white/20 dark:hover:bg-white/10 flex items-center justify-center gap-2">
                  <RotateCcw className="w-4 h-4" /> Regenerate
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}