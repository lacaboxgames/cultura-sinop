import { Share2 } from "lucide-react";

export default function ArtistCard({ artist, onOpen }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden text-center p-4">
      <img src={artist.image} alt={artist.name} className="w-24 h-24 rounded-full mx-auto object-cover" />
      <h3 className="font-bold text-gray-800 mt-3">{artist.name}</h3>
      <span className="text-xs text-yellow-700 bg-yellow-100 px-2 py-1 rounded mt-1 inline-block">{artist.area}</span>
      <p className="text-sm text-gray-600 mt-2 line-clamp-3">{artist.description}</p>
      <button onClick={() => onOpen(artist)} className="mt-3 text-sm text-green-700 font-medium hover:underline">Ver mais</button>
    </div>
  );
}
