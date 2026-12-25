CREATE TABLE identity17(uid TEXT PRIMARY KEY, ref TEXT UNIQUE NOT NULL, alias TEXT NOT NULL, kind TEXT NOT NULL, proof TEXT NOT NULL, state TEXT NOT NULL, note TEXT NOT NULL, stamp INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE path17(project TEXT PRIMARY KEY, data TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE team17(project TEXT NOT NULL, member TEXT NOT NULL, consent INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(project,member));
--> statement-breakpoint
ALTER TABLE files ADD COLUMN confidential INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE panel6 ADD COLUMN venture TEXT;
