import { Send } from "lucide-react";
import { useState } from "react";

export default function About() {
  const [form, setForm] = useState({ name: "", type: "Evento", desc: "" });
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Sobre o projeto</h1>
      <p className="text-gray-700 leading-relaxed">
        O Cultura Sinop é um projeto de extensão universitária do curso de Ciência da Computação (Projeto de Extensão II),
        vinculado ao Programa de Ação e Difusão Cultural da Ampli. Tem como objetivo facilitar o acesso da população às
        informações culturais de Sinop/MT, valorizando artistas, eventos e espaços culturais.
      </p>
      <p className="text-gray-700 leading-relaxed mt-3">
        A plataforma demonstra como a tecnologia pode contribuir para a difusão cultural, ampliando o acesso à informação
        e incentivando a participação da comunidade. Relaciona-se aos ODS 4, 10 e 11 da ONU, sem afirmar resultados sociais ainda não comprovados.
      </p>
      <h2 className="text-xl font-bold text-gray-800 mt-6 mb-3">Sugerir evento ou artista</h2>
      {sent ? <p className="text-green-700 font-medium">Sugestão enviada (demonstração). Obrigado!</p> : (
        <form onSubmit={submit} className="bg-white shadow rounded-xl p-5 space-y-3">
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Seu nome" className="w-full border rounded-lg px-3 py-2" />
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full border rounded-lg px-3 py-2">
            <option>Evento</option><option>Artista</option>
          </select>
          <textarea required value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="Descrição da sugestão" className="w-full border rounded-lg px-3 py-2" rows={4} />
          <button type="submit" className="flex items-center gap-2 bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800"><Send size={16} /> Enviar</button>
        </form>
      )}
    </main>
  );
}
