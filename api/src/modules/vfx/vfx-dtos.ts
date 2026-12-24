export type CreateVFXDTO = {
    path: string;
    name: string;
    orientationH: number;
    orientationV: number;
    singleTileH: number;
    singleTileV: number;
    frames: number;
    playSpeed: number;
    sfxPath: string | null;
};

export type UpdateVFXDTO = CreateVFXDTO;