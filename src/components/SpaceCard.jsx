import { MapPin } from "lucide-react";

export default function SpaceCard({ space }) {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="font-bold text-gray-800 flex items-center gap-2"><MapPin size={18} className="text-green-700" /> {space.name}</h3>
      <p className="text-sm text-gray-500 mt-1">{space.address}</p>
      <p className="text-sm text-gray-600 mt-2">{space.description}</p>
    </div>
  );
}
