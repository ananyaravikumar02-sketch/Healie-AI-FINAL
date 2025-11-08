import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertHeartRateReadingSchema,
  insertMoodEntrySchema,
  insertEmergencyContactSchema,
  insertAccessibilityPreferencesSchema,
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Heart Rate Readings
  app.get("/api/heart-rate", async (_req, res) => {
    try {
      const readings = await storage.getHeartRateReadings();
      res.json(readings);
    } catch (error) {
      console.error("Error fetching heart rate readings:", error);
      res.status(500).json({ error: "Failed to fetch heart rate readings" });
    }
  });

  app.post("/api/heart-rate", async (req, res) => {
    try {
      const reading = insertHeartRateReadingSchema.parse(req.body);
      const newReading = await storage.createHeartRateReading(reading);
      res.status(201).json(newReading);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid reading data", details: error.errors });
      } else {
        console.error("Error creating heart rate reading:", error);
        res.status(500).json({ error: "Failed to create heart rate reading" });
      }
    }
  });

  // Mood Entries
  app.get("/api/moods", async (_req, res) => {
    try {
      const moods = await storage.getMoodEntries();
      res.json(moods);
    } catch (error) {
      console.error("Error fetching mood entries:", error);
      res.status(500).json({ error: "Failed to fetch mood entries" });
    }
  });

  app.post("/api/moods", async (req, res) => {
    try {
      const mood = insertMoodEntrySchema.parse(req.body);
      const newMood = await storage.createMoodEntry(mood);
      res.status(201).json(newMood);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid mood data", details: error.errors });
      } else {
        console.error("Error creating mood entry:", error);
        res.status(500).json({ error: "Failed to create mood entry" });
      }
    }
  });

  // Emergency Contacts
  app.get("/api/emergency-contacts", async (_req, res) => {
    try {
      const contacts = await storage.getEmergencyContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Error fetching emergency contacts:", error);
      res.status(500).json({ error: "Failed to fetch emergency contacts" });
    }
  });

  app.post("/api/emergency-contacts", async (req, res) => {
    try {
      const contact = insertEmergencyContactSchema.parse(req.body);
      const newContact = await storage.createEmergencyContact(contact);
      res.status(201).json(newContact);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid contact data", details: error.errors });
      } else {
        console.error("Error creating emergency contact:", error);
        res.status(500).json({ error: "Failed to create emergency contact" });
      }
    }
  });

  app.delete("/api/emergency-contacts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteEmergencyContact(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting emergency contact:", error);
      res.status(500).json({ error: "Failed to delete emergency contact" });
    }
  });

  // Accessibility Preferences
  app.get("/api/accessibility", async (_req, res) => {
    try {
      const prefs = await storage.getAccessibilityPreferences();
      if (!prefs) {
        // Return default preferences if none exist
        res.json({
          useScreenReader: false,
          useVoiceCommands: false,
          useHighContrast: false,
          useHapticFeedback: true,
          reducedMotion: false,
          largeText: false,
        });
      } else {
        res.json(prefs);
      }
    } catch (error) {
      console.error("Error fetching accessibility preferences:", error);
      res.status(500).json({ error: "Failed to fetch accessibility preferences" });
    }
  });

  app.put("/api/accessibility", async (req, res) => {
    try {
      const prefs = insertAccessibilityPreferencesSchema.partial().parse(req.body);
      const updatedPrefs = await storage.updateAccessibilityPreferences(prefs);
      res.json(updatedPrefs);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid preferences data", details: error.errors });
      } else {
        console.error("Error updating accessibility preferences:", error);
        res.status(500).json({ error: "Failed to update accessibility preferences" });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
