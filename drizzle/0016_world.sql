CREATE TABLE economy25(day INTEGER NOT NULL,uid TEXT NOT NULL,rev INTEGER NOT NULL,data TEXT NOT NULL,tag TEXT NOT NULL,score INTEGER,entered INTEGER NOT NULL,certificate TEXT UNIQUE,PRIMARY KEY(day,uid));
--> statement-breakpoint
CREATE INDEX results25 ON economy25(day,entered,score);
