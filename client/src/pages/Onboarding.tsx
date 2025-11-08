import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Eye, Mic, Vibrate, Accessibility, Heart } from "lucide-react";
import type { InsertAccessibilityPreferences } from "@shared/schema";

const accessibilityOptions = [
  {
    id: "useScreenReader",
    icon: Eye,
    title: "I use a screen reader",
    description: "Optimize interface for screen reading software",
  },
  {
    id: "useVoiceCommands",
    icon: Mic,
    title: "I prefer voice commands",
    description: "Enable hands-free control with voice",
  },
  {
    id: "useHapticFeedback",
    icon: Vibrate,
    title: "I need haptic feedback",
    description: "Get vibration alerts for important events",
  },
  {
    id: "useHighContrast",
    icon: Accessibility,
    title: "I need high contrast",
    description: "Increase visual contrast for better readability",
  },
  {
    id: "reducedMotion",
    icon: Accessibility,
    title: "I get overwhelmed by motion",
    description: "Reduce animations and transitions",
  },
  {
    id: "largeText",
    icon: Accessibility,
    title: "I prefer larger text",
    description: "Increase font size for better readability",
  },
];

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [selectedOptions, setSelectedOptions] = useState<Set<string>>(new Set());

  const savePreferences = useMutation({
    mutationFn: async (prefs: InsertAccessibilityPreferences) => {
      return await apiRequest("PUT", "/api/accessibility", prefs);
    },
    onSuccess: () => {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("onboardingComplete", "true");
      }
      setLocation("/");
    },
  });

  const handleToggle = (optionId: string) => {
    const newSet = new Set(selectedOptions);
    if (newSet.has(optionId)) {
      newSet.delete(optionId);
    } else {
      newSet.add(optionId);
    }
    setSelectedOptions(newSet);
  };

  const handleComplete = () => {
    const preferences: InsertAccessibilityPreferences = {
      useScreenReader: selectedOptions.has("useScreenReader"),
      useVoiceCommands: selectedOptions.has("useVoiceCommands"),
      useHighContrast: selectedOptions.has("useHighContrast"),
      useHapticFeedback: selectedOptions.has("useHapticFeedback"),
      reducedMotion: selectedOptions.has("reducedMotion"),
      largeText: selectedOptions.has("largeText"),
    };

    savePreferences.mutate(preferences);
  };

  const handleSkip = () => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("onboardingComplete", "true");
    }
    setLocation("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-primary/5 to-health-calm/10 relative overflow-hidden">
      {/* Floral background elements */}
      <div className="absolute top-10 left-10 w-40 h-40 opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
          <circle cx="50" cy="30" r="12" fill="currentColor"/>
          <circle cx="30" cy="50" r="12" fill="currentColor"/>
          <circle cx="70" cy="50" r="12" fill="currentColor"/>
          <circle cx="50" cy="70" r="12" fill="currentColor"/>
          <circle cx="50" cy="50" r="15" fill="currentColor" opacity="0.7"/>
        </svg>
      </div>
      <div className="absolute bottom-10 right-10 w-48 h-48 opacity-5 pointer-events-none">
        <svg viewBox="0 0 120 120" className="w-full h-full text-accent">
          <ellipse cx="60" cy="30" rx="18" ry="28" fill="currentColor"/>
          <ellipse cx="90" cy="60" rx="18" ry="28" fill="currentColor" transform="rotate(60 60 60)"/>
          <ellipse cx="90" cy="60" rx="18" ry="28" fill="currentColor" transform="rotate(120 60 60)"/>
          <ellipse cx="60" cy="90" rx="18" ry="28" fill="currentColor"/>
          <ellipse cx="30" cy="60" rx="18" ry="28" fill="currentColor" transform="rotate(-60 60 60)"/>
          <ellipse cx="30" cy="60" rx="18" ry="28" fill="currentColor" transform="rotate(-120 60 60)"/>
          <circle cx="60" cy="60" r="20" fill="currentColor" opacity="0.6"/>
        </svg>
      </div>
      <div className="max-w-2xl w-full space-y-8 animate-fade-in relative z-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Heart className="h-10 w-10 text-primary" aria-hidden="true" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground">Welcome to Healie AI</h1>
          <p className="text-lg text-muted-foreground">
            Your compassionate health companion
          </p>
        </div>

        {/* Accessibility Preferences */}
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold">Customize your experience</h2>
              <p className="text-muted-foreground">
                Select all options that apply to you. You can change these later in settings.
              </p>
            </div>

            <div className="space-y-3" role="group" aria-label="Accessibility preferences">
              {accessibilityOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedOptions.has(option.id);

                return (
                  <Card
                    key={option.id}
                    className={`cursor-pointer transition-all hover-elevate ${
                      isSelected ? "ring-2 ring-primary bg-primary/5" : ""
                    }`}
                    onClick={() => handleToggle(option.id)}
                    data-testid={`option-${option.id}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 pt-1">
                          <Checkbox
                            id={option.id}
                            checked={isSelected}
                            onCheckedChange={() => handleToggle(option.id)}
                            onClick={(e) => e.stopPropagation()}
                            data-testid={`checkbox-${option.id}`}
                            aria-label={option.title}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                            <Label
                              htmlFor={option.id}
                              className="text-base font-medium cursor-pointer"
                            >
                              {option.title}
                            </Label>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {option.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="pt-4 space-y-3">
              <Button
                size="lg"
                className="w-full"
                onClick={handleComplete}
                disabled={savePreferences.isPending}
                data-testid="button-complete-onboarding"
              >
                {savePreferences.isPending ? "Saving..." : "Continue to Healie AI"}
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="w-full"
                onClick={handleSkip}
                data-testid="button-skip-onboarding"
              >
                Skip for now
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Voice Prompt */}
        <p className="text-center text-sm text-muted-foreground" aria-live="polite">
          Tap or say the number of your choice
        </p>
      </div>
    </div>
  );
}
