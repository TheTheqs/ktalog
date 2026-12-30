import type { VFX } from "../../../shared/models/vfx"
import { VfxPreview } from "./VfxPreview"

type VfxCardProps = {
    vfx: VFX
}

export function VfxCard(props: VfxCardProps) {
    return (
    <article>
        <VfxPreview vfx={props.vfx} />
        <h2>{props.vfx.name}</h2>
    </article>)
}