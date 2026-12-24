import type { IVFXRepository } from '../../interfaces/i-repositories.js';
import type { VFX } from '../../models/vfx.js';
import { db } from '../../../data/database.js';

export class VFXLiteRepository implements IVFXRepository {
    private readonly db = db;

    private mapVfx(row: Record<string, unknown>): VFX {
        return {
            id: row.id as string,
            name: row.name as string,
            path: row.path as string,
            orientationH: row.orientationH as number,
            orientationV: row.orientationV as number,
            frames: row.frames as number,
            playSpeed: row.playSpeed as number,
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
        const stmt = this.db.prepare('INSERT INTO vfx (id, name, path, orientationH, orientationV, frames, playSpeed, sfxPath, isInUse) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
        stmt.run(item.id, item.name, item.path, item.orientationH, item.orientationV, item.frames, item.playSpeed, item.sfxPath, item.isInUse ? 1 : 0);
        return item;
    }

    async update(id: string, item: VFX): Promise<VFX | null> {
        const existing = await this.getById(id);
        if (!existing) return null;

        const stmt = this.db.prepare('UPDATE vfx SET name = ?, path = ?, orientationH = ?, orientationV = ?, frames = ?, playSpeed = ?, sfxPath = ?, isInUse = ? WHERE id = ?');
        stmt.run(item.name, item.path, item.orientationH, item.orientationV, item.frames, item.playSpeed, item.sfxPath, item.isInUse ? 1 : 0, id);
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

    async existsByPath(path: string): Promise<boolean> {
        const stmt = this.db.prepare('SELECT COUNT(*) AS total FROM vfx WHERE path = ?');
        const row = stmt.get(path);
        return row ? (row.total as number) > 0 : false;
    }
}