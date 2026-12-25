CREATE TABLE sessions5 (id TEXT PRIMARY KEY, host TEXT NOT NULL, title TEXT NOT NULL, mode TEXT NOT NULL, minutes INTEGER NOT NULL, deck TEXT NOT NULL, planned INTEGER NOT NULL, state TEXT NOT NULL, started INTEGER, ended INTEGER, viewers INTEGER DEFAULT 0, questions INTEGER DEFAULT 0, answered INTEGER DEFAULT 0, messages INTEGER DEFAULT 0, generation INTEGER DEFAULT 1, paused INTEGER DEFAULT 0);
--> statement-breakpoint
CREATE UNIQUE INDEX one_active ON sessions5(host) WHERE state='live';
--> statement-breakpoint
CREATE TABLE bookings5 (room TEXT NOT NULL, member TEXT NOT NULL, PRIMARY KEY(room,member));
--> statement-breakpoint
CREATE TABLE polls5 (room TEXT PRIMARY KEY, token TEXT NOT NULL, question TEXT NOT NULL, choices TEXT NOT NULL, closed INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE TABLE votes5 (room TEXT NOT NULL, token TEXT NOT NULL, member TEXT NOT NULL, choice INTEGER NOT NULL, PRIMARY KEY(room,token,member));
--> statement-breakpoint
CREATE TABLE relay5(room TEXT NOT NULL,member TEXT NOT NULL,last INTEGER NOT NULL,PRIMARY KEY(room,member));
