type VfxCardProps = {
    name: string;
    frames: number;
};

export function VfxCard(props: VfxCardProps) {
    return (
    <article>
        <h2>{props.name}</h2>
        <p>{props.frames} Frames</p>
    </article>)
}