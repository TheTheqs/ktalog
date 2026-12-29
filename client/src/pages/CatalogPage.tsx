import { VfxCard } from "../components/VfxCard";
import { useState, useEffect } from "react";
import { getAllVfx } from "../services/vfx-api";
import type { VFX } from "../../../shared/models/vfx";

export function CatalogPage() {
    const [vfxList, setVfxList] = useState<VFX[]>([])
    const [search, setSearch] = useState('');
    const filteredList = vfxList.filter(vfx => vfx.name.toLowerCase().includes(search.toLowerCase()));

    useEffect(() => {
        document.title = search || 'Ktalog';
    }, [search]);
    
    useEffect(() => {
        async function loadVfx() {
            try{
                const data = await getAllVfx();
                setVfxList(data);
            } catch (err){
                if(err instanceof Error){
                    alert(err.message)
                } else {
                    alert('Failed to load VFX.')
                }
            }
        }
        loadVfx();
    }, []);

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