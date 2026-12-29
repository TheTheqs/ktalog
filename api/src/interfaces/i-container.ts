import { VFXLiteRepository } from '../infrastructure/repositories/vfx-repository.js';
import type { IVFXRepository } from './i-repositories.js';

export const vfxRepository: IVFXRepository = new VFXLiteRepository();