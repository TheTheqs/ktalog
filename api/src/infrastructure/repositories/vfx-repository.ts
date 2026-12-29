import type { IVFXRepository } from '../../interfaces/i-repositories.js';
import type { VFX } from '../../../../shared/models/vfx.js';
import { db } from '../../../data/database.js';

export class VFXLiteRepository implements IVFXRepository {
    private readonly db = db;

    private mapVfx(row: Record<string, unknown>): VFX {
        const playSpeed = row.playSpeed as number > 0 ? row.playSpeed as number : 0.1

        return {
            id: row.id as string,
            name: row.name as string,
            path: row.path as string,
            orientationH: row.orientationH as number,
            orientationV: row.orientationV as number,
            singleTileH: row.singleTileH as number,
            singleTileV: row.singleTileV as number,
            frames: row.frames as number,
            playSpeed: playSpeed,
            animationDuration: (row.frames as number) * (playSpeed),
            sfxPath: row.sfxPath as string | null,
            isInUse: row.isInUse === 1
        };
    }

    async getAll(): Promise<VFX[]> {
        const stmt = this.db.prepare('SELECT * FROM vfx');
        return stmt.all().map( vfx => this.mapVfx(vfx));
    }

    async getById(id: string): Promise<VFX | null> {
        const stmt = this.db.prepare('SELECT * FROM vfx WHERE id = ?');
        const row = stmt.get(id);
        return row ? this.mapVfx(row) : null;
    }

    async create(item: VFX): Promise<VFX> {
        const stmt = this.db.prepare('INSERT INTO vfx (id, name, path, orientationH, orientationV, singleTileH, singleTileV, frames, playSpeed, sfxPath, isInUse) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
        stmt.run(item.id, item.name, item.path, item.orientationH, item.orientationV, item.singleTileH, item.singleTileV, item.frames, item.playSpeed, item.sfxPath, item.isInUse ? 1 : 0);
        return item;
    }

    async update(id: string, item: VFX): Promise<VFX | null> {
        const existing = await this.getById(id);
        if (!existing) return null;

        const stmt = this.db.prepare('UPDATE vfx SET name = ?, path = ?, orientationH = ?, orientationV = ?, singleTileH = ?, singleTileV = ?, frames = ?, playSpeed = ?, sfxPath = ?, isInUse = ? WHERE id = ?');
        stmt.run(item.name, item.path, item.orientationH, item.orientationV, item.singleTileH, item.singleTileV, item.frames, item.playSpeed, item.sfxPath, item.isInUse ? 1 : 0, id);
        return { ...existing, ...item };
    }

    async delete(id: string): Promise<boolean> {
        const stmt = this.db.prepare('DELETE FROM vfx WHERE id = ?');
        stmt.run(id);
        return true;
    }

    async getUnused(): Promise<VFX | null> {
        const stmt = this.db.prepare('SELECT * FROM vfx WHERE isInUse = 0 LIMIT 1');
        const row = stmt.get();

        return row ? this.mapVfx(row) : null;
    }

    async getByName(name: string): Promise<VFX[]> {
        const stmt = this.db.prepare('SELECT * FROM vfx WHERE name LIKE ?');
        const rows = stmt.all(`%${name}%`);
        return rows.map(row => this.mapVfx(row));
    }

    async getNextWithoutSFX(): Promise<VFX | null> {
        const stmt = this.db.prepare('SELECT * FROM vfx WHERE sfxPath IS NULL LIMIT 1');
        const row = stmt.get();
        return row ? this.mapVfx(row) : null;
    }

    async existsByPath(path: string): Promise<boolean> {
        const stmt = this.db.prepare('SELECT COUNT(*) AS total FROM vfx WHERE path = ?');
        const row = stmt.get(path);
        return row ? (row.total as number) > 0 : false;
    }

    async getVfxPaths(): Promise<string[]> {
        const stmt = this.db.prepare('SELECT path FROM vfx');
        const rows = stmt.all();
        return rows.map(row => row.path as string);
    }
}