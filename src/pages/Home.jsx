import { events } from "../data/events";
import { artists, pendingArtistsNote } from "../data/artists";
import EventCard from "../components/EventCard";
import ArtistCard from "../components/ArtistCard";
import Modal from "../components/Modal";
import { Calendar, Music, Palette, BookOpen, Sparkles } from "lucide-react";
import { useState } from "react";

export default function Home({ setPage }) {
  const [modal, setModal] = useState(null);
  const featured = events.slice(0, 3);
  const featuredArtists = artists.slice(0, 3);
  const cats = [
    { label: "Música", icon: Music },
    { label: "Teatro", icon: Sparkles },
    { label: "Artes Visuais", icon: Palette },
    { label: "Literatura", icon: BookOpen },
    { label: "Dança", icon: Calendar },
  ];
  return (
    <main>
      <section className="bg-gradient-to-br from-green-700 to-green-500 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold">A cultura de Sinop acontece aqui</h1>
          <p className="mt-4 text-lg opacity-90">Portal cultural para divulgar eventos, artistas e espaços de Sinop/MT.</p>
          <button onClick={() => setPage("events")} className="mt-6 bg-yellow-400 text-green-900 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-300 transition">Ver eventos</button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Eventos em destaque</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {featured.map((e) => <EventCard key={e.id} event={e} onOpen={setModal} />)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Categorias culturais</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {cats.map((c) => {
            const Icon = c.icon;
            return (
              <button key={c.label} onClick={() => setPage("events")} className="bg-white shadow rounded-xl p-4 flex flex-col items-center gap-2 hover:shadow-md transition">
                <Icon className="text-green-700" /> <span className="text-sm font-medium">{c.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Artistas em destaque</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {featuredArtists.length === 0 ? <p className="text-gray-500 col-span-3">{pendingArtistsNote}</p> : featuredArtists.map((a) => <ArtistCard key={a.id} artist={a} onOpen={setModal} />)}
        </div>
      </section>
      <Modal item={modal} onClose={() => setModal(null)} />
    </main>
  );
}
