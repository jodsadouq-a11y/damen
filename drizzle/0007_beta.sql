CREATE TABLE access15(id TEXT PRIMARY KEY, token TEXT UNIQUE NOT NULL, mail TEXT NOT NULL, hint TEXT NOT NULL, kind TEXT NOT NULL, expires INTEGER NOT NULL, uid TEXT UNIQUE, joined INTEGER, role TEXT DEFAULT 'member', state TEXT DEFAULT 'pending');
--> statement-breakpoint
CREATE TABLE flags15(id TEXT PRIMARY KEY, reporter TEXT NOT NULL, kind TEXT NOT NULL, target TEXT NOT NULL, subject TEXT NOT NULL, snapshot TEXT NOT NULL, reason TEXT NOT NULL, at INTEGER NOT NULL, state TEXT DEFAULT 'open', actor TEXT);
--> statement-breakpoint
CREATE TABLE blocks15(src TEXT NOT NULL,dst TEXT NOT NULL,PRIMARY KEY(src,dst));
--> statement-breakpoint
CREATE TABLE prefs15(uid TEXT PRIMARY KEY, messages INTEGER NOT NULL,comments INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE devices15(endpoint TEXT PRIMARY KEY,uid TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE key15(id INTEGER PRIMARY KEY, secret TEXT NOT NULL, pub TEXT NOT NULL);
