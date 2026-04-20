"use client"
import { useEffect, useState } from 'react';

const CAPITAIS_ESTACOES = [
  { nome: "Aracaju - SE", codigo: "A401" },
  { nome: "Belém - PA", codigo: "A201" },
  { nome: "Belo Horizonte - MG", codigo: "A502" },
  { nome: "Boa Vista - RR", codigo: "A801" },
  { nome: "Brasília - DF", codigo: "A001" },
  { nome: "Campo Grande - MS", codigo: "A702" },
  { nome: "Cuiabá - MT", codigo: "A901" },
  { nome: "Curitiba - PR", codigo: "A807" },
  { nome: "Florianópolis - SC", codigo: "A806" },
  { nome: "Fortaleza - CE", codigo: "A301" },
  { nome: "Goiânia - GO", codigo: "A002" },
  { nome: "João Pessoa - PB", codigo: "A305" },
  { nome: "Macapá - AP", codigo: "A203" },
  { nome: "Maceió - AL", codigo: "A402" },
  { nome: "Manaus - AM", codigo: "A101" },
  { nome: "Natal - RN", codigo: "A304" },
  { nome: "Palmas - TO", codigo: "A003" },
  { nome: "Porto Alegre - RS", codigo: "A801-RS" },
  { nome: "Porto Velho - RO", codigo: "A902" },
  { nome: "Recife - PE", codigo: "A301-PE" },
  { nome: "Rio Branco - AC", codigo: "A102" },
  { nome: "Rio de Janeiro - RJ", codigo: "A601" },
  { nome: "Salvador - BA", codigo: "A401-BA" },
  { nome: "São Luís - MA", codigo: "A202" },
  { nome: "São Paulo - SP", codigo: "A701" },
  { nome: "Teresina - PI", codigo: "A302" },
  { nome: "Vitória - ES", codigo: "A602" }
];

export default function Home() {
  const [clima, setClima] = useState(null);
  const [estacaoSelecionada, setEstacaoSelecionada] = useState("A701");
  const [loading, setLoading] = useState(true);

  const cidadeAtual = CAPITAIS_ESTACOES.find(c => c.codigo === estacaoSelecionada);

  useEffect(() => {
    async function carregar() {
      setLoading(true);
      const res = await fetch(`/api/clima?estacao=${estacaoSelecionada}`);
      const data = await res.json();
      setClima(data);
      setLoading(false);
    }
    carregar();
  }, [estacaoSelecionada]);

  return (
    <main className="min-h-screen bg-slate-100 flex flex-col items-center p-6 font-sans">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-blue-900">Dashboard Meteorológico</h1>
      </header>

      <div className="w-full max-w-md mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2 font-bold uppercase tracking-tighter">
          Selecione a Capital:
        </label>
        <select 
          className="w-full p-4 rounded-xl border-none shadow-lg focus:ring-2 focus:ring-blue-500 bg-white cursor-pointer text-gray-800 font-medium"
          value={estacaoSelecionada}
          onChange={(e) => setEstacaoSelecionada(e.target.value)}
        >
          {CAPITAIS_ESTACOES.map((cidade) => (
            <option key={cidade.nome} value={cidade.codigo}>
              {cidade.nome}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-6 text-center">
        <h2 className="text-3xl font-black text-blue-700 tracking-tight">
          {cidadeAtual?.nome}
        </h2>
      </div>

      {loading ? (
        <div className="py-20 animate-pulse text-blue-500 font-bold italic">A atualizar...</div>
      ) : clima && (
        <div className="bg-blue-50 p-10 rounded-3xl shadow-2xl border border-white w-full max-w-md text-center">
          <h3 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-6 border-b border-blue-100 pb-2">
            Condições Atuais
          </h3>
          
          <div className="text-8xl font-black text-blue-600 mb-8">
            {clima.TEM_AR}°C
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/80 p-5 rounded-2xl shadow-inner">
              <p className="text-[10px] text-gray-400 uppercase font-black mb-1">Umidade</p>
              <p className="text-2xl font-bold text-gray-800">{clima.UMD_INST}%</p>
            </div>
            <div className="bg-white/80 p-5 rounded-2xl shadow-inner">
              <p className="text-[10px] text-gray-400 uppercase font-black mb-1">Vento</p>
              <p className="text-2xl font-bold text-gray-800">{clima.VEN_VEL} <span className="text-xs">km/h</span></p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}