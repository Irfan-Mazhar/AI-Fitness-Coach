'use client'

import { useState } from 'react'
import { FitnessForm } from '@/components/fitness-form'
import { DashboardView } from '@/components/dashboard-view'

export default function Home() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [planData, setPlanData] = useState(null)
  const [userData, setUserData] = useState(null)

  const handleFormSubmit = async (formData: any) => {
    setIsLoading(true)
    setUserData(formData) // Save user inputs for display

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        body: JSON.stringify({ userStats: formData }),
      })
      
      if (!response.ok) throw new Error('Failed to generate')
      
      const data = await response.json()
      console.log("AI RESPONSE DATA:", data)
      setPlanData(data)
      setFormSubmitted(true)
    } catch (error) {
      console.error(error)
      alert("Failed to generate plan. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegenerate = () => {
    setFormSubmitted(false)
    setPlanData(null)
  }

  return (
    <main className="min-h-screen bg-background">
      {!formSubmitted ? (
        // Pass loading state to form so button spins
        <FitnessForm onSubmit={handleFormSubmit} isLoading={isLoading} />
      ) : (
        <DashboardView 
          userData={userData} 
          planData={planData} 
          onRegenerate={handleRegenerate} 
        />
      )}
    </main>
  )
}