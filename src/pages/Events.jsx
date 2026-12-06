import { useState } from "react";
import { events, categories, pendingNote } from "../data/events";
import EventCard from "../components/EventCard";
import Modal from "../components/Modal";
import { Search } from "lucide-react";

export default function Events() {
  const [cat, setCat] = useState("Todos");
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null);
  const filtered = events.filter((e) =>
    (cat === "Todos" || e.category === cat) &&
    e.title.toLowerCase().includes(q.toLowerCase())
  );
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Eventos culturais</h1>
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="flex items-center gap-2 bg-white border rounded-lg px-3 flex-1">
          <Search size={16} className="text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pesquisar eventos..." className="py-2 flex-1 outline-none" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`px-3 py-2 rounded-lg text-sm ${cat === c ? "bg-green-700 text-white" : "bg-white border"}`}>{c}</button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {filtered.map((e) => <EventCard key={e.id} event={e} onOpen={setModal} />)}
      </div>
      {filtered.length === 0 && <p className="text-gray-500 mt-6">Nenhum evento encontrado.</p>}
      <p className="text-xs text-gray-400 mt-6">{pendingNote}</p>
      <Modal item={modal} onClose={() => setModal(null)} />
    </main>
  );
}
