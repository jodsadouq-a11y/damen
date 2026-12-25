CREATE TABLE pitches21(project TEXT NOT NULL,room TEXT NOT NULL,PRIMARY KEY(project,room));
--> statement-breakpoint
CREATE TABLE deals21(project TEXT PRIMARY KEY,rev INTEGER NOT NULL,body TEXT NOT NULL,updated INTEGER NOT NULL);
