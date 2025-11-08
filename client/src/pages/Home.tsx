import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Activity, TrendingUp, AlertCircle, Frown, Meh, Minus, Smile, Laugh } from "lucide-react";
import { useLocation } from "wouter";
import type { HeartRateReading, MoodEntry } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();

  const { data: recentReadings = [] } = useQuery<HeartRateReading[]>({
    queryKey: ["/api/heart-rate"],
  });

  const { data: recentMoods = [] } = useQuery<MoodEntry[]>({
    queryKey: ["/api/moods"],
  });

  const latestReading = recentReadings[0];
  const averageBpm = recentReadings.length > 0
    ? Math.round(recentReadings.slice(0, 10).reduce((sum, r) => sum + r.bpm, 0) / Math.min(recentReadings.length, 10))
    : null;

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "normal":
        return "text-health-normal";
      case "elevated":
        return "text-health-elevated";
      case "alert":
        return "text-health-alert";
      default:
        return "text-muted-foreground";
    }
  };

  const getStatusBg = (status?: string) => {
    switch (status) {
      case "normal":
        return "bg-health-normal/10";
      case "elevated":
        return "bg-health-elevated/10";
      case "alert":
        return "bg-health-alert/10";
      default:
        return "bg-muted";
    }
  };

  const moodIcons = [
    { icon: "frown", color: "text-destructive" },
    { icon: "meh", color: "text-health-elevated" },
    { icon: "minus", color: "text-muted-foreground" },
    { icon: "smile", color: "text-health-normal" },
    { icon: "laugh", color: "text-primary" },
  ];

  const getMoodIcon = (level: number) => {
    const mood = moodIcons[level - 1];
    const iconClasses = `h-8 w-8 ${mood.color}`;
    
    switch (mood.icon) {
      case "frown":
        return <Frown className={iconClasses} />;
      case "meh":
        return <Meh className={iconClasses} />;
      case "minus":
        return <Minus className={iconClasses} />;
      case "smile":
        return <Smile className={iconClasses} />;
      case "laugh":
        return <Laugh className={iconClasses} />;
      default:
        return <Smile className={iconClasses} />;
    }
  };

  return (
    <div className="pb-24 px-4 pt-6 max-w-2xl mx-auto space-y-6 animate-fade-in relative">
      {/* Decorative floral elements */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
          <circle cx="50" cy="20" r="8" fill="currentColor" opacity="0.6"/>
          <circle cx="35" cy="35" r="8" fill="currentColor" opacity="0.5"/>
          <circle cx="65" cy="35" r="8" fill="currentColor" opacity="0.5"/>
          <circle cx="50" cy="50" r="12" fill="currentColor" opacity="0.7"/>
          <circle cx="25" cy="55" r="6" fill="currentColor" opacity="0.4"/>
          <circle cx="75" cy="55" r="6" fill="currentColor" opacity="0.4"/>
        </svg>
      </div>
      
      <div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          Welcome to Healie AI
        </h1>
        <p className="text-base text-muted-foreground">
          Your compassionate health companion
        </p>
      </div>

      {/* Heart Rate Card */}
      <Card className="overflow-hidden relative" data-testid="card-heart-rate">
        {/* Floral corner accent */}
        <div className="absolute top-0 right-0 w-16 h-16 opacity-5 pointer-events-none">
          <svg viewBox="0 0 50 50" className="w-full h-full text-health-normal">
            <circle cx="40" cy="10" r="6" fill="currentColor"/>
            <circle cx="30" cy="20" r="5" fill="currentColor"/>
            <circle cx="20" cy="30" r="4" fill="currentColor"/>
          </svg>
        </div>
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
          <CardTitle className="text-lg font-semibold">Heart Rate</CardTitle>
          <Activity className="h-5 w-5 text-primary" aria-hidden="true" />
        </CardHeader>
        <CardContent className="space-y-4">
          {latestReading ? (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`text-6xl font-bold ${getStatusColor(latestReading.status)}`}
                      aria-label={`${latestReading.bpm} beats per minute`}
                    >
                      {latestReading.bpm}
                    </span>
                    <span className="text-xl text-muted-foreground">BPM</span>
                  </div>
                  <div
                    className={`inline-flex items-center gap-1 mt-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusBg(
                      latestReading.status
                    )} ${getStatusColor(latestReading.status)}`}
                  >
                    <Heart className="h-4 w-4" aria-hidden="true" />
                    {latestReading.status.charAt(0).toUpperCase() + latestReading.status.slice(1)}
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Last reading: {new Date(latestReading.timestamp).toLocaleTimeString()}
              </p>
            </>
          ) : (
            <div className="text-center py-8">
              <Heart className="h-12 w-12 mx-auto mb-3 text-muted-foreground" aria-hidden="true" />
              <p className="text-muted-foreground mb-4">No readings yet</p>
              <Button
                onClick={() => setLocation("/monitor")}
                data-testid="button-start-first-reading"
              >
                Take Your First Reading
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats Grid */}
      {latestReading && (
        <div className="grid grid-cols-2 gap-4">
          <Card data-testid="card-avg-bpm">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg BPM</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" aria-label={`Average ${averageBpm} beats per minute`}>
                {averageBpm}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Last 10 readings</p>
            </CardContent>
          </Card>

          <Card data-testid="card-hrv">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">HRV</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {latestReading.hrv || "—"}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {latestReading.hrv ? "Milliseconds" : "Not measured"}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Mood Prompt Card */}
      <Card className="relative" data-testid="card-mood-prompt">
        {/* Petal decoration */}
        <div className="absolute bottom-0 left-0 w-20 h-20 opacity-5 pointer-events-none">
          <svg viewBox="0 0 50 50" className="w-full h-full text-accent">
            <ellipse cx="25" cy="40" rx="8" ry="12" fill="currentColor" transform="rotate(-30 25 40)"/>
            <ellipse cx="25" cy="40" rx="8" ry="12" fill="currentColor" transform="rotate(30 25 40)"/>
            <circle cx="25" cy="40" r="5" fill="currentColor"/>
          </svg>
        </div>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">How are you feeling?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentMoods.length > 0 && (
            <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-md">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                {getMoodIcon(recentMoods[0].moodLevel)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Last entry</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(recentMoods[0].timestamp).toLocaleDateString()}
                </p>
              </div>
            </div>
          )}
          <Button
            className="w-full"
            onClick={() => setLocation("/journal")}
            data-testid="button-log-mood"
          >
            Log Your Mood
          </Button>
        </CardContent>
      </Card>

      {/* Emergency Access */}
      <Card className="border-destructive/50" data-testid="card-emergency">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              <AlertCircle className="h-10 w-10 text-destructive" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-base mb-1">Need immediate support?</h3>
              <p className="text-sm text-muted-foreground">
                Access calming exercises and emergency contacts
              </p>
            </div>
          </div>
          <Button
            variant="destructive"
            className="w-full mt-4"
            size="lg"
            onClick={() => setLocation("/comfort")}
            data-testid="button-emergency-comfort"
          >
            Open Comfort Mode
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
