import type { CreateVFXDTO } from './create-vfx-dto.js';
import { VFXValidationError } from './vfx-errors.js';

export function validateCreateVFXDTO(dto: CreateVFXDTO): boolean {
    if (!dto.path || typeof dto.path !== 'string') {
        throw new VFXValidationError('Invalid path');
    }
    if (!dto.name || typeof dto.name !== 'string') {
        throw new VFXValidationError('Invalid name');
    }
    if (typeof dto.orientationH !== 'number' || dto.orientationH < 0) {
        throw new VFXValidationError('Invalid orientationH');
    }
    if (typeof dto.orientationV !== 'number' || dto.orientationV < 0) {
        throw new VFXValidationError('Invalid orientationV');
    }
    if (typeof dto.singleTileH !== 'number' || dto.singleTileH < 0) {
        throw new VFXValidationError('Invalid singleTileH');
    }
    if (typeof dto.singleTileV !== 'number' || dto.singleTileV < 0) {
        throw new VFXValidationError('Invalid singleTileV');
    }
    if (typeof dto.frames !== 'number' || dto.frames < 0) {
        throw new VFXValidationError('Invalid frames');
    }
    if (typeof dto.playSpeed !== 'number' || dto.playSpeed < 0) {
        throw new VFXValidationError('Invalid playSpeed');
    }
    if (dto.sfxPath !== null && typeof dto.sfxPath !== 'string') {
        throw new VFXValidationError('Invalid sfxPath');
    }
    return true;
}