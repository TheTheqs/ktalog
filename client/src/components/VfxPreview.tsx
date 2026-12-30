import type { VFX } from "../../../shared/models/vfx";
import { useState, useEffect } from "react";

type VfxPreviewProps = {
    vfx: VFX
}

export function VfxPreview(props: VfxPreviewProps) {
    const [frame, setFrame] = useState(0);
    const vfx = props.vfx;
    const scale = Math.min(
        128 / vfx.singleTileH,
        128 / vfx.singleTileV
    )

    const width = vfx.singleTileH * scale;
    const height = vfx.singleTileV * scale;

    useEffect(() => {
        const timer = setInterval(() => {
            setFrame(current => (current + 1) % vfx.frames)
        }, vfx.playSpeed * 1000);
        return () => clearInterval(timer)
    });
    
    const column = frame % vfx.orientationH;
    const row = Math.floor (frame / vfx.orientationV);

    return(
        <div style = {{
            width: 128,
            height: 128,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'

        }}>
            <div style= {{
                width: width,
                height: height,
                backgroundImage: `url('${vfx.path}')`,
                backgroundSize: `${width * vfx.orientationH}px ${height * vfx.orientationV}px`,
                backgroundPosition: `${-column * width}px ${-row * height}px`,
                backgroundRepeat: 'no-repeat',
                imageRendering: 'pixelated'
            }} />
        </div>
    );
}