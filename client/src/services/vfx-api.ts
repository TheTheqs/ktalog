import type { VFX } from "../../../shared/models/vfx.js"

export async function getAllVfx(): Promise<VFX[]> {
    const response = await fetch('/vfx')

    if(!response.ok){
        throw new Error('Failed to load VFX.')
    }

    const data: VFX[] = await response.json();
    return data
}