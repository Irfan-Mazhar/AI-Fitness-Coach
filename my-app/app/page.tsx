'use client'

import { useState, useEffect } from 'react'
import { FitnessForm } from '@/components/fitness-form'
import { DashboardView } from '@/components/dashboard-view'
import { AnimatePresence, motion } from 'framer-motion'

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
  medicalHistory: string
  stressLevel: string
}

export default function Home() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [planData, setPlanData] = useState(null)
  const [userData, setUserData] = useState<FormData | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // 1. Load from Local Storage on Mount
  useEffect(() => {
    const savedData = localStorage.getItem('fitnessApp_data')
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData)
        if (parsed.userData && parsed.planData) {
          setUserData(parsed.userData)
          setPlanData(parsed.planData)
          setFormSubmitted(true)
        }
      } catch (e) {
        console.error("Failed to load saved plan", e)
      }
    }
    setIsLoaded(true)
  }, [])

  const handleFormSubmit = async (formData: FormData) => {
    setIsLoading(true)
    setUserData(formData)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        body: JSON.stringify({ userStats: formData }),
      })
      
      if (!response.ok) throw new Error('Failed to generate')
      
      const data = await response.json()
      setPlanData(data)
      setFormSubmitted(true)

      // 2. Save to Local Storage
      localStorage.setItem('fitnessApp_data', JSON.stringify({
        userData: formData,
        planData: data
      }))

    } catch (error) {
      console.error(error)
      alert("Failed to generate plan. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const generatePlan = async (data: FormData) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        body: JSON.stringify({ userStats: data }),
        headers: { 'Content-Type': 'application/json' }
      })
      
      // Parse JSON regardless of success/failure to get the message
      const jsonResponse = await response.json();

      if (!response.ok) {
        throw new Error(jsonResponse.error || 'Failed to generate');
      }
      
      setPlanData(jsonResponse)
      setFormSubmitted(true)

      // Save to persistence
      localStorage.setItem('fitnessApp_data', JSON.stringify({
        userData: data,
        planData: jsonResponse
      }))

    } catch (error: any) {
      console.error("Generation Error:", error)
      alert(`Error: ${error.message || "Something went wrong."}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegenerate = () => {
    if (userData) {
       if (confirm("Generate a fresh plan using your current settings?")) {
          generatePlan(userData)
       }
    } else {
       alert("No user data found. Please start over.")
       handleReset()
    }
  }

  const handleReset = () => {
    if (confirm("Are you sure? This will clear your current plan.")) {
        setFormSubmitted(false)
        setPlanData(null)
        // 3. Clear Local Storage
        localStorage.removeItem('fitnessApp_data')
    }
  }

  // Prevent hydration mismatch by waiting for mount
  if (!isLoaded) return null;

  return (
    <main className="min-h-screen bg-background ">
      <AnimatePresence mode="wait">
        {!formSubmitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <FitnessForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <DashboardView 
              userData={userData} 
              planData={planData} 
              onRegenerate={handleRegenerate}
              isLoading={isLoading} 
              onReset={handleReset}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}