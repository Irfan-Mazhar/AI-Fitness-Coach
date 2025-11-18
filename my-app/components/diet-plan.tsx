'use client'

import { Card } from '@/components/ui/card'

export function DietPlan({ data }: { data: any[] }) {
  const safePlan = data || [];

  if (safePlan.length === 0) return <div>No diet plan available.</div>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">Your Meal Plan</h2>
          <p className="text-sm text-muted-foreground mt-1">
             Nutritious & Personalized
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {safePlan.map((item: any, idx: number) => (
          <Card key={idx} className="glass border-white/20 dark:border-white/10 overflow-hidden shadow-lg">
            <div className="flex flex-col md:flex-row items-start gap-4 p-4 md:p-6">
              
              <div className="w-full md:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden shadow-md bg-gray-200">
                <img 
                   src={`https://image.pollinations.ai/prompt/delicious%20${item.food}?nologo=true`} 
                   alt={item.food}
                   className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="flex-1 w-full">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-foreground">{item.food}</h3>
                  <span className="inline-block px-3 py-1 gradient-primary text-white rounded-full text-xs font-semibold shadow-md">
                    {item.meal}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="glass-light rounded-lg p-3 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Calories</p>
                    <p className="text-lg font-bold text-foreground">{item.calories}</p>
                  </div>
                  <div className="glass-light rounded-lg p-3 text-center">
                    <p className="text-xs text-muted-foreground mb-1">Protein</p>
                    <p className="text-lg font-bold text-foreground">{item.protein}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}