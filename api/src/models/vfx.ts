export type VFX = {
    id: string;
    path: string;
    name: string;
    orientationH: number;
    orientationV: number;
    singleTileH: number;
    singleTileV: number;
    frames: number;
    playSpeed: number;
    animationDuration: number;
    sfxPath: string | null;
    isInUse: boolean; 
}