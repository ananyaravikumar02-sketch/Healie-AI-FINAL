import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Phone,
  Plus,
  Trash2,
  Settings,
  Eye,
  Mic,
  Vibrate,
  Accessibility,
  Moon,
  Sun,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type {
  EmergencyContact,
  InsertEmergencyContact,
  AccessibilityPreferences,
  InsertAccessibilityPreferences,
} from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function Profile() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    relationship: "",
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: emergencyContacts = [] } = useQuery<EmergencyContact[]>({
    queryKey: ["/api/emergency-contacts"],
  });

  const { data: accessibilityPrefs } = useQuery<AccessibilityPreferences>({
    queryKey: ["/api/accessibility"],
  });

  const addContact = useMutation({
    mutationFn: async (contact: InsertEmergencyContact) => {
      return await apiRequest("POST", "/api/emergency-contacts", contact);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/emergency-contacts"] });
      setIsContactDialogOpen(false);
      setContactForm({ name: "", phone: "", relationship: "" });
      toast({
        title: "Contact added",
        description: "Emergency contact has been saved",
      });
    },
  });

  const deleteContact = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/emergency-contacts/${id}`, undefined);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/emergency-contacts"] });
      toast({
        title: "Contact removed",
        description: "Emergency contact has been deleted",
      });
    },
  });

  const updateAccessibility = useMutation({
    mutationFn: async (prefs: Partial<InsertAccessibilityPreferences>) => {
      return await apiRequest("PUT", "/api/accessibility", prefs);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/accessibility"] });
      toast({
        title: "Settings updated",
        description: "Your accessibility preferences have been saved",
      });
    },
  });

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    
    if (typeof document !== "undefined") {
      if (newMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      localStorage.setItem("theme", newMode ? "dark" : "light");
    }
  };

  // Voice command handler
  useEffect(() => {
    const handleVoiceCommand = (event: Event) => {
      const customEvent = event as CustomEvent;
      const command = customEvent.detail.command.toLowerCase();
      
      if (command.includes("dark mode") || command.includes("night mode")) {
        if (command.includes("enable") || command.includes("turn on") || command.includes("activate")) {
          if (!isDarkMode) {
            toggleDarkMode();
            toast({
              title: "Voice command executed",
              description: "Dark mode enabled",
            });
          }
        } else if (command.includes("disable") || command.includes("turn off") || command.includes("deactivate")) {
          if (isDarkMode) {
            toggleDarkMode();
            toast({
              title: "Voice command executed",
              description: "Dark mode disabled",
            });
          }
        } else {
          toggleDarkMode();
          toast({
            title: "Voice command executed",
            description: `Dark mode ${!isDarkMode ? 'enabled' : 'disabled'}`,
          });
        }
      } else if (command.includes("add contact") || command.includes("new contact")) {
        setIsContactDialogOpen(true);
      }
    };
    
    window.addEventListener('voiceCommand', handleVoiceCommand);
    return () => window.removeEventListener('voiceCommand', handleVoiceCommand);
  }, [isDarkMode]);

  const handleAddContact = () => {
    if (!contactForm.name || !contactForm.phone) {
      toast({
        title: "Missing information",
        description: "Please provide name and phone number",
        variant: "destructive",
      });
      return;
    }

    addContact.mutate({
      name: contactForm.name,
      phone: contactForm.phone,
      relationship: contactForm.relationship || null,
      isPrimary: emergencyContacts.length === 0,
    });
  };

  const handleAccessibilityToggle = (key: keyof InsertAccessibilityPreferences, value: boolean) => {
    updateAccessibility.mutate({ [key]: value });
  };

  return (
    <div className="pb-24 px-4 pt-6 max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">Profile & Settings</h1>
        <p className="text-base text-muted-foreground">Manage your preferences and contacts</p>
      </div>

      {/* Appearance */}
      <Card data-testid="card-appearance">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Settings className="h-5 w-5" aria-hidden="true" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="dark-mode" className="text-base">Dark Mode</Label>
              <p className="text-sm text-muted-foreground">
                Switch between light and dark themes
              </p>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleDarkMode}
              data-testid="button-toggle-dark-mode"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility Settings */}
      <Card data-testid="card-accessibility">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Accessibility className="h-5 w-5" aria-hidden="true" />
            Accessibility
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1 flex-1">
              <Label htmlFor="screen-reader" className="text-base flex items-center gap-2">
                <Eye className="h-4 w-4" aria-hidden="true" />
                Screen Reader Support
              </Label>
              <p className="text-sm text-muted-foreground">
                Optimize for screen readers
              </p>
            </div>
            <Switch
              id="screen-reader"
              checked={accessibilityPrefs?.useScreenReader || false}
              onCheckedChange={(checked) => handleAccessibilityToggle("useScreenReader", checked)}
              data-testid="switch-screen-reader"
              aria-label="Toggle screen reader support"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1 flex-1">
              <Label htmlFor="voice-commands" className="text-base flex items-center gap-2">
                <Mic className="h-4 w-4" aria-hidden="true" />
                Voice Commands
              </Label>
              <p className="text-sm text-muted-foreground">
                Enable voice control
              </p>
            </div>
            <Switch
              id="voice-commands"
              checked={accessibilityPrefs?.useVoiceCommands || false}
              onCheckedChange={(checked) => handleAccessibilityToggle("useVoiceCommands", checked)}
              data-testid="switch-voice-commands"
              aria-label="Toggle voice commands"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1 flex-1">
              <Label htmlFor="haptic" className="text-base flex items-center gap-2">
                <Vibrate className="h-4 w-4" aria-hidden="true" />
                Haptic Feedback
              </Label>
              <p className="text-sm text-muted-foreground">
                Vibration alerts for notifications
              </p>
            </div>
            <Switch
              id="haptic"
              checked={accessibilityPrefs?.useHapticFeedback !== false}
              onCheckedChange={(checked) => handleAccessibilityToggle("useHapticFeedback", checked)}
              data-testid="switch-haptic"
              aria-label="Toggle haptic feedback"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1 flex-1">
              <Label htmlFor="high-contrast" className="text-base">High Contrast</Label>
              <p className="text-sm text-muted-foreground">
                Increase color contrast
              </p>
            </div>
            <Switch
              id="high-contrast"
              checked={accessibilityPrefs?.useHighContrast || false}
              onCheckedChange={(checked) => handleAccessibilityToggle("useHighContrast", checked)}
              data-testid="switch-high-contrast"
              aria-label="Toggle high contrast mode"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1 flex-1">
              <Label htmlFor="reduced-motion" className="text-base">Reduced Motion</Label>
              <p className="text-sm text-muted-foreground">
                Minimize animations
              </p>
            </div>
            <Switch
              id="reduced-motion"
              checked={accessibilityPrefs?.reducedMotion || false}
              onCheckedChange={(checked) => handleAccessibilityToggle("reducedMotion", checked)}
              data-testid="switch-reduced-motion"
              aria-label="Toggle reduced motion"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1 flex-1">
              <Label htmlFor="large-text" className="text-base">Large Text</Label>
              <p className="text-sm text-muted-foreground">
                Increase font size
              </p>
            </div>
            <Switch
              id="large-text"
              checked={accessibilityPrefs?.largeText || false}
              onCheckedChange={(checked) => handleAccessibilityToggle("largeText", checked)}
              data-testid="switch-large-text"
              aria-label="Toggle large text"
            />
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card data-testid="card-emergency-contacts">
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Phone className="h-5 w-5" aria-hidden="true" />
            Emergency Contacts
          </CardTitle>
          <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" data-testid="button-add-contact">
                <Plus className="h-4 w-4 mr-1" aria-hidden="true" />
                Add
              </Button>
            </DialogTrigger>
            <DialogContent aria-describedby="contact-dialog-description">
              <DialogHeader>
                <DialogTitle>Add Emergency Contact</DialogTitle>
              </DialogHeader>
              <div id="contact-dialog-description" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name *</Label>
                  <Input
                    id="contact-name"
                    placeholder="John Doe"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, name: e.target.value })
                    }
                    data-testid="input-contact-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-phone">Phone Number *</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={contactForm.phone}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, phone: e.target.value })
                    }
                    data-testid="input-contact-phone"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-relationship">Relationship</Label>
                  <Input
                    id="contact-relationship"
                    placeholder="Friend, Family, Doctor, etc."
                    value={contactForm.relationship}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, relationship: e.target.value })
                    }
                    data-testid="input-contact-relationship"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setIsContactDialogOpen(false);
                      setContactForm({ name: "", phone: "", relationship: "" });
                    }}
                    data-testid="button-cancel-contact"
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={handleAddContact}
                    disabled={addContact.isPending}
                    data-testid="button-save-contact"
                  >
                    {addContact.isPending ? "Saving..." : "Save Contact"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          {emergencyContacts.length === 0 ? (
            <div className="text-center py-8">
              <Phone className="h-12 w-12 mx-auto mb-3 text-muted-foreground" aria-hidden="true" />
              <p className="text-muted-foreground mb-4">No emergency contacts yet</p>
              <Button
                variant="outline"
                onClick={() => setIsContactDialogOpen(true)}
                data-testid="button-add-first-contact"
              >
                Add Your First Contact
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {emergencyContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-md"
                  data-testid={`contact-item-${contact.id}`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{contact.name}</p>
                      {contact.isPrimary && (
                        <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                          Primary
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{contact.phone}</p>
                    {contact.relationship && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {contact.relationship}
                      </p>
                    )}
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => deleteContact.mutate(contact.id)}
                    data-testid={`button-delete-${contact.id}`}
                    aria-label={`Delete ${contact.name}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" aria-hidden="true" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* App Info */}
      <Card data-testid="card-app-info">
        <CardContent className="pt-6">
          <div className="text-center space-y-2">
            <h3 className="font-semibold text-lg">Healie AI</h3>
            <p className="text-sm text-muted-foreground">
              Your compassionate health companion
            </p>
            <p className="text-xs text-muted-foreground">Version 1.0.0</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
