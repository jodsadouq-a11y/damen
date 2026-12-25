CREATE TABLE providers18(id TEXT PRIMARY KEY,kind TEXT NOT NULL,name TEXT NOT NULL,agreement TEXT NOT NULL,enabled INTEGER NOT NULL DEFAULT 1,UNIQUE(kind,name));
--> statement-breakpoint
CREATE TABLE orders18(id TEXT PRIMARY KEY,client TEXT NOT NULL,kind TEXT NOT NULL,brief TEXT NOT NULL,project TEXT NOT NULL,session TEXT NOT NULL,stage TEXT NOT NULL,rev INTEGER NOT NULL DEFAULT 1,provider TEXT,terms TEXT,price INTEGER,currency TEXT,share INTEGER,fee INTEGER,slot INTEGER,expires INTEGER,result TEXT,cert TEXT,updated INTEGER NOT NULL);
--> statement-breakpoint
CREATE UNIQUE INDEX open18 ON orders18(client,kind,project,session) WHERE stage IN ('requested','quoted','active');
--> statement-breakpoint
CREATE UNIQUE INDEX booking18 ON orders18(provider,slot) WHERE kind='expert' AND stage IN ('active','done');
--> statement-breakpoint
CREATE UNIQUE INDEX sponsor18 ON orders18(session) WHERE kind='sponsor' AND stage IN ('active','done');
