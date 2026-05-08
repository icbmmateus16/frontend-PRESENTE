import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from 'recharts';
import { TrendingUp, AlertTriangle, Users, Sparkles, GraduationCap, Target, Activity, Brain } from 'lucide-react';

const SCREENS = ['dashboard', 'perfil', 'risco'] as const;
type Screen = (typeof SCREENS)[number];

const sparkline = [
  { m: 'Jul', v: 6 },
  { m: 'Ago', v: 8 },
  { m: 'Set', v: 12 },
  { m: 'Out', v: 17 },
  { m: 'Nov', v: 19 },
];

const studentTrend = [
  { m: 'Ago', f: 85, n: 6.5 },
  { m: 'Set', f: 72, n: 5.8 },
  { m: 'Out', f: 60, n: 4.5 },
  { m: 'Nov', f: 58, n: 4.2 },
];

const riskScore = [{ name: 'risco', score: 87, fill: 'hsl(var(--risk-high))' }];

/* ------------------------------------------------------------------ */
/* TELA 1: DASHBOARD                                                   */
/* ------------------------------------------------------------------ */
const DashboardScreen = () => (
  <div className="grid grid-cols-12">
    {/* Sidebar mock */}
    <div className="col-span-3 border-r border-white/5 bg-black/30 p-4">
      <div className="mb-5 leading-tight">
        <p className="font-display text-[13px] font-extrabold tracking-tight text-white">
          PRESENTE<span className="text-gradient-brand">!</span>
        </p>
        <p className="text-[8px] uppercase tracking-widest text-zinc-600">Prevenção de Evasão</p>
      </div>
      <div className="space-y-1">
        {[
          { label: 'Visão Geral', active: true },
          { label: 'Alunos' },
          { label: 'Risco & Alertas' },
          { label: 'Intervenções' },
          { label: 'Relatórios' },
        ].map(item => (
          <div
            key={item.label}
            className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[11px] transition-colors ${
              item.active ? 'bg-white/[0.06] text-white' : 'text-zinc-500'
            }`}
          >
            <span className={`h-1 w-1 rounded-full ${item.active ? 'bg-accent shadow-[0_0_6px_hsl(var(--accent))]' : 'bg-white/20'}`} />
            {item.label}
          </div>
        ))}
      </div>
    </div>

    {/* Main */}
    <div className="col-span-9 p-5">
      <p className="mb-3 text-[10px] uppercase tracking-widest text-zinc-500">Dashboard executivo · Nov/2025</p>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-2.5">
        {[
          { label: 'Monitorados', value: '1.247', icon: Users },
          { label: 'Alto Risco', value: '18%', icon: AlertTriangle, color: 'text-[hsl(var(--risk-high))]' },
          { label: 'Inadimpl.', value: '87', icon: AlertTriangle, color: 'text-[hsl(var(--risk-medium))]' },
          { label: 'Predição IA', value: '−4%', icon: TrendingUp, color: 'text-[hsl(var(--success))]' },
        ].map(k => (
          <div key={k.label} className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-wider text-zinc-500">{k.label}</span>
              <k.icon className="h-3 w-3 text-zinc-600" />
            </div>
            <p className={`mt-1 font-display text-base font-bold num-display ${k.color || 'text-white'}`}>{k.value}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="mt-3 rounded-lg border border-white/5 bg-white/[0.02] p-3">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-[10px] font-semibold text-white">Evolução · alunos em alto risco</span>
          <span className="flex items-center gap-1 text-[9px] text-zinc-500">
            <Sparkles className="h-2.5 w-2.5 text-accent" /> ML ativo
          </span>
        </div>
        <ResponsiveContainer width="100%" height={130}>
          <AreaChart data={sparkline} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id="mockGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.55} />
                <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="m" tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.45)' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.45)' }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15,15,18,0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                fontSize: 11,
              }}
            />
            <Area type="monotone" dataKey="v" stroke="hsl(var(--accent))" strokeWidth={1.6} fill="url(#mockGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* List */}
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
          <span className="text-[9px] font-semibold uppercase tracking-wider text-zinc-500">Top prioridades</span>
          <div className="mt-2 space-y-1.5">
            {[
              { name: 'Ana S.', risk: 'Alto', color: 'bg-[hsl(var(--risk-high))]' },
              { name: 'Diego F.', risk: 'Alto', color: 'bg-[hsl(var(--risk-high))]' },
              { name: 'Bruno M.', risk: 'Médio', color: 'bg-[hsl(var(--risk-medium))]' },
            ].map(s => (
              <div key={s.name} className="flex items-center justify-between text-[10px]">
                <span className="flex items-center gap-1.5 text-white">
                  <span className={`h-1.5 w-1.5 rounded-full ${s.color}`} />
                  {s.name}
                </span>
                <span className="text-zinc-500">{s.risk}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
          <span className="text-[9px] font-semibold uppercase tracking-wider text-zinc-500">Alertas recentes</span>
          <div className="mt-2 space-y-1.5 text-[10px]">
            <div className="text-white">Queda de frequência <span className="text-zinc-500">— Ana S.</span></div>
            <div className="text-white">Inadimplência <span className="text-zinc-500">— Diego F.</span></div>
            <div className="text-zinc-500">Nota despencou — Bruno M.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* TELA 2: PERFIL DO ALUNO                                             */
/* ------------------------------------------------------------------ */
const PerfilScreen = () => (
  <div className="grid grid-cols-12 p-5">
    <div className="col-span-12 mb-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-brand text-white font-bold">
          AS
        </div>
        <div>
          <p className="font-display text-base font-bold text-white">Ana S.</p>
          <p className="text-[11px] text-zinc-500">3A-INFO · Informática · ALU001</p>
        </div>
      </div>
      <span className="rounded-full border border-[hsl(var(--risk-high))]/30 bg-[hsl(var(--risk-high))]/10 px-2.5 py-1 text-[10px] font-semibold text-[hsl(var(--risk-high))]">
        ● Alto Risco
      </span>
    </div>

    <div className="col-span-7 pr-3">
      <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-[10px] font-semibold text-white">Frequência & Nota · 4 meses</span>
          <span className="text-[9px] text-zinc-500">↓ tendência crítica</span>
        </div>
        <ResponsiveContainer width="100%" height={140}>
          <AreaChart data={studentTrend} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id="freqG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="notaG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.45} />
                <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="m" tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.45)' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.45)' }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15,15,18,0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8,
                fontSize: 11,
              }}
            />
            <Area type="monotone" dataKey="f" stroke="hsl(var(--primary))" strokeWidth={1.6} fill="url(#freqG)" name="Freq %" />
            <Area type="monotone" dataKey="n" stroke="hsl(var(--accent))" strokeWidth={1.6} fill="url(#notaG)" name="Nota" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { label: 'Frequência', value: '58%', color: 'text-[hsl(var(--risk-high))]' },
          { label: 'Nota média', value: '4.2', color: 'text-[hsl(var(--risk-high))]' },
          { label: 'Participação', value: '30%', color: 'text-[hsl(var(--risk-high))]' },
        ].map(s => (
          <div key={s.label} className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5 text-center">
            <p className={`font-display text-sm font-bold num-display ${s.color}`}>{s.value}</p>
            <p className="mt-0.5 text-[9px] uppercase tracking-wider text-zinc-500">{s.label}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="col-span-5 pl-3">
      <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
        <div className="mb-2 flex items-center gap-1.5">
          <Brain className="h-3 w-3 text-accent" />
          <span className="text-[10px] font-semibold text-white">Por que está em risco</span>
        </div>
        <div className="space-y-2">
          {[
            { f: 'Baixa frequência', w: 92 },
            { f: 'Inadimplência', w: 78 },
            { f: 'Queda de nota', w: 64 },
            { f: 'Distância', w: 35 },
          ].map(item => (
            <div key={item.f}>
              <div className="mb-1 flex justify-between text-[9px]">
                <span className="text-zinc-400">{item.f}</span>
                <span className="font-mono text-zinc-500">{item.w}</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--accent))]"
                  style={{ width: `${item.w}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-accent/15 bg-accent/[0.04] p-3">
        <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold text-accent">
          <Target className="h-3 w-3" /> Ação recomendada
        </div>
        <p className="text-[10px] leading-relaxed text-zinc-300">
          Contato com família + apoio de transporte. Negociar débitos e revisar carga em 2 semanas.
        </p>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* TELA 3: RISCO & ALERTAS                                             */
/* ------------------------------------------------------------------ */
const RiscoScreen = () => (
  <div className="grid grid-cols-12 p-5">
    <div className="col-span-12 mb-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Activity className="h-4 w-4 text-accent" />
        <p className="font-display text-sm font-bold text-white">Console de Risco · Modelo XGBoost + NN</p>
      </div>
      <span className="text-[10px] font-mono text-zinc-500">treinado: 2025-11-15</span>
    </div>

    <div className="col-span-5 pr-3">
      <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Score de risco · Ana S.</p>
        <ResponsiveContainer width="100%" height={130}>
          <RadialBarChart cx="50%" cy="50%" innerRadius="65%" outerRadius="100%" data={riskScore} startAngle={90} endAngle={-270}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar dataKey="score" cornerRadius={20} background={{ fill: 'rgba(255,255,255,0.04)' }} />
          </RadialBarChart>
        </ResponsiveContainer>
        <p className="-mt-20 font-display text-3xl font-bold num-display text-[hsl(var(--risk-high))]">87</p>
        <p className="mt-16 text-[9px] text-zinc-500">de 100 · alto risco</p>
      </div>
    </div>

    <div className="col-span-7 pl-3">
      <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-[10px] font-semibold text-white">Importância de variáveis (SHAP)</span>
          <span className="text-[9px] text-zinc-500">contribuição</span>
        </div>
        <div className="space-y-1.5">
          {[
            { f: 'Frequência', w: 32, color: 'hsl(var(--primary))' },
            { f: 'Nota média', w: 24, color: 'hsl(var(--accent))' },
            { f: 'Situação financeira', w: 18, color: 'hsl(var(--risk-medium))' },
            { f: 'Participação', w: 12, color: 'hsl(var(--success))' },
            { f: 'Distância', w: 8, color: 'hsl(var(--info))' },
          ].map(item => (
            <div key={item.f} className="flex items-center gap-2">
              <span className="w-28 text-[9px] text-zinc-400">{item.f}</span>
              <div className="flex-1 h-1.5 overflow-hidden rounded-full bg-white/[0.04]">
                <div className="h-full rounded-full" style={{ width: `${item.w * 2.8}%`, backgroundColor: item.color }} />
              </div>
              <span className="w-8 text-right text-[9px] font-mono text-zinc-400">{item.w}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { l: 'Acurácia', v: '92%' },
          { l: 'F1-score', v: '0.89' },
          { l: 'Features', v: '47' },
        ].map(s => (
          <div key={s.l} className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5 text-center">
            <p className="font-display text-sm font-bold text-white num-display">{s.v}</p>
            <p className="mt-0.5 text-[9px] uppercase tracking-wider text-zinc-500">{s.l}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* CONTAINER                                                           */
/* ------------------------------------------------------------------ */
const screenLabels: Record<Screen, { title: string; icon: typeof GraduationCap }> = {
  dashboard: { title: 'presente.app — Visão Geral', icon: GraduationCap },
  perfil: { title: 'presente.app — Perfil · Ana S.', icon: Users },
  risco: { title: 'presente.app — Risco & Modelo IA', icon: Brain },
};

export const DashboardMockup = () => {
  const [active, setActive] = useState<Screen>('dashboard');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const idx = SCREENS.indexOf(active);
    const t = setTimeout(() => setActive(SCREENS[(idx + 1) % SCREENS.length]), 5500);
    return () => clearTimeout(t);
  }, [active, paused]);

  const renderScreen = () => {
    switch (active) {
      case 'dashboard': return <DashboardScreen />;
      case 'perfil': return <PerfilScreen />;
      case 'risco': return <RiscoScreen />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative mx-auto mt-14 w-full max-w-5xl overflow-x-auto pb-1 sm:mt-20"
    >
      <div className="mock-window__glow" />
      <div className="mock-window min-w-[720px] sm:min-w-0">
        <div className="mock-window__header">
          <div className="mock-window__dots">
            <span className="mock-window__dot" />
            <span className="mock-window__dot" />
            <span className="mock-window__dot" />
          </div>
          <span className="mock-window__title flex-1 text-center">{screenLabels[active].title}</span>
          <span className="text-[10px] font-mono text-zinc-600">demo</span>
        </div>

        <div className="relative min-h-[420px] overflow-hidden sm:min-h-[460px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tab indicator */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-t border-white/5 bg-black/30 py-3">
          {SCREENS.map(s => {
            const Icon = screenLabels[s].icon;
            const isActive = s === active;
            return (
              <button
                key={s}
                onClick={() => { setActive(s); setPaused(true); setTimeout(() => setPaused(false), 12000); }}
                className={`group flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-medium transition-all ${
                  isActive
                    ? 'border-white/20 bg-white/[0.06] text-white'
                    : 'border-white/[0.05] bg-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Icon className={`h-3 w-3 ${isActive ? 'text-accent' : ''}`} />
                <span className="capitalize">{s === 'dashboard' ? 'Visão Geral' : s === 'perfil' ? 'Perfil do Aluno' : 'Risco & IA'}</span>
                {isActive && !paused && (
                  <span className="ml-1 inline-flex h-1 w-6 overflow-hidden rounded-full bg-white/10">
                    <motion.span
                      key={`progress-${active}`}
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 5.5, ease: 'linear' }}
                      className="h-full bg-gradient-brand"
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
