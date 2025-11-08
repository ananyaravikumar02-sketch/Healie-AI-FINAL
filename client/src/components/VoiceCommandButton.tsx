import { useState, useEffect } from "react";
import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface VoiceCommandButtonProps {
  onCommand?: (command: string) => void;
  className?: string;
}

export function VoiceCommandButton({ onCommand, className = "" }: VoiceCommandButtonProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check if Web Speech API is supported
    setIsSupported('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
  }, []);

  const startListening = () => {
    if (!isSupported) {
      toast({
        title: "Voice commands not supported",
        description: "Your browser doesn't support voice commands.",
        variant: "destructive",
      });
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      toast({
        title: "Listening...",
        description: "Speak your command now",
      });
    };

    recognition.onresult = (event: any) => {
      const command = event.results[0][0].transcript.toLowerCase();
      onCommand?.(command);
      
      toast({
        title: "Command received",
        description: `"${command}"`,
      });
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      toast({
        title: "Error",
        description: "Could not recognize speech. Please try again.",
        variant: "destructive",
      });
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch (error) {
      console.error('Failed to start recognition:', error);
      setIsListening(false);
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <Button
      size="icon"
      variant={isListening ? "default" : "outline"}
      onClick={startListening}
      disabled={isListening}
      className={`${className} ${isListening ? 'bg-primary' : 'bg-accent/80 backdrop-blur-sm border-accent-foreground/20'} rounded-full h-14 w-14`}
      data-testid="button-voice-command"
      aria-label={isListening ? "Listening for voice command" : "Activate voice command"}
    >
      {isListening ? (
        <MicOff className="h-6 w-6 animate-pulse" aria-hidden="true" />
      ) : (
        <Mic className="h-6 w-6" aria-hidden="true" />
      )}
    </Button>
  );
}
