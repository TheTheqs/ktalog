import type { CreateVFXDTO } from './create-vfx-dto.js';
import { validateCreateVFXDTO as validateDTO } from './vfx-validator.js';
import { VFXAlreadyExistsError, VFXNotFoundError } from './vfx-errors.js';
import type {IVFXRepository} from '../../interfaces/i-repositories.js';
import type { VFX } from '../../models/vfx.js';
import { generateId } from '../../services/id-generator.js';


//CREATE
export async function createVFX(repo: IVFXRepository, dto: CreateVFXDTO): Promise<VFX> {

    validateDTO(dto)

    if(await repo.existsByPath(dto.path)){
        throw new VFXAlreadyExistsError(`VFX with path ${dto.path} already exists`);
    }
    
    const vfx: VFX = {
        id: generateId(),
        name: dto.name,
        path: dto.path,
        orientationH: dto.orientationH,
        orientationV: dto.orientationV,
        singleTileH: dto.singleTileH,
        singleTileV: dto.singleTileV,
        frames: dto.frames,
        playSpeed: dto.playSpeed,
        animationDuration: dto.frames * dto.playSpeed,
        sfxPath: dto.sfxPath,
        isInUse: false
    }

    return await repo.create(vfx);
}

//READ
export async function getAllVFX(repo: IVFXRepository): Promise<VFX[]> {
    return await repo.getAll();
}

export async function getVFXById(repo: IVFXRepository, id: string): Promise<VFX> {
    const vfx = await repo.getById(id);
    if (!vfx) {
        throw new VFXNotFoundError(id);
    }

    return vfx;
}

export async function getUnusedVFX(repo: IVFXRepository): Promise<VFX> {
    const vfx = await repo.getUnused();
    if (!vfx) {
        throw new VFXNotFoundError('No unused VFX found');
    }
    return vfx;
}