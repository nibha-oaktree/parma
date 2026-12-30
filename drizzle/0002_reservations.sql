CREATE TABLE IF NOT EXISTS reservation_requests (
  inquiry_id TEXT PRIMARY KEY NOT NULL REFERENCES inquiries(id),
  request_key TEXT NOT NULL UNIQUE,
  home TEXT NOT NULL,
  arrival TEXT NOT NULL,
  departure TEXT NOT NULL,
  guests INTEGER NOT NULL,
  snapshot TEXT NOT NULL,
  decision TEXT NOT NULL DEFAULT 'pending',
  delivery TEXT NOT NULL DEFAULT 'pending'
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS reservation_nights (
  home TEXT NOT NULL,
  night TEXT NOT NULL,
  source TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (home, night)
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS reservation_night_lookup ON reservation_nights(night);
