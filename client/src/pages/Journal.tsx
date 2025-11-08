import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, X, Frown, Meh, Minus, Smile, Laugh, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { MoodEntry, InsertMoodEntry } from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const moodOptions = [
  { level: 1, icon: Frown, label: "Very Sad", color: "text-destructive" },
  { level: 2, icon: Meh, label: "Sad", color: "text-health-elevated" },
  { level: 3, icon: Minus, label: "Neutral", color: "text-muted-foreground" },
  { level: 4, icon: Smile, label: "Happy", color: "text-health-normal" },
  { level: 5, icon: Laugh, label: "Very Happy", color: "text-primary" },
];

export default function Journal() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: moodEntries = [], isLoading } = useQuery<MoodEntry[]>({
    queryKey: ["/api/moods"],
  });

  const createMoodEntry = useMutation({
    mutationFn: async (entry: InsertMoodEntry) => {
      return await apiRequest("POST", "/api/moods", entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/moods"] });
      setIsDialogOpen(false);
      setSelectedMood(null);
      setNote("");
      toast({
        title: "Mood logged",
        description: "Your mood entry has been saved",
      });
    },
  });

  const handleSubmit = () => {
    if (selectedMood === null) {
      toast({
        title: "Select a mood",
        description: "Please select how you're feeling",
        variant: "destructive",
      });
      return;
    }

    createMoodEntry.mutate({
      moodLevel: selectedMood,
      note: note.trim() || null,
    });
  };

  // Voice command handler
  useEffect(() => {
    const handleVoiceCommand = (event: Event) => {
      const customEvent = event as CustomEvent;
      const command = customEvent.detail.command.toLowerCase();
      
      // Mood selection via voice
      if (command.includes("very sad") || command.includes("terrible")) {
        setSelectedMood(1);
        setIsDialogOpen(true);
      } else if (command.includes("sad") && !command.includes("very")) {
        setSelectedMood(2);
        setIsDialogOpen(true);
      } else if (command.includes("neutral") || command.includes("okay")) {
        setSelectedMood(3);
        setIsDialogOpen(true);
      } else if (command.includes("happy") && !command.includes("very")) {
        setSelectedMood(4);
        setIsDialogOpen(true);
      } else if (command.includes("very happy") || command.includes("great") || command.includes("wonderful")) {
        setSelectedMood(5);
        setIsDialogOpen(true);
      } else if (command.includes("log mood") || command.includes("add mood") || command.includes("record mood")) {
        setIsDialogOpen(true);
      } else if (command.includes("submit") || command.includes("save mood")) {
        if (selectedMood !== null) {
          handleSubmit();
        }
      } else if (command.includes("cancel") || command.includes("close")) {
        setIsDialogOpen(false);
        setSelectedMood(null);
        setNote("");
      }
    };
    
    window.addEventListener('voiceCommand', handleVoiceCommand);
    return () => window.removeEventListener('voiceCommand', handleVoiceCommand);
  }, [selectedMood, note]);

  const formatDate = (timestamp: string | Date) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return `Today, ${date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday, ${date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    } else {
      return date.toLocaleDateString([], {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
  };

  return (
    <div className="pb-24 px-4 pt-6 max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">Mood Journal</h1>
          <p className="text-base text-muted-foreground">Track your emotional well-being</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="icon" className="rounded-full h-12 w-12" data-testid="button-add-mood">
              <Plus className="h-6 w-6" aria-hidden="true" />
              <span className="sr-only">Add new mood entry</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md" aria-describedby="mood-dialog-description">
            <DialogHeader>
              <DialogTitle>How are you feeling?</DialogTitle>
            </DialogHeader>
            <div id="mood-dialog-description" className="space-y-6">
              {/* Mood Selector */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Select your mood</label>
                <div className="flex justify-between gap-2">
                  {moodOptions.map((mood) => {
                    const Icon = mood.icon;
                    return (
                      <button
                        key={mood.level}
                        onClick={() => setSelectedMood(mood.level)}
                        className={`flex flex-col items-center justify-center w-14 h-14 rounded-lg transition-all ${
                          selectedMood === mood.level
                            ? "scale-110 bg-primary/20 ring-2 ring-primary"
                            : "hover-elevate active-elevate-2 bg-muted"
                        }`}
                        data-testid={`button-mood-${mood.level}`}
                        aria-label={mood.label}
                        aria-pressed={selectedMood === mood.level}
                      >
                        <Icon className={`h-7 w-7 ${mood.color}`} />
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground px-1">
                  <span>Very Sad</span>
                  <span>Very Happy</span>
                </div>
              </div>

              {/* Note Input */}
              <div className="space-y-2">
                <label htmlFor="mood-note" className="text-sm font-medium">
                  Add a note (optional)
                </label>
                <Textarea
                  id="mood-note"
                  placeholder="What's on your mind?"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="min-h-24 resize-none"
                  data-testid="input-mood-note"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setIsDialogOpen(false);
                    setSelectedMood(null);
                    setNote("");
                  }}
                  data-testid="button-cancel-mood"
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1"
                  onClick={handleSubmit}
                  disabled={selectedMood === null || createMoodEntry.isPending}
                  data-testid="button-save-mood"
                >
                  {createMoodEntry.isPending ? "Saving..." : "Save Entry"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Mood Entries Timeline */}
      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-muted rounded-full" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-1/4" />
                    <div className="h-3 bg-muted rounded w-3/4" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : moodEntries.length === 0 ? (
        <Card className="p-12 text-center">
          <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-xl font-semibold mb-2">No entries yet</h3>
          <p className="text-muted-foreground mb-6">
            Start tracking your mood to see patterns and insights
          </p>
          <Button onClick={() => setIsDialogOpen(true)} data-testid="button-first-entry">
            Log Your First Mood
          </Button>
        </Card>
      ) : (
        <div className="space-y-4" data-testid="list-mood-entries">
          {moodEntries.map((entry) => {
            const mood = moodOptions.find((m) => m.level === entry.moodLevel);
            const Icon = mood?.icon || Smile;
            return (
              <Card
                key={entry.id}
                className="hover-elevate transition-all"
                data-testid={`card-mood-${entry.id}`}
              >
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                        <Icon className={`h-7 w-7 ${mood?.color}`} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <h3 className="font-semibold text-base">{mood?.label}</h3>
                        <time className="text-sm text-muted-foreground whitespace-nowrap">
                          {formatDate(entry.timestamp)}
                        </time>
                      </div>
                      {entry.note && (
                        <p className="text-sm text-muted-foreground mt-2 break-words">
                          {entry.note}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
