import { Menu, X, Home, Calendar, Users, MapPin, Info } from "lucide-react";
import { useState } from "react";

const nav = [
  { id: "home", label: "Início", icon: Home },
  { id: "events", label: "Eventos", icon: Calendar },
  { id: "artists", label: "Artistas", icon: Users },
  { id: "spaces", label: "Espaços", icon: MapPin },
  { id: "about", label: "Sobre", icon: Info },
];

export default function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <button onClick={() => setPage("home")} className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-green-700 text-white flex items-center justify-center font-bold">CS</span>
          <span className="font-bold text-green-800 text-lg">Cultura Sinop</span>
        </button>
        <nav className="hidden md:flex gap-1">
          {nav.map((n) => {
            const Icon = n.icon;
            return (
              <button key={n.id} onClick={() => setPage(n.id)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition ${page === n.id ? "bg-green-100 text-green-800" : "text-gray-600 hover:bg-gray-100"}`}>
                <Icon size={16} /> {n.label}
              </button>
            );
          })}
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-3 flex flex-col gap-1">
          {nav.map((n) => {
            const Icon = n.icon;
            return (
              <button key={n.id} onClick={() => { setPage(n.id); setOpen(false); }}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium ${page === n.id ? "bg-green-100 text-green-800" : "text-gray-600 hover:bg-gray-100"}`}>
                <Icon size={16} /> {n.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
