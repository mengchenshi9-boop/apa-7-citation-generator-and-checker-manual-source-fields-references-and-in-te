CREATE TABLE IF NOT EXISTS shipsite_contact_messages(id TEXT PRIMARY KEY,path TEXT,payload TEXT,created_at TEXT);
CREATE TABLE IF NOT EXISTS contact_limits(visitor TEXT PRIMARY KEY,hits INTEGER,expires INTEGER);
