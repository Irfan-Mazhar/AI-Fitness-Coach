"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import {
  Download,
  Volume2,
  RotateCcw,
  Lightbulb,
  Sparkles,
  Square,
  Loader2,
  ChevronLeft,
} from "lucide-react";
import { WorkoutPlan } from "./workout-plan";
import { DietPlan } from "./diet-plan";
import { motion } from "framer-motion";
import { Viewport } from "@radix-ui/react-select";
import { once } from "events";
import { MacroChart } from "./macro-chart";

interface DashboardViewProps {
  userData: any;
  planData: any;
  onRegenerate: () => void;
  isLoading: boolean,
  onReset: () => void;

}


export function DashboardView({
  userData,
  planData,
  onRegenerate,
  isLoading,
  onReset
}: DashboardViewProps) {
  const [activeTab, setActiveTab] = useState("workout");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const tips = planData?.tips || {
    motivation: "Consistency is key!",
    posture: "Keep your back straight and core engaged.",
    lifestyle: "Drink plenty of water and sleep 8 hours.",
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    let textToRead = "";
    if (activeTab === "workout") {
      let exercises = [];
      if (planData.workout) {
        exercises = planData.workout;
      } else if (planData.workoutPlan && planData.workoutPlan[0]) {
        exercises = planData.workoutPlan[0].exercises;
      }
      textToRead =
        `Here is your workout plan. ` +
        exercises
          .map((e: any) => `${e.name || e.title} for ${e.sets} sets`)
          .join(". ");
    } else {
      const meals = planData.diet || planData.dietPlan || [];
      textToRead =
        `Here is your diet plan. ` +
        meals
          .map((e: any) => `For ${e.type || e.meal}, have ${e.name || e.food}`)
          .join(". ");
    }
    textToRead += `. Remember: ${tips.motivation}`;

    const utterance = new SpeechSynthesisUtterance(textToRead);

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen gradient-subtle">
      {/* Header - Sticky only on screen, not print */}
      <div className="glass border-b border-white/20 dark:border-white/10  top-0 z-40 no-print">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome, {userData.name}!
          </h1>
          <p className="text-muted-foreground italic">"{tips.motivation}"</p>
        </div>
      </div>

      {/* Print Only Header */}
      <div className="hidden print:block text-center mb-8 pt-4">
        <h1 className="text-3xl font-bold text-black mb-2">
          Fitness & Diet Plan
        </h1>
        <div className="text-sm text-gray-600 flex justify-center gap-6 mb-4">
          <span>
            Name: <b>{userData.name}</b>
          </span>
          <span>
            Goal: <b>{userData.fitnessGoal}</b>
          </span>
        </div>
        <p className="text-lg italic text-gray-700 border-l-4 border-pink-500 pl-4 inline-block">
          "{tips.motivation}"
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 ">
        {/* Tips Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -250 }} // Start slightly smaller & lower
            whileInView={{ opacity: 1, scale: 1, x: 0 }} // Animate to normal when seen
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 50,
            }}
            viewport={{ once: true }}
            className=""
          >
            <Card className="p-6 glass border-l-4 border-l-purple-500 shadow-sm break-inside-avoid">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-24 h-6 text-purple-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">
                    Trainer's Posture Tip
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {tips.posture}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 250 }} // Start slightly smaller & lower
            whileInView={{ opacity: 1, scale: 1, x: 0 }} // Animate to normal when seen
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 50,
            }}
            viewport={{ once: true }}
            className=""
          >
            <Card className="p-6 glass border-l-4 border-l-blue-500 shadow-sm break-inside-avoid">
              <div className="flex items-start gap-3">
                <Sparkles className="w-24 h-6 text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">
                    Lifestyle & Stress
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {tips.lifestyle}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2 glass border-white/20 dark:border-white/10 no-print">
                <TabsTrigger
                  value="workout"
                  className={` ${
                    activeTab === "workout" ? "gradient-primary" : ""
                  } data-[state=active]:text-white hover:cursor-pointer`}
                >
                  Workout Plan
                </TabsTrigger>
                <TabsTrigger
                  value="diet"
                  className={` ${
                    activeTab === "diet" ? "gradient-primary" : ""
                  } data-[state=active]:text-white hover:cursor-pointer`}
                >
                  Diet Plan
                </TabsTrigger>
              </TabsList>

              {/* Print Mode: Show BOTH sections */}
              <div className="print:block hidden space-y-8">
                <h2 className="text-2xl font-bold mb-4 border-b pb-2">
                  Workout Routine
                </h2>
                <WorkoutPlan data={planData.workout || planData.workoutPlan} />
                <div className="break-before-page"></div>
                <h2 className="text-2xl font-bold mb-4 border-b pb-2">
                  Diet Plan
                </h2>
                <DietPlan data={planData.diet || planData.dietPlan} />
              </div>

              {/* Screen Mode: Show Tabs */}
              <div className="print:hidden">
                <TabsContent value="workout" className="mt-6">
                  <WorkoutPlan
                    data={planData.workout || planData.workoutPlan}
                  />
                </TabsContent>
                <TabsContent value="diet" className="mt-6">
                  <DietPlan data={planData.diet || planData.dietPlan} />
                </TabsContent>
              </div>
            </Tabs>
          </div>

          {/* Sidebar - Hidden on Print */}
          <div className="lg:col-span-1 no-print space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 50,
                delay: 0.2,
              }}
              viewport={{ once: true }}
            >
              {/* Pass the diet data to the chart */}
              <MacroChart dietPlan={planData.diet || planData.dietPlan} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 50 }}
              viewport={{ once: true }}
              className="sticky top-8"
            >
              <Card className="glass border-white/20 dark:border-white/10 p-6 ">
                <h3 className="text-lg font-semibold text-foreground mb-6">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <Button
                    onClick={handlePrint}
                    className="hover:cursor-pointer w-full gradient-primary hover:opacity-90 text-white flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Download className="w-4 h-4" /> Download PDF
                  </Button>
                  <Button
                    onClick={handleSpeak}
                    variant={isSpeaking ? "destructive" : "outline"}
                    className={`hover:cursor-pointer w-full border-white/20 dark:border-white/10 flex items-center justify-center gap-2 ${
                      !isSpeaking ? "glass hover:bg-white/20" : ""
                    }`}
                  >
                    {isSpeaking ? (
                      <Square className="w-4 h-4 fill-current" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                    {isSpeaking ? "Stop Reading" : "Listen to Plan"}
                  </Button>
                  <Button 
                    onClick={onRegenerate} 
                    disabled={isLoading}
                    className="hover:cursor-pointer w-full glass border-white/20 dark:border-white/10 text-foreground hover:bg-white/20 dark:hover:bg-white/10 flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                         <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                         <RotateCcw className="w-4 h-4" />
                    )}
                    {isLoading ? "Creating New..." : "Regenerate"}
                  </Button>
                  <Button 
                    onClick={onReset} 
                    disabled={isLoading}
                    className="hover:cursor-pointer w-full glass border-white/20 dark:border-white/10 text-foreground hover:bg-white/20 dark:hover:bg-white/10 flex items-center justify-center gap-2"
                  >
                   
                         <ChevronLeft className="w-4 h-4" />
            
                    Go Back
                  </Button>
                </div>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <h4 className="text-sm font-semibold text-foreground mb-4">
                    Your Profile
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Goal:</span>
                      <span className="text-foreground font-medium capitalize">
                        {userData.fitnessGoal?.replace("-", " ")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">BMI:</span>
                      <span className="text-foreground font-medium">
                        {(
                          userData.weight /
                          (userData.height / 100) ** 2
                        ).toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
