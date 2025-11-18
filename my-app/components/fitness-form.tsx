'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Zap } from 'lucide-react'

// ... Keep existing interface FormData ...
interface FormData {
  name: string
  age: number
  gender: string
  height: number
  weight: number
  fitnessGoal: string
  fitnessLevel: string
  workoutLocation: string
  dietaryPreference: string
}

interface FitnessFormProps {
  onSubmit: (data: FormData) => void
  isLoading?: boolean // Added this prop
}

export function FitnessForm({ onSubmit, isLoading = false }: FitnessFormProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    name: 'Irfan',
    age: 25,
    gender: 'male',
    height: 170,
    weight: 70,
    fitnessGoal: '',
    fitnessLevel: 'beginner',
    workoutLocation: 'home',
    dietaryPreference: 'vegan',
  })

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  // Removed the fake setTimeout, now it just calls parent
  const handleSubmit = () => {
    onSubmit(formData)
  }

  const isStep1Complete = formData.name && formData.gender && formData.height && formData.weight && formData.age
  const isStep2Complete = formData.fitnessGoal && formData.fitnessLevel
  const isStep3Complete = formData.workoutLocation && formData.dietaryPreference

  // ... Keep all the JSX exactly the same until the Submit Button ...

  return (
    <div className="min-h-screen flex items-center justify-center p-4 gradient-subtle">
        {/* ... Keep Background blobs ... */}
        {/* ... Keep Card and Steps 1 & 2 ... */}
        
       <Card className="w-full max-w-md glass relative z-10 shadow-2xl border-white/20 dark:border-white/10">
        <div className="p-8">
         {/* Header, Step 1 and Step 2 JSX remain unchanged... copy them from your previous code */}
         
         {/* ONLY Paste this Step 1 and Step 2 code if you deleted it. 
             Otherwise, just make sure the Button at the bottom of Step 3 is updated below: */}
         
         {/* ... (Assume Step 1 and 2 are here) ... */}

         <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="p-2 gradient-primary rounded-lg shadow-lg">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">AI Fitness</h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Step {step} of 3 — Create Your Personalized Plan
            </p>
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-5">
                {/* ... Your Step 1 inputs ... */}
                {/* KEEP YOUR EXISTING INPUTS HERE */}
                 <h2 className="text-lg font-semibold text-foreground mb-6">Personal Information</h2>
                 <div className="space-y-2">
                    <Label>Name</Label>
                    <Input value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Age</Label>
                        <Input type="number" value={formData.age} onChange={(e) => handleInputChange('age', parseInt(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                        <Label>Gender</Label>
                        <Select value={formData.gender} onValueChange={(v) => handleInputChange('gender', v)}>
                            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Height (cm)</Label>
                        <Input type="number" value={formData.height} onChange={(e) => handleInputChange('height', parseInt(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                        <Label>Weight (kg)</Label>
                        <Input type="number" value={formData.weight} onChange={(e) => handleInputChange('weight', parseInt(e.target.value))} />
                    </div>
                 </div>
                <Button onClick={() => setStep(2)} disabled={!isStep1Complete} className="w-full mt-8 gradient-primary text-white">Continue</Button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
             <div className="space-y-5">
                {/* ... Your Step 2 inputs ... */}
                <h2 className="text-lg font-semibold text-foreground mb-6">Your Preferences</h2>
                 <div className="space-y-2">
                    <Label>Fitness Goal</Label>
                    <Select value={formData.fitnessGoal} onValueChange={(v) => handleInputChange('fitnessGoal', v)}>
                        <SelectTrigger><SelectValue placeholder="Select goal" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="weight-loss">Weight Loss</SelectItem>
                            <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                            <SelectItem value="endurance">Endurance</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
                 <div className="space-y-2">
                    <Label>Fitness Level</Label>
                    <Select value={formData.fitnessLevel} onValueChange={(v) => handleInputChange('fitnessLevel', v)}>
                        <SelectTrigger><SelectValue placeholder="Select level" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="beginner">Beginner</SelectItem>
                            <SelectItem value="intermediate">Intermediate</SelectItem>
                            <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
                 <div className="flex gap-3 mt-8">
                    <Button onClick={() => setStep(1)} variant="outline" className="flex-1">Back</Button>
                    <Button onClick={() => setStep(3)} disabled={!isStep2Complete} className="flex-1 gradient-primary text-white">Continue</Button>
                 </div>
             </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="space-y-5">
                <h2 className="text-lg font-semibold text-foreground mb-6">Logistics</h2>
                {/* ... Your Step 3 inputs ... */}
                 <div className="space-y-2">
                    <Label>Workout Location</Label>
                    <Select value={formData.workoutLocation} onValueChange={(v) => handleInputChange('workoutLocation', v)}>
                        <SelectTrigger><SelectValue placeholder="Select location" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="home">Home</SelectItem>
                            <SelectItem value="gym">Gym</SelectItem>
                            <SelectItem value="outdoor">Outdoor</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
                 <div className="space-y-2">
                    <Label>Dietary Preference</Label>
                    <Select value={formData.dietaryPreference} onValueChange={(v) => handleInputChange('dietaryPreference', v)}>
                        <SelectTrigger><SelectValue placeholder="Select preference" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="veg">Vegetarian</SelectItem>
                            <SelectItem value="non-veg">Non-Vegetarian</SelectItem>
                            <SelectItem value="vegan">Vegan</SelectItem>
                            <SelectItem value="keto">Keto</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>

              <div className="flex gap-3 mt-8">
                <Button onClick={() => setStep(2)} variant="outline" className="flex-1">Back</Button>
                
                <Button 
                  onClick={handleSubmit} 
                  disabled={!isStep3Complete || isLoading} // Use isLoading prop
                  className="flex-1 gradient-primary hover:opacity-90 text-white"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Generating...
                    </div>
                  ) : (
                    'Generate My Plan'
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>
      {/* ... Styles ... */}
       <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}