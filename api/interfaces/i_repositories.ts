import { VFX } from "../models/vfx";

export interface IRepository<T> {
    getAll(): Promise<T[]>;
    getById(id: string): Promise<T | null>;
    create(item: T): Promise<T>;
    update(id: string, item: T): Promise<T | null>;
    delete(id: string): Promise<boolean>;
}

export interface IVFXRepository extends IRepository<VFX> {
    getUnused(): Promise<VFX>;
    existsByPath(path: string): Promise<boolean>;
}