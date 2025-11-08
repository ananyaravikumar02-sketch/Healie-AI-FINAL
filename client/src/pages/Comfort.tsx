import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, MapPin, X, Heart } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { EmergencyContact } from "@shared/schema";

const affirmations = [
  "You are safe. This moment will pass.",
  "Breathe with me. You're doing great.",
  "You are stronger than you know.",
  "This feeling is temporary. You will be okay.",
  "You are not alone. Help is here for you.",
  "Take it one breath at a time.",
  "You've overcome challenges before. You can do this.",
  "Your feelings are valid. Be gentle with yourself.",
];

export default function Comfort() {
  const [isActive, setIsActive] = useState(false);
  const [currentAffirmation, setCurrentAffirmation] = useState(0);
  const [breathPhase, setBreathPhase] = useState<"in" | "hold" | "out">("in");
  const [breathProgress, setBreathProgress] = useState(0);

  const { data: emergencyContacts = [] } = useQuery<EmergencyContact[]>({
    queryKey: ["/api/emergency-contacts"],
  });

  // Breathing pattern: 4-7-8 technique
  useEffect(() => {
    if (!isActive) return;

    const phases = [
      { name: "in" as const, duration: 4000 },
      { name: "hold" as const, duration: 7000 },
      { name: "out" as const, duration: 8000 },
    ];

    let phaseIndex = 0;
    let startTime = Date.now();

    const updateBreath = () => {
      const elapsed = Date.now() - startTime;
      const currentPhase = phases[phaseIndex];
      const progress = Math.min((elapsed / currentPhase.duration) * 100, 100);

      setBreathProgress(progress);
      setBreathPhase(currentPhase.name);

      if (elapsed >= currentPhase.duration) {
        phaseIndex = (phaseIndex + 1) % phases.length;
        startTime = Date.now();
        
        // Change affirmation every cycle
        if (phaseIndex === 0) {
          setCurrentAffirmation((prev) => (prev + 1) % affirmations.length);
        }
      }
    };

    const interval = setInterval(updateBreath, 50);
    return () => clearInterval(interval);
  }, [isActive]);

  // Haptic feedback on activation
  useEffect(() => {
    if (isActive && navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
  }, [isActive]);

  // Voice command handler
  useEffect(() => {
    const handleVoiceCommand = (event: Event) => {
      const customEvent = event as CustomEvent;
      const command = customEvent.detail.command.toLowerCase();
      
      if (command.includes("activate") || command.includes("start") || command.includes("help") || command.includes("calm me") || command.includes("breathe")) {
        if (!isActive) {
          setIsActive(true);
        }
      } else if (command.includes("stop") || command.includes("exit") || command.includes("close")) {
        if (isActive) {
          setIsActive(false);
        }
      } else if (command.includes("call") && emergencyContacts.length > 0) {
        handleCall(emergencyContacts[0].phone);
      }
    };
    
    window.addEventListener('voiceCommand', handleVoiceCommand);
    return () => window.removeEventListener('voiceCommand', handleVoiceCommand);
  }, [isActive, emergencyContacts]);

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleShareLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const message = `I need support. My location: https://maps.google.com/?q=${latitude},${longitude}`;
          
          if (emergencyContacts.length > 0) {
            // In real app, this would send SMS
            window.location.href = `sms:${emergencyContacts[0].phone}?body=${encodeURIComponent(message)}`;
          }
        },
        (error) => {
          console.error("Location error:", error);
        }
      );
    }
  };

  const getBreathScale = () => {
    const baseScale = 0.8;
    const maxScale = 1.2;
    const scale = baseScale + ((maxScale - baseScale) * breathProgress) / 100;

    if (breathPhase === "out") {
      return baseScale + ((maxScale - baseScale) * (100 - breathProgress)) / 100;
    }
    if (breathPhase === "hold") {
      return maxScale;
    }
    return scale;
  };

  const getBreathOpacity = () => {
    if (breathPhase === "out") {
      return 0.6 + (0.4 * (100 - breathProgress)) / 100;
    }
    return 0.6 + (0.4 * breathProgress) / 100;
  };

  if (isActive) {
    return (
      <div className="fixed inset-0 z-50 bg-gradient-to-br from-health-calm via-primary/20 to-health-calm animate-fade-in relative overflow-hidden">
        {/* Floral watercolor patterns at edges */}
        <div className="absolute top-0 left-0 w-64 h-64 opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full text-white">
            <circle cx="60" cy="60" r="30" fill="currentColor" opacity="0.3"/>
            <circle cx="40" cy="90" r="25" fill="currentColor" opacity="0.25"/>
            <circle cx="80" cy="90" r="25" fill="currentColor" opacity="0.25"/>
            <circle cx="60" cy="120" r="20" fill="currentColor" opacity="0.2"/>
            <circle cx="100" cy="60" r="20" fill="currentColor" opacity="0.2"/>
            <circle cx="20" cy="60" r="20" fill="currentColor" opacity="0.2"/>
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 w-64 h-64 opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full text-white">
            <circle cx="140" cy="140" r="30" fill="currentColor" opacity="0.3"/>
            <circle cx="120" cy="110" r="25" fill="currentColor" opacity="0.25"/>
            <circle cx="160" cy="110" r="25" fill="currentColor" opacity="0.25"/>
            <circle cx="140" cy="80" r="20" fill="currentColor" opacity="0.2"/>
            <circle cx="100" cy="140" r="20" fill="currentColor" opacity="0.2"/>
            <circle cx="180" cy="140" r="20" fill="currentColor" opacity="0.2"/>
          </svg>
        </div>
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 text-white hover:bg-white/20"
          onClick={() => setIsActive(false)}
          data-testid="button-exit-comfort"
          aria-label="Exit comfort mode"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </Button>

        {/* Affirmation Text */}
        <div className="absolute top-1/4 left-0 right-0 text-center px-6 animate-fade-in">
          <p
            className="text-2xl font-medium text-white drop-shadow-lg"
            key={currentAffirmation}
            style={{ animation: "fade-in 1s ease-out" }}
          >
            {affirmations[currentAffirmation]}
          </p>
        </div>

        {/* Breathing Circle - Blooming Flower Design */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div
            className="relative w-64 h-64 flex items-center justify-center transition-all duration-300 ease-in-out"
            style={{
              transform: `scale(${getBreathScale()})`,
              opacity: getBreathOpacity(),
            }}
            aria-live="polite"
            aria-label={`Breathe ${breathPhase}: ${breathPhase === "in" ? "Inhale" : breathPhase === "hold" ? "Hold" : "Exhale"}`}
          >
            {/* Flower petals - blooming effect */}
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
              <ellipse cx="100" cy="60" rx="30" ry="50" fill="white" opacity="0.3" fillOpacity="0.3"/>
              <ellipse cx="140" cy="100" rx="30" ry="50" fill="white" opacity="0.3" fillOpacity="0.3" transform="rotate(60 100 100)"/>
              <ellipse cx="140" cy="100" rx="30" ry="50" fill="white" opacity="0.3" fillOpacity="0.3" transform="rotate(120 100 100)"/>
              <ellipse cx="100" cy="140" rx="30" ry="50" fill="white" opacity="0.3" fillOpacity="0.3"/>
              <ellipse cx="60" cy="100" rx="30" ry="50" fill="white" opacity="0.3" fillOpacity="0.3" transform="rotate(-60 100 100)"/>
              <ellipse cx="60" cy="100" rx="30" ry="50" fill="white" opacity="0.3" fillOpacity="0.3" transform="rotate(-120 100 100)"/>
              <circle cx="100" cy="100" r="45" fill="white" opacity="0.4" fillOpacity="0.4"/>
            </svg>
            <div className="relative text-center text-white z-10">
              <Heart className="h-12 w-12 mx-auto mb-2" aria-hidden="true" />
              <p className="text-lg font-medium capitalize">{breathPhase === "in" ? "Breathe In" : breathPhase === "hold" ? "Hold" : "Breathe Out"}</p>
            </div>
          </div>
        </div>

        {/* Breathing Instructions */}
        <div className="absolute bottom-48 left-0 right-0 text-center px-6">
          <p className="text-white/80 text-sm">
            Follow the circle • {breathPhase === "in" ? "4 seconds" : breathPhase === "hold" ? "7 seconds" : "8 seconds"}
          </p>
        </div>

        {/* Emergency Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-black/30 backdrop-blur-md space-y-3">
          {emergencyContacts.length > 0 && (
            <Button
              size="lg"
              className="w-full bg-white text-black hover:bg-white/90 h-12"
              onClick={() => handleCall(emergencyContacts[0].phone)}
              data-testid="button-call-emergency"
            >
              <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
              Call {emergencyContacts[0].name}
            </Button>
          )}

          <Button
            size="lg"
            variant="outline"
            className="w-full bg-white/10 text-white border-white/30 hover:bg-white/20 h-12"
            onClick={handleShareLocation}
            data-testid="button-share-location"
          >
            <MapPin className="mr-2 h-5 w-5" aria-hidden="true" />
            Share My Location
          </Button>

          <Button
            size="lg"
            variant="ghost"
            className="w-full text-white hover:bg-white/10 h-12"
            onClick={() => setIsActive(false)}
            data-testid="button-safety-tips"
          >
            View Safety Tips
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 px-4 pt-6 max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">Comfort Mode</h1>
        <p className="text-base text-muted-foreground">
          Calming exercises and emergency support
        </p>
      </div>

      {/* Activate Comfort Mode */}
      <Card className="p-8 text-center bg-gradient-to-br from-health-calm/10 to-primary/10 border-health-calm/30" data-testid="card-comfort-activation">
        <Heart className="h-16 w-16 mx-auto mb-4 text-health-calm" aria-hidden="true" />
        <h2 className="text-2xl font-semibold mb-3">Need support right now?</h2>
        <p className="text-muted-foreground mb-6">
          Start guided breathing exercises and access emergency contacts instantly
        </p>
        <Button
          size="lg"
          className="w-full max-w-xs mx-auto h-12 bg-health-calm hover:bg-health-calm/90"
          onClick={() => setIsActive(true)}
          data-testid="button-activate-comfort"
        >
          Start Comfort Mode
        </Button>
      </Card>

      {/* Emergency Contacts Preview */}
      {emergencyContacts.length > 0 && (
        <Card data-testid="card-emergency-contacts-preview">
          <div className="p-6">
            <h3 className="font-semibold mb-4">Your Emergency Contacts</h3>
            <div className="space-y-3">
              {emergencyContacts.slice(0, 3).map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-md"
                  data-testid={`contact-preview-${contact.id}`}
                >
                  <div>
                    <p className="font-medium">{contact.name}</p>
                    <p className="text-sm text-muted-foreground">{contact.relationship}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCall(contact.phone)}
                    data-testid={`button-call-contact-${contact.id}`}
                  >
                    <Phone className="h-4 w-4 mr-1" aria-hidden="true" />
                    Call
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Quick Tips */}
      <Card data-testid="card-comfort-tips">
        <div className="p-6">
          <h3 className="font-semibold mb-4">Comfort Techniques</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Try the 4-7-8 breathing technique: Breathe in for 4 seconds, hold for 7, breathe out for 8</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Ground yourself by naming 5 things you can see, 4 you can touch, 3 you can hear</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Place your hand on your heart and feel your heartbeat slowing down</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">•</span>
              <span>Remember: This feeling is temporary and you are safe</span>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
}
