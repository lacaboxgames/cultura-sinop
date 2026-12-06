import { useState } from "react";
import { artists, pendingArtistsNote } from "../data/artists";
import ArtistCard from "../components/ArtistCard";
import Modal from "../components/Modal";
import { Search } from "lucide-react";

export default function Artists() {
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null);
  const filtered = artists.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()) || a.area.toLowerCase().includes(q.toLowerCase()));
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Artistas e grupos culturais</h1>
      <div className="flex items-center gap-2 bg-white border rounded-lg px-3 mb-6 max-w-md">
        <Search size={16} className="text-gray-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pesquisar artistas..." className="py-2 flex-1 outline-none" />
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {filtered.map((a) => <ArtistCard key={a.id} artist={a} onOpen={setModal} />)}
      </div>
      {filtered.length === 0 && <p className="text-gray-500 mt-6">{pendingArtistsNote}</p>}
      <Modal item={modal} onClose={() => setModal(null)} />
    </main>
  );
}
