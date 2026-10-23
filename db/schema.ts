import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
export const inquiries = sqliteTable("inquiries", {
  id: text("id").primaryKey(),
  createdAt: integer("created_at").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  interest: text("interest").notNull(),
  details: text("details").notNull(),
  status: text("status").notNull().default("saved"),
  consentAt: integer("consent_at").notNull(),
  privacyVersion: text("privacy_version").notNull().default("2026-10-23"),
});
export const inquiryRateLimits = sqliteTable("inquiry_rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  expiresAt: integer("expires_at").notNull(),
});

export const adminUsers = sqliteTable("admin_users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  role: text("role").notNull(),
  active: integer("active").notNull().default(1),
  createdAt: integer("created_at").notNull(),
});
const contentColumns = () => ({
  id: text("id").primaryKey(),
  draft: text("draft").notNull(),
  published: text("published"),
  state: text("state").notNull().default("draft"),
  version: integer("version").notNull().default(1),
  updatedAt: integer("updated_at").notNull(),
  updatedBy: text("updated_by").notNull(),
});
export const siteSettings = sqliteTable("site_settings", contentColumns());
export const homeContent = sqliteTable("home_content", contentColumns());
export const residenceContent = sqliteTable(
  "residence_content",
  contentColumns(),
);
export const facilityContent = sqliteTable(
  "facility_content",
  contentColumns(),
);
export const events = sqliteTable("events", contentColumns());
export const journalPosts = sqliteTable("journal_posts", contentColumns());
export const socialProfiles = sqliteTable("social_profiles", contentColumns());
export const contentRevisions = sqliteTable("content_revisions", {
  id: text("id").primaryKey(),
  resource: text("resource").notNull(),
  recordId: text("record_id").notNull(),
  data: text("data").notNull(),
  action: text("action").notNull(),
  actor: text("actor").notNull(),
  createdAt: integer("created_at").notNull(),
});
export const mediaAssets = sqliteTable("media_assets", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  alt: text("alt").notNull().default(""),
  category: text("category").notNull(),
  album: text("album").notNull().default(""),
  mime: text("mime").notNull(),
  bytes: integer("bytes").notNull(),
  storageKey: text("storage_key").notNull(),
  variants: text("variants").notNull(),
  isPublic: integer("is_public").notNull().default(0),
  featured: integer("featured").notNull().default(0),
  sortOrder: integer("sort_order").notNull().default(0),
  socialUrl: text("social_url").notNull().default(""),
  createdAt: integer("created_at").notNull(),
});
export const inquiryManagement = sqliteTable("inquiry_management", {
  inquiryId: text("inquiry_id").primaryKey(),
  stage: text("stage").notNull().default("new"),
  notes: text("notes").notNull().default(""),
  updatedAt: integer("updated_at").notNull(),
  updatedBy: text("updated_by").notNull(),
});
