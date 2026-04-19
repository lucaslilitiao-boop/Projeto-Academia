export default function Home() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-sm text-gray-500 mt-1">
          Use o seletor no topo para alternar entre Aluno e Gestor.
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Alunos Ativos", value: "248", icon: "👥", color: "bg-blue-50 text-blue-700" },
          { label: "Check-ins Hoje", value: "37", icon: "✅", color: "bg-green-50 text-green-700" },
          { label: "Receita Mensal", value: "R$ 18.400", icon: "💰", color: "bg-orange-50 text-orange-700" },
          { label: "Treinos Ativos", value: "14", icon: "🏋️", color: "bg-purple-50 text-purple-700" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${stat.color} text-xl mb-3`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800 text-sm">Atividade Recente</h3>
        </div>
        <ul className="divide-y divide-gray-50">
          {[
            { name: "João Silva", action: "fez check-in", time: "há 5 min" },
            { name: "Maria Oliveira", action: "iniciou treino A", time: "há 12 min" },
            { name: "Carlos Santos", action: "pagamento recebido", time: "há 1h" },
            { name: "Ana Costa", action: "fez check-in", time: "há 2h" },
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3 px-4 py-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-600 shrink-0">
                {item.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800 truncate">
                  <span className="font-medium">{item.name}</span>{" "}
                  <span className="text-gray-500">{item.action}</span>
                </p>
              </div>
              <span className="text-xs text-gray-400 shrink-0">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
