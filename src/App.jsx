import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Events from "./pages/Events";
import Artists from "./pages/Artists";
import Spaces from "./pages/Spaces";
import About from "./pages/About";

export default function App() {
  const [page, setPage] = useState("home");
  const render = () => {
    switch (page) {
      case "events": return <Events />;
      case "artists": return <Artists />;
      case "spaces": return <Spaces />;
      case "about": return <About />;
      default: return <Home setPage={setPage} />;
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar page={page} setPage={setPage} />
      <div className="flex-1">{render()}</div>
      <Footer />
    </div>
  );
}
