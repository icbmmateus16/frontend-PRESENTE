import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiskLevel } from '@/data/mockData';
import { useDemoData } from '@/contexts/DemoContext';
import { RiskBadge, FinancialBadge, HelpCard } from '@/components/shared/Badges';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useSearchParams } from 'react-router-dom';
import {
  UserCheck, Phone, Calendar, AlertTriangle, TrendingDown, TrendingUp, Search, Mail,
  Brain, Target, BookOpen,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative overflow-hidden rounded-xl border border-white/[0.06] bg-card/40 backdrop-blur-md ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) => (
  <div className="flex items-baseline justify-between border-b border-white/[0.05] px-5 py-4">
    <div>
      <p className="font-display text-sm font-semibold text-white">{title}</p>
      {subtitle && <p className="mt-0.5 text-[11px] text-zinc-500">{subtitle}</p>}
    </div>
    {right}
  </div>
);

const initialsOf = (nome: string) => nome.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();

const Alunos = () => {
  const [searchParams] = useSearchParams();
  const { students } = useDemoData();
  const initialId = searchParams.get('id') || students[0]?.id || '';
  const [selectedId, setSelectedId] = useState(initialId);
  const [filterRisk, setFilterRisk] = useState<RiskLevel | 'todos'>('todos');
  const [search, setSearch] = useState('');

  const filtered = students.filter(s => {
    if (filterRisk !== 'todos' && s.risco !== filterRisk) return false;
    if (search && !s.nome.toLowerCase().includes(search.toLowerCase()) && !s.id.includes(search)) return false;
    return true;
  });
  const selected = students.find(s => s.id === selectedId) ?? students.find(s => s.id === initialId) ?? students[0];

  const actions = [
    { label: 'Contato com família sobre frequência', checked: false },
    { label: 'Encaminhar para reforço escolar', checked: false },
    { label: 'Verificar situação financeira', checked: false },
  ];

  // Radar data — student vs class average (simulado)
  const radarData = [
    { axis: 'Frequência', aluno: selected.frequencia, media: 82 },
    { axis: 'Nota', aluno: selected.notaMedia * 10, media: 70 },
    { axis: 'Participação', aluno: selected.participacao, media: 70 },
    { axis: 'Pontualidade', aluno: Math.max(40, selected.frequencia - 5), media: 78 },
    { axis: 'Engajamento', aluno: selected.participacao + 5, media: 72 },
  ];

  const riskGradient = selected.risco === 'alto'
    ? 'from-[hsl(var(--risk-high))] to-[#7a1414]'
    : selected.risco === 'medio'
    ? 'from-[hsl(var(--risk-medium))] to-[#8a4a06]'
    : 'from-[hsl(var(--risk-low))] to-[#0a5e3e]';

  return (
    <div className="flex flex-col gap-4 lg:h-[calc(100vh-7rem)] lg:flex-row lg:gap-5">
      {/* LEFT: Student list */}
      <motion.aside
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: REVEAL_EASE }}
        className="flex w-full flex-col lg:w-[420px] lg:shrink-0"
      >
        <Card className="flex h-full flex-col">
          <div className="border-b border-white/[0.05] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                  <BookOpen className="h-4 w-4 text-accent" />
                  Diretório de alunos
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-500">{filtered.length} de {students.length} resultados</p>
              </div>
            </div>
            <div className="relative mb-2.5">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Buscar nome ou ID..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="h-8 w-full rounded-md border border-white/[0.06] bg-white/[0.02] pl-8 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-accent/50"
              />
            </div>
            <div className="flex gap-1">
              {(['todos', 'alto', 'medio', 'baixo'] as const).map(r => (
                <button
                  key={r}
                  onClick={() => setFilterRisk(r)}
                  className={`flex-1 rounded-md px-2 py-1 text-[10px] font-medium uppercase tracking-wider transition-colors ${
                    filterRisk === r
                      ? 'bg-white text-background'
                      : 'border border-white/[0.06] bg-white/[0.02] text-zinc-400 hover:text-white'
                  }`}
                >
                  {r === 'todos' ? 'Todos' : r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="divide-y divide-white/[0.04]">
              {filtered.map((s, idx) => {
                const isActive = selectedId === s.id;
                return (
                  <motion.button
                    key={s.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.4, ease: REVEAL_EASE }}
                    onClick={() => setSelectedId(s.id)}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                      isActive ? 'bg-white/[0.05]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 h-9 w-0.5 -translate-y-1 rounded-r-full bg-gradient-to-b from-[hsl(var(--primary))] to-[hsl(var(--accent))]" />
                    )}
                    <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br ${riskGradient.replace('from-[', 'from-[').replace('to-[', 'to-[').replace('hsl(var(--risk-high))', s.risco === 'alto' ? 'hsl(var(--risk-high))' : s.risco === 'medio' ? 'hsl(var(--risk-medium))' : 'hsl(var(--risk-low))')} font-display text-[11px] font-bold text-white`}>
                      {initialsOf(s.nome)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="truncate text-xs font-semibold text-white">{s.nome}</p>
                        <span className="font-mono text-[9px] text-zinc-600">{s.id}</span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-3 text-[10px] text-zinc-500">
                        <span>{s.turma}</span>
                        <span className="font-mono">f {s.frequencia}%</span>
                        <span className="font-mono">n {s.notaMedia}</span>
                      </div>
                    </div>
                    <RiskBadge risk={s.risco} />
                  </motion.button>
                );
              })}
            </div>
          </div>
        </Card>
      </motion.aside>

      {/* RIGHT: Student profile */}
      <div className="flex-1 overflow-visible lg:overflow-y-auto lg:pr-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: REVEAL_EASE }}
            className="space-y-4"
          >
            {/* Hero do perfil */}
            <Card className="relative">
              <div className={`absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${riskGradient} opacity-10 blur-3xl`} />
              <div className="relative p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${riskGradient} font-display text-base font-bold text-white shadow-lg`}>
                      {initialsOf(selected.nome)}
                    </div>
                    <div>
                      <h1 className="font-display text-2xl font-bold tracking-tight text-white">{selected.nome}</h1>
                      <p className="mt-0.5 flex items-center gap-2 text-xs text-zinc-500">
                        <span className="font-mono">{selected.id}</span>
                        <span>·</span>
                        <span>{selected.turma}</span>
                        <span>·</span>
                        <span>{selected.curso}</span>
                      </p>
                    </div>
                  </div>
                  <RiskBadge risk={selected.risco} size="md" />
                </div>

                {/* Metric chips */}
                <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
                  {[
                    {
                      label: 'Frequência',
                      value: `${selected.frequencia}%`,
                      crit: selected.frequencia < 65,
                      icon: Calendar,
                    },
                    {
                      label: 'Nota média',
                      value: selected.notaMedia.toFixed(1),
                      crit: selected.notaMedia < 5,
                      icon: TrendingDown,
                    },
                    {
                      label: 'Participação',
                      value: `${selected.participacao}%`,
                      crit: selected.participacao < 40,
                      icon: TrendingUp,
                    },
                    {
                      label: 'Financeiro',
                      value: <FinancialBadge status={selected.statusFinanceiro} />,
                      crit: selected.statusFinanceiro === '2_mais',
                      icon: AlertTriangle,
                    },
                  ].map(m => (
                    <div
                      key={m.label}
                      className={`rounded-lg border p-3 ${
                        m.crit
                          ? 'border-[hsl(var(--risk-high))]/25 bg-[hsl(var(--risk-high))]/[0.06]'
                          : 'border-white/[0.06] bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{m.label}</span>
                        <m.icon className={`h-3 w-3 ${m.crit ? 'text-[hsl(var(--risk-high))]' : 'text-zinc-600'}`} />
                      </div>
                      <div className="mt-1.5 font-display text-lg font-bold text-white num-display">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Charts row: line + radar */}
            <div className="grid gap-4 lg:grid-cols-5">
              <Card className="lg:col-span-3">
                <CardHeader
                  title="Evolução temporal"
                  subtitle="Frequência, nota e participação · 4 meses"
                  right={
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      tendência
                    </span>
                  }
                />
                <div className="p-5">
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={selected.timeline} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
                      <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="mes" tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.5)' }} tickLine={false} axisLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.5)' }} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(15,15,18,0.95)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: 8,
                          fontSize: 11,
                          color: 'white',
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="frequencia"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2.2}
                        dot={{ r: 3, fill: 'hsl(var(--primary))' }}
                        activeDot={{ r: 5 }}
                        name="Freq %"
                      />
                      <Line
                        type="monotone"
                        dataKey="participacao"
                        stroke="hsl(var(--accent))"
                        strokeWidth={2.2}
                        dot={{ r: 3, fill: 'hsl(var(--accent))' }}
                        activeDot={{ r: 5 }}
                        name="Particip %"
                      />
                      <Line
                        type="monotone"
                        dataKey="nota"
                        stroke="hsl(var(--success))"
                        strokeWidth={2.2}
                        dot={{ r: 3, fill: 'hsl(var(--success))' }}
                        activeDot={{ r: 5 }}
                        yAxisId={0}
                        name="Nota"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-[10px] text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[hsl(var(--primary))]" /> Frequência
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[hsl(var(--accent))]" /> Participação
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[hsl(var(--success))]" /> Nota
                    </span>
                  </div>
                </div>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader
                  title="Perfil vs. média da turma"
                  subtitle="5 dimensões avaliadas pelo modelo"
                />
                <div className="p-3">
                  <ResponsiveContainer width="100%" height={240}>
                    <RadarChart data={radarData} outerRadius="70%">
                      <PolarGrid stroke="rgba(255,255,255,0.08)" />
                      <PolarAngleAxis dataKey="axis" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.7)' }} />
                      <PolarRadiusAxis tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.4)' }} angle={45} />
                      <Radar
                        name="Média da turma"
                        dataKey="media"
                        stroke="hsl(var(--accent))"
                        fill="hsl(var(--accent))"
                        fillOpacity={0.18}
                        strokeWidth={1.5}
                      />
                      <Radar
                        name={selected.nome}
                        dataKey="aluno"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary))"
                        fillOpacity={0.32}
                        strokeWidth={2}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(15,15,18,0.95)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: 8,
                          fontSize: 11,
                          color: 'white',
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>

            {/* Por que está em risco + ação */}
            {selected.motivos.length > 0 && (
              <div className="grid gap-4 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                  <CardHeader
                    title="Por que está em risco"
                    subtitle="Fatores identificados pelo modelo (SHAP)"
                    right={
                      <span className="flex items-center gap-1.5 text-[10px] font-mono text-accent">
                        <Brain className="h-3 w-3" /> IA explicável
                      </span>
                    }
                  />
                  <div className="space-y-3 p-5">
                    {selected.motivos.map((m, idx) => {
                      const intensity = [92, 78, 64, 35][idx] ?? 30;
                      return (
                        <div key={m}>
                          <div className="mb-1.5 flex items-center justify-between text-xs">
                            <span className="capitalize text-white">{m}</span>
                            <span className="font-mono text-[10px] text-zinc-500">+{intensity} pts</span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.04]">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${intensity}%` }}
                              transition={{ duration: 1, delay: 0.1 * idx, ease: REVEAL_EASE }}
                              className="h-full rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--accent))]"
                            />
                          </div>
                        </div>
                      );
                    })}
                    {selected.observacoes && (
                      <div className="mt-4 rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 text-[11px] text-zinc-400">
                        <span className="font-semibold text-white">Observação do educador: </span>
                        {selected.observacoes}
                      </div>
                    )}
                  </div>
                </Card>

                <Card>
                  <CardHeader title="Ação recomendada" subtitle="Sugestão do sistema" />
                  <div className="p-5">
                    <div className="rounded-lg border border-accent/20 bg-accent/[0.04] p-4">
                      <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold text-accent">
                        <Target className="h-3 w-3" /> PRIORITÁRIA
                      </div>
                      <p className="text-sm leading-relaxed text-white">
                        {selected.risco === 'alto'
                          ? 'Contato com família + plano de intervenção em até 7 dias'
                          : selected.risco === 'medio'
                          ? 'Tutoria semanal e acompanhamento próximo'
                          : 'Manter acompanhamento de rotina'}
                      </p>
                    </div>
                    <div className="mt-4 space-y-2">
                      {actions.map((a, i) => (
                        <label
                          key={i}
                          className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.05]"
                        >
                          <Checkbox />
                          <span className="text-xs text-zinc-300">{a.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Action buttons + observation */}
            <Card>
              <CardHeader title="Atalhos de ação" subtitle="Registre interações com o aluno" />
              <div className="space-y-4 p-5">
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" className="rounded-full bg-gradient-brand text-xs text-white shadow-glow-brand">
                    <UserCheck className="mr-1.5 h-3.5 w-3.5" /> Gerar plano de intervenção
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full border-white/10 bg-white/[0.02] text-xs hover:bg-white/[0.05]">
                    <Phone className="mr-1.5 h-3.5 w-3.5" /> Registrar contato
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full border-white/10 bg-white/[0.02] text-xs hover:bg-white/[0.05]">
                    <Mail className="mr-1.5 h-3.5 w-3.5" /> Enviar e-mail
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full border-white/10 bg-white/[0.02] text-xs hover:bg-white/[0.05]">
                    <Calendar className="mr-1.5 h-3.5 w-3.5" /> Agendar mentoria
                  </Button>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                    Observações do educador
                  </p>
                  <Textarea
                    className="min-h-[70px] border-white/[0.06] bg-white/[0.02] text-xs text-white placeholder:text-zinc-600"
                    defaultValue={selected.observacoes}
                    placeholder="Adicione observações sobre o aluno..."
                  />
                  <Button size="sm" variant="secondary" className="mt-2 text-xs">
                    Salvar observação
                  </Button>
                </div>
              </div>
            </Card>

            <HelpCard title="Sobre este perfil">
              <p>
                Os gráficos são gerados automaticamente a partir dos últimos 4 meses de dados do aluno.
                A análise <strong className="text-white">"Por que está em risco"</strong> usa SHAP para explicar quais fatores
                mais contribuíram para a classificação atual — é a versão transparente da decisão do modelo.
              </p>
            </HelpCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Alunos;
