import type { VFX } from "../../../shared/models/vfx.js";
import type { CreateVFXDTO } from "../../../shared/models/vfx-dtos.js";

export async function getAllVfx(): Promise<VFX[]> {
    const response = await fetch('/vfx')

    const body = await response.json();

    if(!response.ok){
        throw new Error(body.error);
    }

    return body as VFX[];
}

export async function createVfx( dto: CreateVFXDTO): Promise<VFX> {
    const response = await fetch('vfx/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dto)
    });

    const body = await response.json();

    if (!response.ok) {
        throw new Error(body.error);
    }

    return body as VFX;
};