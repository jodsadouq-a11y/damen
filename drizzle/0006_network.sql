CREATE TABLE media14(subject TEXT NOT NULL, slot TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY(subject,slot));
--> statement-breakpoint
CREATE TABLE firms14(id TEXT PRIMARY KEY, owner TEXT NOT NULL, title TEXT NOT NULL, sector TEXT NOT NULL, market TEXT NOT NULL, bio TEXT NOT NULL, website TEXT NOT NULL, updated INTEGER NOT NULL);
--> statement-breakpoint
ALTER TABLE posts13 ADD COLUMN firm TEXT;
--> statement-breakpoint
CREATE TABLE comments14(id INTEGER PRIMARY KEY AUTOINCREMENT, post INTEGER NOT NULL, author TEXT NOT NULL, body TEXT NOT NULL, at INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX comments_post14 ON comments14(post,id);
--> statement-breakpoint
CREATE TABLE notices14(id INTEGER PRIMARY KEY AUTOINCREMENT, recipient TEXT NOT NULL, actor TEXT, kind TEXT NOT NULL, subject TEXT NOT NULL, at INTEGER NOT NULL, seen INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE INDEX inbox14 ON notices14(recipient,id);
--> statement-breakpoint
CREATE TABLE reviews14(handle TEXT PRIMARY KEY, evidence TEXT NOT NULL, state TEXT NOT NULL, note TEXT NOT NULL, revision TEXT NOT NULL, at INTEGER NOT NULL);
