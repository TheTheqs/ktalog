export class VFXValidationError extends Error {
    constructor(message: string) {
        super(message);
    }
}

export class VFXNotFoundError extends Error {
    constructor(id: string) {
        super(`VFX not found: ${id}`);
    }
}

export class VFXAlreadyExistsError extends Error {
    constructor(path: string) {
        super(`VFX already exists: ${path}`);
    }
}

export class VFXInUseError extends Error {
    constructor(id: string) {
        super(`VFX is in use and cannot be deleted: ${id}`);
    }
}