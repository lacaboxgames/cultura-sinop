import { Calendar, MapPin, Share2 } from "lucide-react";

export default function EventCard({ event, onOpen }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <img src={event.image} alt={event.title} className="w-full h-40 object-cover" />
      <div className="p-4">
        <span className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded">{event.category}</span>
        <h3 className="font-bold text-gray-800 mt-2">{event.title}</h3>
        <div className="flex items-center gap-1 text-sm text-gray-500 mt-2"><Calendar size={14} /> {event.date} · {event.time}</div>
        <div className="flex items-center gap-1 text-sm text-gray-500"><MapPin size={14} /> {event.location}</div>
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{event.description}</p>
        <div className="flex gap-2 mt-3">
          <button onClick={() => onOpen(event)} className="text-sm bg-green-700 text-white px-3 py-1 rounded-lg hover:bg-green-800">Detalhes</button>
          <button onClick={() => navigator.share?.({ title: event.title, text: event.description })} className="text-sm border px-3 py-1 rounded-lg flex items-center gap-1"><Share2 size={14} /> Compartilhar</button>
        </div>
      </div>
    </div>
  );
}
