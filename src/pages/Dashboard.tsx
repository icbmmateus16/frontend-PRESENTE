import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  ClipboardCheck,
  DollarSign,
  Eye,
  MessageSquare,
  Phone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { RiskLevel, Student } from '@/data/mockData';
import { useDemoData, useDemo } from '@/contexts/DemoContext';
import { KpiCard, RiskBadge, HelpCard } from '@/components/shared/Badges';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: REVEAL_EASE },
  }),
};

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative overflow-hidden rounded-xl border border-white/[0.06] bg-card/40 backdrop-blur-md ${className}`}>
    {children}
  </div>
);

type QuickFilter = 'todos' | 'criticos' | 'alertas' | 'inadimplentes' | 'freq_critica';

const riskOrder: Record<RiskLevel, number> = { alto: 0, medio: 1, baixo: 2 };

const initialsOf = (nome: string) =>
  nome.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();

const getSuggestedAction = (student: Student) => {
  if (student.risco === 'alto' && student.statusFinanceiro === '2_mais') return 'Contato + negociação financeira';
  if (student.frequencia < 65) return 'Contato com família hoje';
  if (student.notaMedia < 5) return 'Reforço acadêmico';
  if (student.participacao < 45) return 'Tutoria e acompanhamento';
  return 'Monitorar proximo ciclo';
};

const getPriorityScore = (student: Student, hasOpenAlert: boolean) => {
  const base = student.risco === 'alto' ? 70 : student.risco === 'medio' ? 44 : 14;
  const frequency = student.frequencia < 65 ? 12 : student.frequencia < 75 ? 6 : 0;
  const grade = student.notaMedia < 5 ? 8 : student.notaMedia < 6.5 ? 4 : 0;
  const finance = student.statusFinanceiro === '2_mais' ? 8 : student.statusFinanceiro === '1_atraso' ? 4 : 0;
  const participation = student.participacao < 40 ? 6 : student.participacao < 60 ? 3 : 0;
  const alert = hasOpenAlert ? 6 : 0;
  return Math.min(100, base + frequency + grade + finance + participation + alert);
};

const tooltipStyle = {
  backgroundColor: 'hsl(var(--popover))',
  border: '1px solid hsl(var(--border))',
  borderRadius: 8,
  color: 'hsl(var(--popover-foreground))',
  fontSize: 12,
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { students: allStudents, monthlyEvolution, alerts, kpis } = useDemoData();
  const { selectedSchool, selectedPeriod } = useDemo();
  const [filterRisk, setFilterRisk] = useState<RiskLevel | 'todos'>('todos');
  const [filterTurma, setFilterTurma] = useState('todas');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('todos');

  const openAlerts = alerts.filter(alert => alert.status === 'aberto');
  const openAlertIds = new Set(openAlerts.map(alert => alert.alunoId));
  const turmas = [...new Set(allStudents.map(student => student.turma))];

  const students = allStudents.filter(student => {
    if (filterRisk !== 'todos' && student.risco !== filterRisk) return false;
    if (filterTurma !== 'todas' && student.turma !== filterTurma) return false;
    if (quickFilter === 'criticos' && student.risco === 'baixo') return false;
    if (quickFilter === 'alertas' && !openAlertIds.has(student.id)) return false;
    if (quickFilter === 'inadimplentes' && student.statusFinanceiro !== '2_mais') return false;
    if (quickFilter === 'freq_critica' && student.frequencia >= 65) return false;
    return true;
  });

  const priorityStudents = [...students]
    .map(student => ({
      ...student,
      priorityScore: getPriorityScore(student, openAlertIds.has(student.id)),
      suggestedAction: getSuggestedAction(student),
    }))
    .sort((a, b) => {
      if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
      return riskOrder[a.risco] - riskOrder[b.risco];
    })
    .slice(0, 10);

  const topStudent = priorityStudents[0];

  const distributionData = useMemo(
    () => [
      { name: 'Alto', value: kpis.alto, color: 'hsl(var(--risk-high))' },
      { name: 'Médio', value: kpis.medio, color: 'hsl(var(--risk-medium))' },
      { name: 'Baixo', value: kpis.baixo, color: 'hsl(var(--risk-low))' },
    ],
    [kpis.alto, kpis.medio, kpis.baixo],
  );

  const previousMonth = monthlyEvolution[monthlyEvolution.length - 2];
  const currentMonth = monthlyEvolution[monthlyEvolution.length - 1];
  const altoDelta = currentMonth && previousMonth ? currentMonth.alto - previousMonth.alto : 0;
  const actionQueue = priorityStudents.filter(student => student.priorityScore >= 60).length;

  const quickFilters: { id: QuickFilter; label: string; count: number; icon: typeof Users }[] = [
    { id: 'todos', label: 'Todos', count: allStudents.length, icon: Users },
    { id: 'criticos', label: 'Críticos', count: allStudents.filter(s => s.risco !== 'baixo').length, icon: Target },
    { id: 'alertas', label: 'Alertas', count: openAlerts.length, icon: AlertTriangle },
    { id: 'inadimplentes', label: 'Inadimplentes', count: kpis.inadimplentes, icon: DollarSign },
    { id: 'freq_critica', label: 'Freq. crítica', count: kpis.freqCritica, icon: AlertCircle },
  ];

  return (
    <div className="min-w-0 space-y-6 overflow-x-hidden">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-end"
      >
        <div className="min-w-0">
          <div className="section-num mb-2">
            <span className="section-num__digit">VG</span>
            <div className="section-num__line" />
            <span>Dashboard executivo</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-gradient-fade">Visão Geral</h2>
          <p className="mt-1 flex flex-col gap-0.5 text-sm text-zinc-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-1">
            <span className="font-semibold text-foreground">{selectedSchool}</span>
            <span className="hidden sm:inline" aria-hidden="true">-</span>
            <span>{selectedPeriod}</span>
            <span className="hidden sm:inline" aria-hidden="true">-</span>
            <span>{kpis.total} alunos monitorados</span>
          </p>
        </div>
        <div className="flex max-w-full items-center gap-2 rounded-full border border-white/[0.08] bg-card/60 px-4 py-2 text-xs backdrop-blur-md">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[hsl(var(--success)/0.15)]">
            <TrendingUp className="h-3 w-3 text-[hsl(var(--success))]" />
          </span>
          <span className="text-zinc-400">
            <strong className="text-white num-display">-4%</strong> evasão prevista vs. mês anterior
          </span>
        </div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={1}
        className="flex min-w-0 flex-col gap-3 rounded-xl border border-white/[0.06] bg-card/30 p-3 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Select value={filterTurma} onValueChange={value => setFilterTurma(value)}>
            <SelectTrigger className="h-9 w-full border-white/[0.06] bg-white/[0.02] text-xs sm:w-44">
              <SelectValue placeholder="Turma" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todas as turmas</SelectItem>
              {turmas.map(turma => (
                <SelectItem key={turma} value={turma}>{turma}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterRisk} onValueChange={value => setFilterRisk(value as RiskLevel | 'todos')}>
            <SelectTrigger className="h-9 w-full border-white/[0.06] bg-white/[0.02] text-xs sm:w-40">
              <SelectValue placeholder="Risco" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos riscos</SelectItem>
              <SelectItem value="alto">Alto risco</SelectItem>
              <SelectItem value="medio">Médio risco</SelectItem>
              <SelectItem value="baixo">Sem risco</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex max-w-full flex-wrap gap-2 pb-1 lg:pb-0">
          {quickFilters.map(filter => {
            const Icon = filter.icon;
            const active = quickFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setQuickFilter(filter.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'border-[hsl(var(--foreground))] bg-[hsl(var(--foreground))] text-[hsl(var(--background))] shadow-sm'
                    : 'border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {filter.label}
                <span className="rounded-full bg-black/10 px-1.5 py-0.5 font-mono text-[10px]">{filter.count}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        {[
          { title: 'Monitorados', value: kpis.total, subtitle: 'alunos ativos', icon: Users, onClick: () => setFilterRisk('todos'), active: filterRisk === 'todos' },
          { title: 'Alto Risco', value: `${kpis.altoPct}%`, subtitle: `${kpis.alto} alunos`, risk: 'alto' as RiskLevel, icon: AlertTriangle, onClick: () => setFilterRisk('alto'), active: filterRisk === 'alto', emphasis: true },
          { title: 'Médio Risco', value: `${kpis.medioPct}%`, subtitle: `${kpis.medio} alunos`, risk: 'medio' as RiskLevel, icon: AlertCircle, onClick: () => setFilterRisk('medio'), active: filterRisk === 'medio' },
          { title: 'Inadimplência', value: kpis.inadimplentes, subtitle: '2+ meses', risk: 'alto' as RiskLevel, icon: DollarSign, emphasis: kpis.inadimplentes > 0 },
          { title: 'Freq. Crítica', value: kpis.freqCritica, subtitle: 'abaixo do limiar', risk: 'alto' as RiskLevel, icon: AlertTriangle, emphasis: kpis.freqCritica > 0 },
        ].map(kpi => (
          <motion.div key={kpi.title} variants={fadeUp}>
            <KpiCard {...kpi} />
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <Card className="h-full border-accent/20">
            <div className="flex flex-col gap-4 border-b border-white/[0.05] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                  <Target className="h-4 w-4 text-accent" />
                  Fila de ação da coordenação
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-500">
                  {actionQueue} caso(s) exigem ação direta neste recorte
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 justify-start px-2 text-xs text-zinc-400 hover:bg-white/5 hover:text-white sm:justify-center"
                onClick={() => navigate('/app/alunos')}
              >
                Ver diretorio <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </div>

            {topStudent ? (
              <div className="grid gap-4 p-5 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl font-display text-sm font-bold text-white ${
                        topStudent.risco === 'alto'
                          ? 'bg-[hsl(var(--risk-high))]'
                          : topStudent.risco === 'medio'
                            ? 'bg-[hsl(var(--risk-medium))]'
                            : 'bg-[hsl(var(--risk-low))]'
                      }`}
                    >
                      {initialsOf(topStudent.nome)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate font-display text-lg font-bold text-white">{topStudent.nome}</p>
                        <RiskBadge risk={topStudent.risco} />
                      </div>
                      <p className="mt-1 text-xs text-zinc-500">
                        {topStudent.turma} - {topStudent.curso}
                      </p>
                    </div>
                    <div className="rounded-lg border border-white/[0.08] bg-black/20 px-3 py-2 text-center">
                      <p className="font-display text-xl font-bold text-accent num-display">{topStudent.priorityScore}</p>
                      <p className="text-[9px] uppercase tracking-widest text-zinc-500">score</p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                      <p className="text-[9px] uppercase tracking-wider text-zinc-500">Freq.</p>
                      <p className="font-mono text-sm font-semibold text-white">{topStudent.frequencia}%</p>
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                      <p className="text-[9px] uppercase tracking-wider text-zinc-500">Nota</p>
                      <p className="font-mono text-sm font-semibold text-white">{topStudent.notaMedia.toFixed(1)}</p>
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                      <p className="text-[9px] uppercase tracking-wider text-zinc-500">Part.</p>
                      <p className="font-mono text-sm font-semibold text-white">{topStudent.participacao}%</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-accent">
                      <ClipboardCheck className="h-4 w-4" />
                      Acao recomendada
                    </div>
                    <p className="text-lg font-semibold text-white">{topStudent.suggestedAction}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {topStudent.motivos.length > 0 ? (
                        topStudent.motivos.slice(0, 4).map(motivo => (
                          <span key={motivo} className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[10px] text-zinc-400">
                            {motivo}
                          </span>
                        ))
                      ) : (
                        <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[10px] text-zinc-400">
                          acompanhamento regular
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-2 sm:grid-cols-3">
                    <Button
                      size="sm"
                      className="h-9 rounded-full bg-gradient-brand text-xs text-white shadow-glow-brand"
                      onClick={() => navigate(`/app/alunos?id=${topStudent.id}`)}
                    >
                      <Eye className="mr-1.5 h-3.5 w-3.5" /> Perfil
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9 rounded-full border-white/10 bg-white/[0.02] text-xs hover:bg-white/[0.06]"
                      onClick={() => navigate('/app/comunicacoes')}
                    >
                      <Phone className="mr-1.5 h-3.5 w-3.5" /> Contato
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9 rounded-full border-white/10 bg-white/[0.02] text-xs hover:bg-white/[0.06]"
                      onClick={() => navigate('/app/intervencoes')}
                    >
                      <MessageSquare className="mr-1.5 h-3.5 w-3.5" /> Plano
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center">
                <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[hsl(var(--success))]/15">
                  <CheckCircle className="h-5 w-5 text-[hsl(var(--success))]" />
                </div>
                <p className="font-semibold text-white">Nenhum aluno neste recorte</p>
                <p className="mt-1 text-xs text-zinc-500">Ajuste os filtros para visualizar prioridades.</p>
              </div>
            )}
          </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
          <Card className="h-full">
            <div className="border-b border-white/[0.05] px-5 py-4">
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                <Sparkles className="h-4 w-4 text-accent" />
                Leitura executiva
              </p>
            </div>
            <div className="space-y-3 p-5">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">Risco alto</p>
                <p className="mt-2 text-sm text-zinc-300">
                  {altoDelta > 0
                    ? `Subiu ${altoDelta} pts desde ${previousMonth?.mes}.`
                    : altoDelta < 0
                      ? `Caiu ${Math.abs(altoDelta)} pts desde ${previousMonth?.mes}.`
                      : 'Estável em relação ao mês anterior.'}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">Alertas abertos</p>
                <p className="mt-2 text-sm text-zinc-300">
                  {openAlerts.length} alerta(s) aguardando tratativa.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-9 w-full rounded-full border-white/10 bg-white/[0.02] text-xs hover:bg-white/[0.06]"
                onClick={() => navigate('/app/risco')}
              >
                Abrir console de risco <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <Card>
          <div className="flex flex-col gap-3 border-b border-white/[0.05] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                <Users className="h-4 w-4 text-accent" />
                Top prioridades do mês
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500">
                Ordenado por risco, alertas e sinais academicos recentes
              </p>
            </div>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[10px] font-mono text-zinc-500">
              {priorityStudents.length} exibidos
            </span>
          </div>

          {priorityStudents.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">Nenhum aluno encontrado com os filtros atuais.</div>
          ) : (
            <>
              <div className="space-y-3 p-4 lg:hidden">
                {priorityStudents.map(student => (
                  <button
                    key={student.id}
                    onClick={() => navigate(`/app/alunos?id=${student.id}`)}
                    className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-left transition-colors hover:bg-white/[0.05]"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg font-display text-xs font-bold text-white ${
                          student.risco === 'alto'
                            ? 'bg-[hsl(var(--risk-high))]'
                            : student.risco === 'medio'
                              ? 'bg-[hsl(var(--risk-medium))]'
                              : 'bg-[hsl(var(--risk-low))]'
                        }`}
                      >
                        {initialsOf(student.nome)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold text-white">{student.nome}</p>
                          <RiskBadge risk={student.risco} />
                        </div>
                        <p className="mt-1 text-[11px] text-zinc-500">{student.turma} - {student.suggestedAction}</p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-accent">{student.priorityScore}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {student.motivos.slice(0, 3).map(motivo => (
                        <span key={motivo} className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[10px] text-zinc-400">
                          {motivo}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>

              <div className="hidden overflow-x-auto px-5 py-3 lg:block">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-white/[0.05] text-left text-zinc-500">
                      <th className="pb-2 font-medium uppercase tracking-wider">Aluno</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Turma</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Risco</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Motivos</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Acao</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Score</th>
                      <th className="pb-2 font-medium"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    {priorityStudents.map(student => (
                      <tr key={student.id} className="transition-colors hover:bg-white/[0.02]">
                        <td className="py-2.5 font-medium text-white">{student.nome}</td>
                        <td className="py-2.5 text-zinc-400">{student.turma}</td>
                        <td className="py-2.5"><RiskBadge risk={student.risco} /></td>
                        <td className="py-2.5">
                          <div className="flex flex-wrap gap-1">
                            {student.motivos.slice(0, 2).map(motivo => (
                              <span key={motivo} className="rounded border border-white/[0.06] bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-zinc-400">
                                {motivo}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-2.5 text-zinc-500">{student.suggestedAction}</td>
                        <td className="py-2.5 font-mono font-semibold text-accent">{student.priorityScore}</td>
                        <td className="py-2.5">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 border-white/10 bg-white/[0.02] text-[10px] hover:bg-white/[0.06]"
                            onClick={() => navigate(`/app/alunos?id=${student.id}`)}
                          >
                            <Eye className="mr-1 h-3 w-3" /> Perfil
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </Card>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-3">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-2">
          <Card>
            <div className="flex flex-col gap-2 border-b border-white/[0.05] px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <p className="font-display text-sm font-semibold text-white">Evolução mensal por nível de risco</p>
                <p className="mt-0.5 text-[11px] text-zinc-500">Distribuição percentual do alunado ao longo do tempo</p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">% sobre total</span>
            </div>
            <div className="p-5">
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={monthlyEvolution} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dashAlto" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--risk-high))" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="hsl(var(--risk-high))" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="dashMedio" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--risk-medium))" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="hsl(var(--risk-medium))" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="dashBaixo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--risk-low))" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="hsl(var(--risk-low))" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="mes" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} unit="%" />
                  <Tooltip contentStyle={tooltipStyle} formatter={(value: number) => `${value}%`} />
                  <Area type="monotone" dataKey="baixo" stackId="1" stroke="hsl(var(--risk-low))" strokeWidth={2} fill="url(#dashBaixo)" name="Baixo" />
                  <Area type="monotone" dataKey="medio" stackId="1" stroke="hsl(var(--risk-medium))" strokeWidth={2} fill="url(#dashMedio)" name="Médio" />
                  <Area type="monotone" dataKey="alto" stackId="1" stroke="hsl(var(--risk-high))" strokeWidth={2} fill="url(#dashAlto)" name="Alto" />
                </AreaChart>
              </ResponsiveContainer>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-400">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[hsl(var(--risk-high))]" /> Alto</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[hsl(var(--risk-medium))]" /> Médio</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[hsl(var(--risk-low))]" /> Baixo</span>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
          <Card className="h-full">
            <div className="flex items-baseline justify-between border-b border-white/[0.05] px-5 py-4">
              <p className="font-display text-sm font-semibold text-white">Distribuição atual</p>
              <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                <Sparkles className="h-2.5 w-2.5" /> ML
              </span>
            </div>
            <div className="p-5">
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={distributionData}
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {distributionData.map(entry => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-3 space-y-2">
                {distributionData.map(item => (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-zinc-400">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 6px ${item.color}` }} />
                      {item.name}
                    </span>
                    <span className="font-mono font-semibold text-white num-display">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <HelpCard title="Como usar este painel">
          <ul className="list-disc space-y-1 pl-4">
            <li>Clique nos KPIs e filtros rápidos para montar a fila de ação.</li>
            <li>Use o primeiro card para agir no caso mais urgente sem procurar na tabela.</li>
            <li>No celular, a lista vira cards compactos para abrir perfis com um toque.</li>
            <li>Use a leitura executiva para entender se o risco melhorou ou piorou no período.</li>
          </ul>
        </HelpCard>
      </motion.div>
    </div>
  );
};

export default Dashboard;
