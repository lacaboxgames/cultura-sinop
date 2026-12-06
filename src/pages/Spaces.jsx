import { spaces } from "../data/artists";
import SpaceCard from "../components/SpaceCard";

export default function Spaces() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Espaços culturais</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {spaces.map((s) => <SpaceCard key={s.id} space={s} />)}
      </div>
    </main>
  );
}
