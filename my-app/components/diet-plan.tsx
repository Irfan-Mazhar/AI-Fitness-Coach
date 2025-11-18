'use client'

import { Card } from '@/components/ui/card'
import {motion} from 'framer-motion'

export function DietPlan({ data }: { data: any[] }) {
  const safePlan = data || [];

  if (safePlan.length === 0) return <div>No diet plan available.</div>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4 no-print">
        <div>
          <h2 className="text-xl font-bold text-foreground">Your Meal Plan</h2>
          <p className="text-sm text-muted-foreground mt-1">Nutritious & Personalized</p>
        </div>
      </div>

      <div className="grid gap-4 print:block print:space-y-4">
        {safePlan.map((item: any, idx: number) => {
          const foodName = item.name || item.food || "Meal";
          const mealType = item.type || item.meal || "Snack";

          return (
            <motion.div key={idx} initial={{ opacity: 0, scale: 0.4, y: 100 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 50 }}
        viewport={{ once: true }}>
            <Card  className="glass border-white/20 dark:border-white/10 overflow-hidden shadow-lg print:shadow-none print:border-gray-300 print:break-inside-avoid">
              <div className="flex flex-col md:flex-row items-start gap-4 p-4 md:p-6 print:block">
                
                {/* Image Container - Hidden on Print */}
                <div className="w-full md:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden shadow-md bg-gray-200 print:hidden">
                  <img 
                    src={`https://image.pollinations.ai/prompt/delicious%20${foodName}?nologo=true`} 
                    alt={foodName} 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
                  />
                </div>

                <div className="flex-1 w-full">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-foreground print:text-black print:text-xl">{foodName}</h3>
                    <span className="inline-block px-3 py-1 gradient-primary text-white rounded-full text-xs font-semibold shadow-md print:text-black print:border print:border-gray-300 print:bg-none print:shadow-none">
                      {mealType}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mt-4 print:grid-cols-2 print:gap-4">
                    <div className="glass-light rounded-lg p-3 text-center print:border print:border-gray-200">
                      <p className="text-xs text-muted-foreground mb-1 print:text-gray-600">Calories</p>
                      <p className="text-lg font-bold text-foreground print:text-black">{item.calories}</p>
                    </div>
                    <div className="glass-light rounded-lg p-3 text-center print:border print:border-gray-200">
                      <p className="text-xs text-muted-foreground mb-1 print:text-gray-600">Protein</p>
                      <p className="text-lg font-bold text-foreground print:text-black">{item.protein}g</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  )
}