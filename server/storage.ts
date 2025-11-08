import { randomUUID } from "crypto";
import type {
  HeartRateReading,
  InsertHeartRateReading,
  MoodEntry,
  InsertMoodEntry,
  EmergencyContact,
  InsertEmergencyContact,
  AccessibilityPreferences,
  InsertAccessibilityPreferences,
} from "@shared/schema";

export interface IStorage {
  // Heart Rate Readings
  getHeartRateReadings(): Promise<HeartRateReading[]>;
  createHeartRateReading(reading: InsertHeartRateReading): Promise<HeartRateReading>;

  // Mood Entries
  getMoodEntries(): Promise<MoodEntry[]>;
  createMoodEntry(entry: InsertMoodEntry): Promise<MoodEntry>;

  // Emergency Contacts
  getEmergencyContacts(): Promise<EmergencyContact[]>;
  createEmergencyContact(contact: InsertEmergencyContact): Promise<EmergencyContact>;
  deleteEmergencyContact(id: string): Promise<void>;

  // Accessibility Preferences
  getAccessibilityPreferences(): Promise<AccessibilityPreferences | undefined>;
  updateAccessibilityPreferences(
    prefs: Partial<InsertAccessibilityPreferences>
  ): Promise<AccessibilityPreferences>;
}

export class MemStorage implements IStorage {
  private heartRateReadings: Map<string, HeartRateReading>;
  private moodEntries: Map<string, MoodEntry>;
  private emergencyContacts: Map<string, EmergencyContact>;
  private accessibilityPreferences: AccessibilityPreferences | undefined;

  constructor() {
    this.heartRateReadings = new Map();
    this.moodEntries = new Map();
    this.emergencyContacts = new Map();
    this.accessibilityPreferences = undefined;
  }

  // Heart Rate Readings
  async getHeartRateReadings(): Promise<HeartRateReading[]> {
    return Array.from(this.heartRateReadings.values()).sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  async createHeartRateReading(reading: InsertHeartRateReading): Promise<HeartRateReading> {
    const id = randomUUID();
    const newReading: HeartRateReading = {
      ...reading,
      id,
      timestamp: new Date(),
    };
    this.heartRateReadings.set(id, newReading);
    return newReading;
  }

  // Mood Entries
  async getMoodEntries(): Promise<MoodEntry[]> {
    return Array.from(this.moodEntries.values()).sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  async createMoodEntry(entry: InsertMoodEntry): Promise<MoodEntry> {
    const id = randomUUID();
    const newEntry: MoodEntry = {
      ...entry,
      id,
      timestamp: new Date(),
    };
    this.moodEntries.set(id, newEntry);
    return newEntry;
  }

  // Emergency Contacts
  async getEmergencyContacts(): Promise<EmergencyContact[]> {
    return Array.from(this.emergencyContacts.values()).sort((a, b) => {
      // Primary contacts first
      if (a.isPrimary && !b.isPrimary) return -1;
      if (!a.isPrimary && b.isPrimary) return 1;
      return a.name.localeCompare(b.name);
    });
  }

  async createEmergencyContact(contact: InsertEmergencyContact): Promise<EmergencyContact> {
    const id = randomUUID();
    const newContact: EmergencyContact = {
      ...contact,
      id,
    };
    this.emergencyContacts.set(id, newContact);
    return newContact;
  }

  async deleteEmergencyContact(id: string): Promise<void> {
    this.emergencyContacts.delete(id);
  }

  // Accessibility Preferences
  async getAccessibilityPreferences(): Promise<AccessibilityPreferences | undefined> {
    return this.accessibilityPreferences;
  }

  async updateAccessibilityPreferences(
    prefs: Partial<InsertAccessibilityPreferences>
  ): Promise<AccessibilityPreferences> {
    if (!this.accessibilityPreferences) {
      const id = randomUUID();
      this.accessibilityPreferences = {
        id,
        useScreenReader: false,
        useVoiceCommands: false,
        useHighContrast: false,
        useHapticFeedback: true,
        reducedMotion: false,
        largeText: false,
        updatedAt: new Date(),
        ...prefs,
      };
    } else {
      this.accessibilityPreferences = {
        ...this.accessibilityPreferences,
        ...prefs,
        updatedAt: new Date(),
      };
    }
    return this.accessibilityPreferences;
  }
}

export const storage = new MemStorage();
