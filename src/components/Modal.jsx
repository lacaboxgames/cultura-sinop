import { X } from "lucide-react";

export default function Modal({ item, onClose }) {
  if (!item) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-lg w-full p-6 relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"><X /></button>
        {item.image && <img src={item.image} alt={item.title || item.name} className="w-full h-48 object-cover rounded-lg mb-4" />}
        <h2 className="text-xl font-bold text-gray-800">{item.title || item.name}</h2>
        <p className="text-sm text-gray-600 mt-2">{item.description}</p>
        {item.date && <p className="text-sm mt-2"><b>Data:</b> {item.date} {item.time}</p>}
        {item.location && <p className="text-sm"><b>Local:</b> {item.location}</p>}
        {item.address && <p className="text-sm"><b>Endereço:</b> {item.address}</p>}
        {item.area && <p className="text-sm"><b>Área:</b> {item.area}</p>}
        {item.source && <p className="text-xs text-gray-400 mt-3"><b>Fonte:</b> {item.source}</p>}
      </div>
    </div>
  );
}
