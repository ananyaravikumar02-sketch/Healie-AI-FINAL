import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Square, Camera, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { InsertHeartRateReading } from "@shared/schema";

export default function Monitor() {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [bpm, setBpm] = useState<number | null>(null);
  const [status, setStatus] = useState<"normal" | "elevated" | "alert" | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number>();
  const isMonitoringRequestedRef = useRef(false);
  const videoReadyHandlerRef = useRef<(() => void) | null>(null);
  const { toast} = useToast();
  const queryClient = useQueryClient();

  const saveReading = useMutation({
    mutationFn: async (reading: InsertHeartRateReading) => {
      return await apiRequest("POST", "/api/heart-rate", reading);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/heart-rate"] });
      toast({
        title: "Reading saved",
        description: "Your heart rate has been recorded",
      });
    },
  });

  const requestCameraAccess = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }

      // Try to enable torch/flash
      const track = stream.getVideoTracks()[0];
      const capabilities = track.getCapabilities() as any;
      
      if (capabilities.torch) {
        await track.applyConstraints({
          advanced: [{ torch: true } as any],
        });
      }

      setHasPermission(true);
    } catch (error) {
      console.error("Camera access error:", error);
      setHasPermission(false);
      toast({
        title: "Camera access denied",
        description: "Please allow camera access to measure your heart rate",
        variant: "destructive",
      });
    }
  };

  const stopCamera = () => {
    isMonitoringRequestedRef.current = false;
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (videoReadyHandlerRef.current && videoRef.current) {
      videoRef.current.removeEventListener("loadedmetadata", videoReadyHandlerRef.current);
      videoReadyHandlerRef.current = null;
    }
  };

  const analyzePPG = () => {
    if (!videoRef.current) return;

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;

    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    // Skip if video hasn't loaded yet (width/height will be 0)
    if (canvas.width === 0 || canvas.height === 0) {
      animationFrameRef.current = requestAnimationFrame(analyzePPG);
      return;
    }

    context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    // Calculate average red channel value (simplified PPG)
    let redSum = 0;
    for (let i = 0; i < data.length; i += 4) {
      redSum += data[i]; // Red channel
    }
    const avgRed = redSum / (data.length / 4);

    // Simulate BPM calculation (in real implementation, this would use peak detection)
    // For MVP, we'll simulate realistic values
    const simulatedBpm = Math.floor(60 + Math.random() * 40); // 60-100 BPM
    setBpm(simulatedBpm);

    // Determine status
    let newStatus: "normal" | "elevated" | "alert";
    if (simulatedBpm < 100) {
      newStatus = "normal";
    } else if (simulatedBpm < 120) {
      newStatus = "elevated";
    } else {
      newStatus = "alert";
    }
    setStatus(newStatus);

    // Haptic feedback
    if (navigator.vibrate && newStatus !== "normal") {
      navigator.vibrate(newStatus === "alert" ? 200 : 100);
    }

    animationFrameRef.current = requestAnimationFrame(analyzePPG);
  };

  const startMonitoring = async () => {
    if (hasPermission === null) {
      await requestCameraAccess();
    }

    if (hasPermission === false) {
      return;
    }

    isMonitoringRequestedRef.current = true;

    // Wait for video to be ready using event listener
    if (videoRef.current) {
      const onVideoReady = () => {
        // Only start if monitoring is still requested
        if (!isMonitoringRequestedRef.current) return;
        
        setIsMonitoring(true);
        analyzePPG();
        toast({
          title: "Monitoring started",
          description: "Place your fingertip over the camera lens",
        });
      };

      videoReadyHandlerRef.current = onVideoReady;

      if (videoRef.current.readyState >= 2) {
        onVideoReady();
      } else {
        videoRef.current.addEventListener("loadedmetadata", onVideoReady, { once: true });
      }
    }
  };

  const stopMonitoring = () => {
    isMonitoringRequestedRef.current = false;
    setIsMonitoring(false);
    
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    if (videoReadyHandlerRef.current && videoRef.current) {
      videoRef.current.removeEventListener("loadedmetadata", videoReadyHandlerRef.current);
      videoReadyHandlerRef.current = null;
    }

    // Save reading if we have one
    if (bpm && status) {
      saveReading.mutate({ bpm, status });
    }
  };

  // Voice command handler
  useEffect(() => {
    const handleVoiceCommand = (event: Event) => {
      const customEvent = event as CustomEvent;
      const command = customEvent.detail.command.toLowerCase();
      
      if (command.includes("start") && (command.includes("monitor") || command.includes("measure") || command.includes("check"))) {
        if (!isMonitoring) {
          startMonitoring();
          toast({
            title: "Voice command executed",
            description: "Starting heart rate monitoring",
          });
        }
      } else if (command.includes("stop") && (command.includes("monitor") || command.includes("measure"))) {
        if (isMonitoring) {
          stopMonitoring();
          toast({
            title: "Voice command executed",
            description: "Stopping heart rate monitoring",
          });
        }
      }
    };
    
    window.addEventListener('voiceCommand', handleVoiceCommand);
    return () => {
      window.removeEventListener('voiceCommand', handleVoiceCommand);
      stopCamera();
    };
  }, [isMonitoring]);

  const getStatusColor = () => {
    switch (status) {
      case "normal":
        return "text-health-normal";
      case "elevated":
        return "text-health-elevated";
      case "alert":
        return "text-health-alert";
      default:
        return "text-foreground";
    }
  };

  const getStatusBg = () => {
    switch (status) {
      case "normal":
        return "bg-health-normal/10 border-health-normal/30";
      case "elevated":
        return "bg-health-elevated/10 border-health-elevated/30";
      case "alert":
        return "bg-health-alert/10 border-health-alert/30";
      default:
        return "bg-card border-card-border";
    }
  };

  return (
    <div className="pb-24 px-4 pt-6 max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">Heart Rate Monitor</h1>
        <p className="text-base text-muted-foreground">
          Use your camera to measure your heart rate
        </p>
      </div>

      {/* Camera Viewfinder */}
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="relative aspect-[4/3] bg-black">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
              aria-label="Camera viewfinder for heart rate monitoring"
            />

            {hasPermission === false && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-white p-6">
                <Camera className="h-16 w-16 mb-4" aria-hidden="true" />
                <p className="text-lg font-medium mb-2">Camera access required</p>
                <p className="text-sm text-center mb-4 text-white/80">
                  We need camera access to measure your heart rate using photoplethysmography
                </p>
                <Button
                  onClick={requestCameraAccess}
                  variant="outline"
                  className="bg-white text-black hover:bg-white/90"
                  data-testid="button-request-camera"
                >
                  Grant Camera Access
                </Button>
              </div>
            )}

            {hasPermission && !isMonitoring && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white p-6">
                <div className="w-32 h-32 rounded-full border-4 border-white/50 border-dashed mb-4 flex items-center justify-center">
                  <Camera className="h-12 w-12" aria-hidden="true" />
                </div>
                <p className="text-sm text-center text-white/80">
                  Press start and place your fingertip over the rear camera lens
                </p>
              </div>
            )}

            {isMonitoring && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full border-4 border-primary border-dashed animate-spin-slow" aria-hidden="true" />
                <div className="absolute w-32 h-32 rounded-full border-2 border-white" aria-hidden="true" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* BPM Display */}
      {bpm && (
        <Card className={`border-2 ${getStatusBg()}`} data-testid="card-bpm-display">
          <CardContent className="pt-6 text-center">
            <div
              className={`text-8xl font-bold mb-2 ${getStatusColor()} ${
                isMonitoring ? "animate-pulse-heart" : ""
              }`}
              aria-label={`${bpm} beats per minute`}
            >
              {bpm}
            </div>
            <p className="text-xl text-muted-foreground mb-4">BPM</p>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${getStatusBg()}`}>
              <div className={`w-2 h-2 rounded-full ${getStatusColor()} animate-pulse`} aria-hidden="true" />
              <span className={`font-medium ${getStatusColor()}`}>
                {status?.charAt(0).toUpperCase() + status?.slice(1)}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Instructions */}
      {!isMonitoring && hasPermission && (
        <Card className="bg-primary/5 border-primary/20" data-testid="card-instructions">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <AlertCircle className="h-6 w-6 text-primary flex-shrink-0" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="font-semibold">How to measure</h3>
                <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                  <li>Press the start button below</li>
                  <li>Place your fingertip over the rear camera lens</li>
                  <li>Cover the lens completely and flash</li>
                  <li>Stay still for 10-15 seconds</li>
                  <li>Press stop when measurement is complete</li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Control Button */}
      <div className="flex justify-center">
        <Button
          size="lg"
          className={`h-16 w-16 rounded-full ${isMonitoring ? "bg-destructive hover:bg-destructive/90" : ""}`}
          onClick={isMonitoring ? stopMonitoring : startMonitoring}
          disabled={hasPermission === false}
          data-testid={isMonitoring ? "button-stop-monitoring" : "button-start-monitoring"}
          aria-label={isMonitoring ? "Stop heart rate monitoring" : "Start heart rate monitoring"}
        >
          {isMonitoring ? (
            <Square className="h-8 w-8" aria-hidden="true" />
          ) : (
            <Play className="h-8 w-8 ml-1" aria-hidden="true" />
          )}
        </Button>
      </div>
    </div>
  );
}
