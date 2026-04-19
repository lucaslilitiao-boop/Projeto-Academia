import {
  Users,
  CheckCircle,
  DollarSign,
  Dumbbell,
  TrendingUp,
} from "lucide-react";

const stats = [
  { label: "Alunos Ativos", value: "248", icon: Users, trend: "+12%", color: "text-blue-400", bg: "bg-blue-500/10" },
  { label: "Check-ins Hoje", value: "37", icon: CheckCircle, trend: "+5%", color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { label: "Receita Mensal", value: "R$ 18.400", icon: DollarSign, trend: "+8%", color: "text-violet-400", bg: "bg-violet-500/10" },
  { label: "Treinos Ativos", value: "14", icon: Dumbbell, trend: "+2", color: "text-orange-400", bg: "bg-orange-500/10" },
];

const recentActivity = [
  { name: "João Silva", action: "fez check-in", time: "há 5 min", avatar: "J" },
  { name: "Maria Oliveira", action: "iniciou treino A", time: "há 12 min", avatar: "M" },
  { name: "Carlos Santos", action: "pagamento confirmado", time: "há 1h", avatar: "C" },
  { name: "Ana Costa", action: "fez check-in", time: "há 2h", avatar: "A" },
  { name: "Pedro Lima", action: "renovação de plano", time: "há 3h", avatar: "P" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-100">Dashboard</h2>
        <p className="text-sm text-slate-500 mt-0.5">
          Visão geral do seu negócio hoje.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-9 h-9 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <stat.icon size={17} className={stat.color} />
              </div>
              <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
                <TrendingUp size={11} />
                {stat.trend}
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-100">{stat.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-200">
            Atividade Recente
          </h3>
          <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
            Ver tudo
          </button>
        </div>
        <ul className="divide-y divide-slate-800/60">
          {recentActivity.map((item, i) => (
            <li key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-800/40 transition-colors">
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 shrink-0">
                {item.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-300 truncate">
                  <span className="font-medium text-slate-100">{item.name}</span>{" "}
                  <span className="text-slate-500">{item.action}</span>
                </p>
              </div>
              <span className="text-xs text-slate-600 shrink-0">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
