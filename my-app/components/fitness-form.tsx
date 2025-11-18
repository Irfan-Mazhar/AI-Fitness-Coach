"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Zap } from "lucide-react";
import { motion } from "framer-motion";

interface FormData {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  fitnessGoal: string;
  fitnessLevel: string;
  workoutLocation: string;
  dietaryPreference: string;
  medicalHistory: string;
  stressLevel: string;
}

interface FitnessFormProps {
  onSubmit: (data: FormData) => void;
  isLoading?: boolean;
}

export function FitnessForm({ onSubmit, isLoading = false }: FitnessFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    age: 25,
    gender: "",
    height: 170,
    weight: 70,
    fitnessGoal: "",
    fitnessLevel: "",
    workoutLocation: "",
    dietaryPreference: "",
    medicalHistory: "",
    stressLevel: "low",
  });

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const isStep1Complete =
    formData.name && formData.gender && formData.height && formData.weight;
  const isStep2Complete = formData.fitnessGoal && formData.fitnessLevel;
  const isStep3Complete =
    formData.workoutLocation && formData.dietaryPreference;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 gradient-subtle">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <Card className="w-full max-w-md glass relative z-10 shadow-2xl border-white/20 dark:border-white/10">
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="p-2 gradient-primary rounded-lg shadow-lg">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">AI Fitness Coach</h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Step {step} of 4 — Create Your Personalized Plan
            </p>
          </div>

          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-foreground mb-6">
                  Personal Information
                </h2>
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Your Name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Age</Label>
                    <Input
                      type="number"
                      value={formData.age}
                      onChange={(e) =>
                        handleInputChange("age", parseInt(e.target.value))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Gender</Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(v) => handleInputChange("gender", v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Height (cm)</Label>
                    <Input
                      type="number"
                      value={formData.height}
                      onChange={(e) =>
                        handleInputChange("height", parseInt(e.target.value))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Weight (kg)</Label>
                    <Input
                      type="number"
                      value={formData.weight}
                      onChange={(e) =>
                        handleInputChange("weight", parseInt(e.target.value))
                      }
                    />
                  </div>
                </div>
                <Button
                  onClick={() => setStep(2)}
                  disabled={!isStep1Complete}
                  className="hover:cursor-pointer w-full mt-8 gradient-primary text-white"
                >
                  Continue
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-foreground mb-6">
                  Your Preferences
                </h2>
                <div className="space-y-2">
                  <Label>Fitness Goal</Label>
                  <Select
                    value={formData.fitnessGoal}
                    onValueChange={(v) => handleInputChange("fitnessGoal", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weight-loss">Weight Loss</SelectItem>
                      <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                      <SelectItem value="endurance">Endurance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Fitness Level</Label>
                  <Select
                    value={formData.fitnessLevel}
                    onValueChange={(v) => handleInputChange("fitnessLevel", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className=" flex gap-3 mt-8">
                  <Button
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="hover:cursor-pointer flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    disabled={!isStep2Complete}
                    className="hover:cursor-pointer flex-1 gradient-primary text-white"
                  >
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-foreground mb-6">
                  Logistics
                </h2>
                <div className="space-y-2">
                  <Label>Workout Location</Label>
                  <Select
                    value={formData.workoutLocation}
                    onValueChange={(v) =>
                      handleInputChange("workoutLocation", v)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home">Home</SelectItem>
                      <SelectItem value="gym">Gym</SelectItem>
                      <SelectItem value="outdoor">Outdoor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Dietary Preference</Label>
                  <Select
                    value={formData.dietaryPreference}
                    onValueChange={(v) =>
                      handleInputChange("dietaryPreference", v)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="veg">Vegetarian</SelectItem>
                      <SelectItem value="non-veg">Non-Vegetarian</SelectItem>
                      <SelectItem value="vegan">Vegan</SelectItem>
                      <SelectItem value="keto">Keto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-3 mt-8">
                  <Button
                    onClick={() => setStep(2)}
                    variant="outline"
                    className="hover:cursor-pointer flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(4)}
                    disabled={!isStep3Complete}
                    className="hover:cursor-pointer flex-1 hover:opacity-90 gradient-primary text-white"
                  >
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-foreground mb-6">
                  Health & Wellness (Optional)
                </h2>
                <div className="space-y-2">
                  <Label>Medical History / Injuries</Label>
                  <Textarea
                    placeholder="E.g., Lower back pain..."
                    value={formData.medicalHistory}
                    onChange={(e) =>
                      handleInputChange("medicalHistory", e.target.value)
                    }
                    className="bg-white/50 dark:bg-black/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Stress Level</Label>
                  <Select
                    value={formData.stressLevel}
                    onValueChange={(v) => handleInputChange("stressLevel", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-3 mt-8">
                  <Button
                    onClick={() => setStep(3)}
                    variant="outline"
                    className="hover:cursor-pointer flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="hover:cursor-pointer flex-1 gradient-primary hover:opacity-90 text-white"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Generating...
                      </div>
                    ) : (
                      "Generate Plan"
                    )}
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </Card>
    </div>
  );
}
