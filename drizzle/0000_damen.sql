CREATE TABLE people (uid TEXT PRIMARY KEY, alias TEXT NOT NULL, kind TEXT NOT NULL, updated INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE proposals (id TEXT PRIMARY KEY, author TEXT NOT NULL, body TEXT NOT NULL, status TEXT NOT NULL, revision INTEGER NOT NULL, note TEXT NOT NULL, updated INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX by_author ON proposals(author,updated);
--> statement-breakpoint
CREATE TABLE events (id INTEGER PRIMARY KEY AUTOINCREMENT, actor TEXT NOT NULL, item TEXT NOT NULL, action TEXT NOT NULL, note TEXT NOT NULL, at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE evidence (market TEXT NOT NULL, topic TEXT NOT NULL, reference TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(market,topic));
--> statement-breakpoint
CREATE TABLE shows (id TEXT PRIMARY KEY, host TEXT NOT NULL, title TEXT NOT NULL, until_ms INTEGER NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE messages (seq INTEGER PRIMARY KEY AUTOINCREMENT, room TEXT NOT NULL, sender TEXT NOT NULL, recipient TEXT NOT NULL, kind TEXT NOT NULL, body TEXT NOT NULL, at INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX by_room ON messages(room,seq);
--> statement-breakpoint
CREATE TABLE saved (uid TEXT NOT NULL, slug TEXT NOT NULL, PRIMARY KEY(uid,slug));
