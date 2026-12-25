CREATE TABLE panel6(room TEXT NOT NULL,member TEXT NOT NULL,handle TEXT NOT NULL UNIQUE,seat TEXT NOT NULL,hand TEXT NOT NULL DEFAULT '',asked INTEGER NOT NULL DEFAULT 0,publishing INTEGER NOT NULL DEFAULT 0,stamp INTEGER NOT NULL,consent TEXT NOT NULL DEFAULT '',PRIMARY KEY(room,member));
--> statement-breakpoint
CREATE UNIQUE INDEX limits6 ON panel6(room,seat) WHERE seat<>'watch';
--> statement-breakpoint
CREATE TABLE consent6(room TEXT PRIMARY KEY,token TEXT NOT NULL,state TEXT NOT NULL,started INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE negotiation6(room TEXT NOT NULL,id TEXT PRIMARY KEY,founder TEXT NOT NULL,investor TEXT NOT NULL,initiator TEXT NOT NULL,state TEXT NOT NULL,UNIQUE(room,founder,investor));
--> statement-breakpoint
CREATE TABLE whispers6(seq INTEGER PRIMARY KEY AUTOINCREMENT,room TEXT NOT NULL,pair TEXT NOT NULL,sender TEXT NOT NULL,body TEXT NOT NULL,stamp INTEGER NOT NULL);
