CREATE TABLE members13(uid TEXT PRIMARY KEY, handle TEXT NOT NULL UNIQUE, bio TEXT NOT NULL, market TEXT NOT NULL, sector TEXT NOT NULL, visible INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE follows13(src TEXT NOT NULL,dst TEXT NOT NULL,PRIMARY KEY(src,dst));
--> statement-breakpoint
CREATE INDEX followers13 ON follows13(dst);
--> statement-breakpoint
CREATE TABLE posts13(id INTEGER PRIMARY KEY AUTOINCREMENT, sender TEXT NOT NULL, body TEXT NOT NULL, at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE cheers13(post INTEGER NOT NULL,member TEXT NOT NULL,PRIMARY KEY(post,member));
--> statement-breakpoint
CREATE TABLE letters13(id INTEGER PRIMARY KEY AUTOINCREMENT, sender TEXT NOT NULL, recipient TEXT NOT NULL, body TEXT NOT NULL, at INTEGER NOT NULL, seen INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE INDEX mailbox13 ON letters13(recipient,sender,id);
--> statement-breakpoint
CREATE TABLE episodes13(room TEXT PRIMARY KEY, summary TEXT NOT NULL);
