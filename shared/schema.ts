import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Heart Rate Readings
export const heartRateReadings = pgTable("heart_rate_readings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  bpm: integer("bpm").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  status: text("status").notNull(), // "normal", "elevated", "alert"
  hrv: integer("hrv"), // Heart rate variability in ms
});

export const insertHeartRateReadingSchema = createInsertSchema(heartRateReadings).omit({
  id: true,
  timestamp: true,
});

export type InsertHeartRateReading = z.infer<typeof insertHeartRateReadingSchema>;
export type HeartRateReading = typeof heartRateReadings.$inferSelect;

// Mood Entries
export const moodEntries = pgTable("mood_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  moodLevel: integer("mood_level").notNull(), // 1-5 scale
  note: text("note"),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertMoodEntrySchema = createInsertSchema(moodEntries).omit({
  id: true,
  timestamp: true,
});

export type InsertMoodEntry = z.infer<typeof insertMoodEntrySchema>;
export type MoodEntry = typeof moodEntries.$inferSelect;

// Emergency Contacts
export const emergencyContacts = pgTable("emergency_contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  relationship: text("relationship"),
  isPrimary: boolean("is_primary").default(false),
});

export const insertEmergencyContactSchema = createInsertSchema(emergencyContacts).omit({
  id: true,
});

export type InsertEmergencyContact = z.infer<typeof insertEmergencyContactSchema>;
export type EmergencyContact = typeof emergencyContacts.$inferSelect;

// Accessibility Preferences
export const accessibilityPreferences = pgTable("accessibility_preferences", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  useScreenReader: boolean("use_screen_reader").default(false),
  useVoiceCommands: boolean("use_voice_commands").default(false),
  useHighContrast: boolean("use_high_contrast").default(false),
  useHapticFeedback: boolean("use_haptic_feedback").default(true),
  reducedMotion: boolean("reduced_motion").default(false),
  largeText: boolean("large_text").default(false),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertAccessibilityPreferencesSchema = createInsertSchema(accessibilityPreferences).omit({
  id: true,
  updatedAt: true,
});

export type InsertAccessibilityPreferences = z.infer<typeof insertAccessibilityPreferencesSchema>;
export type AccessibilityPreferences = typeof accessibilityPreferences.$inferSelect;
