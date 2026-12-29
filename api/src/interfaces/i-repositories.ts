import type { VFX } from '../../../shared/models/vfx.js';

export interface IRepository<T extends { id: string }> {
    getAll(): Promise<T[]>;
    getById(id: string): Promise<T | null>;
    create(item: T): Promise<T>;
    update(id: string, item: T): Promise<T | null>;
    delete(id: string): Promise<boolean>;
}

export interface IVFXRepository extends IRepository<VFX> {
    getUnused(): Promise<VFX | null>;
    existsByPath(path: string): Promise<boolean>;
    getVfxPaths(): Promise<string[]>;
    getByName(name: string): Promise<VFX[]>;
    getNextWithoutSFX(): Promise<VFX | null>;
}