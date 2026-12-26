import { VFXLiteRepository } from '../infrastructure/repositories/vfx-repository.js';
import type { IVFXRepository } from './i-repositories.js';

export const container = {
    vfxRepository: new VFXLiteRepository() as IVFXRepository
};