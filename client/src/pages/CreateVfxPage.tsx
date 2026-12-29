import { useState } from "react";
import { createVfx } from "../services/vfx-api";
import type { CreateVFXDTO } from "../../../shared/models/vfx-dtos";

const numericFields = [
    'orientationH',
    'orientationV',
    'singleTileH',
    'singleTileV',
    'frames',
    'playSpeed'
] as const;

export function CreateVfxPage() {
    const [dto, setDto] = useState<CreateVFXDTO>({
        name: '',
        path: '',
        orientationH: 1,
        orientationV: 1,
        singleTileH: 32,
        singleTileV: 32,
        frames: 1,
        playSpeed: 0.1,
        sfxPath: null
    });

    return (
        <form onSubmit={async e => {
            e.preventDefault();
            try {
                const vfx  = await createVfx(dto);
                console.log(vfx)
                alert('VFX created successfully!');
            } catch(err){
                if(err instanceof Error){
                    alert(err.message)
                } else {
                    alert('Failed to create VFX. Unexpected error.')
                }
            }
        }}
        >
            <h1>Create Vfx</h1>
            <label>
                NAME
                <input
                    value={dto.name}
                    onChange={e => setDto({...dto, name: e.target.value})}
                />
            </label>
            <label>
                PATH
                <input
                    value={dto.path}
                    onChange={e => setDto({...dto, path: e.target.value})}
                />
            </label>
            {numericFields.map(field => (
                <label key={field}>
                    {field.toUpperCase()}
                    <input
                        type="number"
                        value={dto[field]}
                        onChange={e => setDto({...dto, [field]: Number(e.target.value)})}
                    />
                </label>
            ))}
            <label>
                SFX PATH
                <input
                    value={dto.sfxPath ?? ''}
                    onChange={e => setDto({...dto, sfxPath: e.target.value || null})}
                />
            </label>

            <button type="submit">Create</button>
        </form>
    );
}