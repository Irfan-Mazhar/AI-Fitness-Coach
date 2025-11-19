'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { Card } from '@/components/ui/card'

// Custom Tooltip Component to ensure it renders correctly over the glass UI
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-slate-950/90 border border-white/10 p-3 rounded-xl shadow-2xl backdrop-blur-md min-w-[120px]">
        <p className="text-white font-bold text-sm mb-1">{data.name}</p>
        <div className="space-y-1">
          <div className="flex justify-between items-center gap-4 text-xs">
            <span className="text-gray-400">Calories:</span>
            <span className="text-white font-mono">{data.calories}</span>
          </div>
          <div className="flex justify-between items-center gap-4 text-xs">
            <span className="text-gray-400">Protein:</span>
            <span className="text-pink-400 font-mono">{data.protein}g</span>
          </div>
        </div>
      </div>
    )
  }
  return null
}

export function MacroChart({ dietPlan }: { dietPlan: any[] }) {
  if (!dietPlan || dietPlan.length === 0) return null;

  // 1. Extract Data
  const data = dietPlan.map((meal) => {
    const protein = parseInt(String(meal.protein).replace(/[^0-9]/g, '')) || 0;
    const calories = parseInt(String(meal.calories).replace(/[^0-9]/g, '')) || 0;
    return {
      name: meal.type || meal.meal, 
      protein,
      calories
    };
  });

  // Superluckeee Theme Colors
  const COLORS = ['#ec4899', '#8b5cf6', '#3b82f6', '#14b8a6'];

  const totalCalories = data.reduce((sum, item) => sum + item.calories, 0);
  const totalProtein = data.reduce((sum, item) => sum + item.protein, 0);

  return (
    <Card className="glass border-white/20 dark:border-white/10 p-6 flex flex-col items-center justify-center">
      <h3 className="text-lg font-semibold text-foreground mb-2 w-full text-left">Calorie Breakdown</h3>
      
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="calories"
              nameKey="name" // FIX: Added nameKey so tooltip knows the label
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            {/* FIX: Switched to CustomTooltip */}
            <Tooltip content={<CustomTooltip />} cursor={false} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Legend */}
      <div className="grid grid-cols-2 gap-4 w-full mt-4 pt-4 border-t border-white/10">
        <div className="text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Calories</p>
            <p className="text-2xl font-bold text-foreground">{totalCalories}</p>
        </div>
        <div className="text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Protein</p>
            <p className="text-2xl font-bold text-pink-500">{totalProtein}g</p>
        </div>
      </div>
    </Card>
  )
}