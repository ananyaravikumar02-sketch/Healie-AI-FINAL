import { useEffect, useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BottomNav } from "@/components/BottomNav";
import { VoiceCommandButton } from "@/components/VoiceCommandButton";
import Home from "@/pages/Home";
import Monitor from "@/pages/Monitor";
import Comfort from "@/pages/Comfort";
import Journal from "@/pages/Journal";
import Profile from "@/pages/Profile";
import Onboarding from "@/pages/Onboarding";
import NotFound from "@/pages/not-found";
import { useLocation } from "wouter";

function Router() {
  const [location, setLocation] = useLocation();

  const handleVoiceCommand = (command: string) => {
    // Broadcast voice command to active page via custom event
    window.dispatchEvent(new CustomEvent('voiceCommand', { detail: { command } }));
    
    // Navigation commands (always work globally)
    if (command.includes("go to home") || command.includes("home page")) {
      setLocation("/");
    } else if (command.includes("go to comfort") || command.includes("open comfort")) {
      setLocation("/comfort");
    } else if (command.includes("go to journal") || command.includes("open journal")) {
      setLocation("/journal");
    } else if (command.includes("go to profile") || command.includes("open profile") || command.includes("open settings")) {
      setLocation("/profile");
    } else if (command.includes("go to monitor") || command.includes("open monitor")) {
      setLocation("/monitor");
    }
  };

  return (
    <>
      <Switch>
        <Route path="/onboarding" component={Onboarding} />
        <Route path="/" component={Home} />
        <Route path="/monitor" component={Monitor} />
        <Route path="/comfort" component={Comfort} />
        <Route path="/journal" component={Journal} />
        <Route path="/profile" component={Profile} />
        <Route component={NotFound} />
      </Switch>

      {/* Voice Command Button - only show on main pages */}
      {location !== "/onboarding" && (
        <VoiceCommandButton
          onCommand={handleVoiceCommand}
          className="fixed bottom-20 right-4 z-50 shadow-lg"
        />
      )}

      {/* Bottom Navigation - hide on onboarding */}
      {location !== "/onboarding" && <BottomNav />}
    </>
  );
}

function App() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Check if onboarding is complete
    if (typeof window !== "undefined") {
      const onboardingComplete = localStorage.getItem("onboardingComplete");
      const currentPath = window.location.pathname;

      if (!onboardingComplete && currentPath !== "/onboarding") {
        setLocation("/onboarding");
      }

      // Initialize theme from localStorage
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else if (savedTheme === "light") {
        document.documentElement.classList.remove("dark");
      } else {
        // Default to system preference
        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
          document.documentElement.classList.add("dark");
        }
      }
    }
  }, [setLocation]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
