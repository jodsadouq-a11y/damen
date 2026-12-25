CREATE TABLE partners (project TEXT PRIMARY KEY, guest TEXT NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE files (id TEXT PRIMARY KEY, project TEXT NOT NULL, title TEXT NOT NULL, bytes INTEGER NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE talks (seq INTEGER PRIMARY KEY AUTOINCREMENT, project TEXT NOT NULL, sender TEXT NOT NULL, kind TEXT NOT NULL, text TEXT NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX talk_project ON talks(project,seq);
--> statement-breakpoint
CREATE TABLE scores (project TEXT PRIMARY KEY, report TEXT NOT NULL, updated INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE attendance (room TEXT NOT NULL, member TEXT NOT NULL, stamp INTEGER NOT NULL, muted INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(room,member));
--> statement-breakpoint
CREATE TABLE stage (room TEXT PRIMARY KEY, finish INTEGER NOT NULL, pinned INTEGER NOT NULL DEFAULT 0, locked INTEGER NOT NULL DEFAULT 0, mode TEXT NOT NULL DEFAULT 'camera');
--> statement-breakpoint
CREATE TABLE processed (room TEXT NOT NULL, seq INTEGER NOT NULL, action TEXT NOT NULL, PRIMARY KEY(room,seq));
--> statement-breakpoint
CREATE TABLE trials (id TEXT PRIMARY KEY, project TEXT NOT NULL, purpose TEXT NOT NULL, state TEXT NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE invites (member TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE);
--> statement-breakpoint
CREATE TABLE slides (room TEXT PRIMARY KEY, deck TEXT NOT NULL, position INTEGER NOT NULL);
