import { VfxCard } from "../components/VfxCard";
import { useState, useEffect } from "react";

export function CatalogPage() {
    const vfxList = [
        { id: 1, name: "FireSpell", frames: 18 },
        { id: 2, name: "IceShard", frames: 12 },
    ];

    const [search, setSearch] = useState('');
    const filteredList = vfxList.filter(vfx => vfx.name.toLowerCase().includes(search.toLowerCase()));

    useEffect(() => {
        document.title = search || 'Ktalog';
    }, [search]);
    
    return (
        <main>
            <h1>Ktalog</h1>
            <input
            type="text"
            placeholder="Search VFX..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />
            {filteredList.length === 0 && <p>No VFX found.</p>}
            {filteredList.map(vfx => (
                <VfxCard key={vfx.id} name={vfx.name} frames={vfx.frames}/>
            ))}
        </main>
    );
}