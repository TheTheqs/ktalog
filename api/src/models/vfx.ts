export type VFX = {
    id: string;
    path: string;
    name: string;
    orientationH: number;
    orientationV: number;
    frames: number;
    playSpeed: number;
    sfxPath: string | null;
    isInUse: boolean; 
}