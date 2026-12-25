CREATE TABLE staff20(uid TEXT PRIMARY KEY, dept TEXT NOT NULL, changed INTEGER NOT NULL);
--> statement-breakpoint
CREATE VIEW roster20 AS SELECT a.id,a.uid,p.alias,s.dept FROM access15 a JOIN staff20 s ON s.uid=a.uid JOIN people p ON p.uid=a.uid JOIN identity17 i ON i.uid=a.uid WHERE a.state='active' AND i.state='approved' AND i.alias=p.alias AND i.kind=p.kind AND s.dept!='off';
--> statement-breakpoint
CREATE TABLE jobs20(project TEXT NOT NULL,revision INTEGER NOT NULL,worker TEXT NOT NULL,opinion TEXT,note TEXT,stamp INTEGER NOT NULL,PRIMARY KEY(project,revision));
--> statement-breakpoint
CREATE TABLE conflicts20(project TEXT NOT NULL,worker TEXT NOT NULL,reason TEXT NOT NULL,stamp INTEGER NOT NULL,PRIMARY KEY(project,worker));
--> statement-breakpoint
CREATE TABLE votes20(project TEXT NOT NULL,revision INTEGER NOT NULL,report INTEGER NOT NULL,worker TEXT NOT NULL,vote TEXT,note TEXT,stamp INTEGER NOT NULL,PRIMARY KEY(project,revision,report,worker));
--> statement-breakpoint
CREATE TABLE tickets20(id TEXT PRIMARY KEY,author TEXT NOT NULL,category TEXT NOT NULL,details TEXT NOT NULL,stage TEXT NOT NULL,reply TEXT,stamp INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE tasks20(id TEXT PRIMARY KEY,worker TEXT NOT NULL,body TEXT NOT NULL,due INTEGER NOT NULL,stage TEXT NOT NULL,stamp INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE seasons20(id TEXT PRIMARY KEY,title TEXT NOT NULL UNIQUE);
--> statement-breakpoint
CREATE TABLE episodes20(room TEXT PRIMARY KEY,season TEXT NOT NULL);
--> statement-breakpoint
CREATE VIEW eligible20 AS SELECT p.id AS project,r.uid,r.id,r.alias,r.dept FROM proposals p CROSS JOIN roster20 r WHERE r.dept IN ('review','committee') AND p.author<>r.uid AND NOT EXISTS(SELECT 1 FROM team17 t WHERE t.project=p.id AND t.member=r.uid) AND NOT EXISTS(SELECT 1 FROM partners g WHERE g.project=p.id AND g.guest=r.uid) AND NOT EXISTS(SELECT 1 FROM conflicts20 c WHERE c.project=p.id AND c.worker=r.uid) AND (r.dept!='committee' OR NOT EXISTS(SELECT 1 FROM jobs20 j WHERE j.project=p.id AND j.worker=r.uid));
--> statement-breakpoint
CREATE TABLE inbox20(id TEXT PRIMARY KEY,recipient TEXT NOT NULL,subject TEXT NOT NULL,stamp INTEGER NOT NULL,seen INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
ALTER TABLE votes20 ADD COLUMN withdrawn INTEGER NOT NULL DEFAULT 0;
