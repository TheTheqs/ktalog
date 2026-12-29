import type { VFX } from "../../../shared/models/vfx.js";
import type { CreateVFXDTO } from "../../../shared/models/vfx-dtos.js";

export async function getAllVfx(): Promise<VFX[]> {
    const response = await fetch('/vfx')

    if(!response.ok){
        throw new Error('Failed to load VFX.')
    }

    const data: VFX[] = await response.json();
    return data
}

export async function createVfx( dto: CreateVFXDTO): Promise<VFX> {
    const response = await fetch('vfx/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dto)
    });

    if(!response.ok) {
        throw new Error('Failed to create VFX.')
    }

    const data: VFX = await response.json();
    return data;
};