import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('./api/data/ktalog.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS vfx (
        id TEXT PRIMARY KEY,
        path TEXT NOT NULL,
        name TEXT NOT NULL,
        orientationH INTEGER NOT NULL,
        orientationV INTEGER NOT NULL,
        singleTileH INTEGER NOT NULL,
        singleTileV INTEGER NOT NULL,
        frames INTEGER NOT NULL,
        playSpeed REAL NOT NULL,
        sfxPath TEXT,
        isInUse INTEGER NOT NULL
    )
`);

export { db };