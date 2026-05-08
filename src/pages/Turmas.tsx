import { useState } from 'react';
import { motion } from 'framer-motion';
import { mockClasses, mockStudents, ClassGroup } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { RiskBadge, HelpCard } from '@/components/shared/Badges';
import { Eye, Users, GraduationCap, AlertTriangle, BookOpen, ArrowRight, TrendingDown } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import { useNavigate } from 'react-router-dom';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: REVEAL_EASE },
  }),
};

// Sparkline simulado por turma — tendência de risco em 5 meses
const trendByClass: Record<string, { m: string; v: number }[]> = {
  T001: [
    { m: 'Jul', v: 12 },
    { m: 'Ago', v: 14 },
    { m: 'Set', v: 16 },
    { m: 'Out', v: 18 },
    { m: 'Nov', v: 19 },
  ],
  T002: [
    { m: 'Jul', v: 8 },
    { m: 'Ago', v: 9 },
    { m: 'Set', v: 11 },
    { m: 'Out', v: 11 },
    { m: 'Nov', v: 11 },
  ],
  T003: [
    { m: 'Jul', v: 6 },
    { m: 'Ago', v: 5 },
    { m: 'Set', v: 6 },
    { m: 'Out', v: 6 },
    { m: 'Nov', v: 7 },
  ],
};

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative overflow-hidden rounded-xl border border-white/[0.06] bg-card/40 backdrop-blur-md ${className}`}>
    {children}
  </div>
);

const ClassCard = ({ cls, isActive, onClick }: { cls: ClassGroup; isActive: boolean; onClick: () => void }) => {
  const total = cls.riskDistribution.alto + cls.riskDistribution.medio + cls.riskDistribution.baixo;
  const altoPct = (cls.riskDistribution.alto / total) * 100;
  const medPct = (cls.riskDistribution.medio / total) * 100;
  const sparkline = trendByClass[cls.id] ?? [];

  return (
    <motion.button
      onClick={onClick}
      variants={fadeUp}
      className={`group relative w-full overflow-hidden rounded-xl border bg-card/40 p-5 text-left backdrop-blur-md transition-all hover:-translate-y-0.5 ${
        isActive ? 'border-accent/40 bg-card/80 shadow-glow-amber' : 'border-white/[0.06] hover:border-white/15'
      }`}
    >
      {/* Sparkline as decoration */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparkline}>
            <defs>
              <linearGradient id={`spark-${cls.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.4} />
                <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke="hsl(var(--accent))" strokeWidth={1.4} fill={`url(#spark-${cls.id})`} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="relative">
        <div className="mb-3 flex items-start justify-between">
          <div>
            <p className="font-display text-base font-bold text-white">{cls.nome}</p>
            <p className="text-[11px] text-zinc-500">
              <BookOpen className="mr-1 inline h-3 w-3" />
              {cls.curso} · {cls.totalAlunos} alunos
            </p>
            <p className="mt-1 text-[10px] text-zinc-600">{cls.professor}</p>
          </div>
          <span className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${
            isActive ? 'border-accent/40 bg-accent/10 text-accent' : 'border-white/10 bg-white/[0.04] text-zinc-500'
          }`}>
            {isActive ? 'Selecionada' : 'Ver painel'}
          </span>
        </div>

        {/* Stacked horizontal bar with thicker styling */}
        <div className="mb-1 flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.04]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${altoPct}%` }}
            transition={{ duration: 0.8, ease: REVEAL_EASE }}
            className="h-full bg-[hsl(var(--risk-high))]"
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${medPct}%` }}
            transition={{ duration: 0.8, delay: 0.1, ease: REVEAL_EASE }}
            className="h-full bg-[hsl(var(--risk-medium))]"
          />
          <div className="h-full flex-1 bg-[hsl(var(--risk-low))]" />
        </div>
        <div className="flex justify-between text-[10px] text-zinc-500">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--risk-high))]" /> {cls.riskDistribution.alto}
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--risk-medium))]" /> {cls.riskDistribution.medio}
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--risk-low))]" /> {cls.riskDistribution.baixo}
          </span>
        </div>
      </div>
    </motion.button>
  );
};

const Turmas = () => {
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState(mockClasses[0].id);
  const cls = mockClasses.find(c => c.id === selectedClass)!;
  const classStudents = mockStudents.filter(s => s.turma === cls.nome);
  const criticos = classStudents.filter(s => s.risco !== 'baixo');

  const subjectChartData = cls.materias
    .map(m => ({
      name: m.nome,
      risco: m.riscoMedio,
      color:
        m.riscoMedio > 40
          ? 'hsl(var(--risk-high))'
          : m.riscoMedio > 25
          ? 'hsl(var(--risk-medium))'
          : 'hsl(var(--risk-low))',
    }))
    .sort((a, b) => b.risco - a.risco);

  return (
    <div className="space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <div className="section-num mb-2">
          <span className="section-num__digit">TC</span>
          <div className="section-num__line" />
          <span>Visão agregada por turma</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-gradient-fade">Turmas & Cursos</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Compare a saúde de cada turma e identifique padrões por curso ou matéria.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        className="grid gap-4 lg:grid-cols-3"
      >
        {mockClasses.map(c => (
          <ClassCard key={c.id} cls={c} isActive={selectedClass === c.id} onClick={() => setSelectedClass(c.id)} />
        ))}
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-2">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <Card>
            <div className="flex items-baseline justify-between border-b border-white/[0.05] px-5 py-4">
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  Risco médio por matéria — <span className="text-accent">{cls.nome}</span>
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-500">Quanto maior o valor, maior a dificuldade média</p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">% sobre alunos</span>
            </div>
            <div className="p-5">
              <ResponsiveContainer width="100%" height={Math.max(220, subjectChartData.length * 44)}>
                <BarChart data={subjectChartData} layout="vertical" margin={{ top: 4, right: 36, left: 8, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.5)' }}
                    tickLine={false}
                    axisLine={false}
                    domain={[0, 100]}
                    unit="%"
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.7)' }}
                    tickLine={false}
                    axisLine={false}
                    width={130}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                    contentStyle={{
                      backgroundColor: 'rgba(15,15,18,0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 8,
                      fontSize: 11,
                    }}
                    formatter={(v: number) => `${v}% de risco`}
                  />
                  <Bar dataKey="risco" radius={[0, 6, 6, 0]}>
                    {subjectChartData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-white/[0.05] pt-3 text-[10px] text-zinc-400">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[hsl(var(--risk-high))]" /> &gt; 40% — atenção</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[hsl(var(--risk-medium))]" /> 25–40% — observar</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[hsl(var(--risk-low))]" /> &lt; 25% — saudável</span>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
          <Card className="h-full">
            <div className="flex items-baseline justify-between border-b border-white/[0.05] px-5 py-4">
              <div>
                <p className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                  <AlertTriangle className="h-4 w-4 text-[hsl(var(--risk-high))]" />
                  Alunos críticos — {cls.nome}
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-500">Estudantes em risco médio ou alto</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                {criticos.length} de {classStudents.length || cls.totalAlunos}
              </span>
            </div>
            <div className="p-4">
              {classStudents.length > 0 && criticos.length > 0 ? (
                <div className="space-y-2">
                  {criticos.map((s, idx) => {
                    const initials = s.nome.split(' ').map(p => p[0]).join('');
                    return (
                      <motion.button
                        key={s.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * idx, duration: 0.45, ease: REVEAL_EASE }}
                        onClick={() => navigate(`/app/alunos?id=${s.id}`)}
                        className="flex w-full items-center gap-3 rounded-lg border border-white/[0.05] bg-white/[0.02] p-3 text-left transition-all hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.05]"
                      >
                        <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-xs font-bold text-white ${
                          s.risco === 'alto'
                            ? 'bg-gradient-to-br from-[hsl(var(--risk-high))] to-[#7a1414]'
                            : 'bg-gradient-to-br from-[hsl(var(--risk-medium))] to-[#8a4a06]'
                        }`}>
                          {initials}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-sm font-semibold text-white">{s.nome}</p>
                            <RiskBadge risk={s.risco} />
                          </div>
                          <div className="mt-1 flex items-center gap-3 text-[10px] text-zinc-500">
                            <span className="flex items-center gap-1">
                              <Users className="h-2.5 w-2.5" /> {s.id}
                            </span>
                            <span className="flex items-center gap-1">
                              freq <span className="font-mono text-zinc-300">{s.frequencia}%</span>
                            </span>
                            <span className="flex items-center gap-1">
                              nota <span className="font-mono text-zinc-300">{s.notaMedia}</span>
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-zinc-600" />
                      </motion.button>
                    );
                  })}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[hsl(var(--success))]/10">
                    <GraduationCap className="h-5 w-5 text-[hsl(var(--success))]" />
                  </div>
                  <p className="text-sm font-semibold text-white">Nenhum aluno crítico nesta turma</p>
                  <p className="mt-1 text-[11px] text-zinc-500">Os dados da demo não cobrem este recorte completo</p>
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Comparação rápida entre turmas */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}>
        <Card>
          <div className="flex items-baseline justify-between border-b border-white/[0.05] px-5 py-4">
            <div>
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                <TrendingDown className="h-4 w-4 text-accent" />
                Comparativo geral
              </p>
              <p className="mt-0.5 text-[11px] text-zinc-500">Distribuição de risco por turma · Nov/2025</p>
            </div>
          </div>
          <div className="p-5">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={mockClasses.map(c => ({
                  name: c.nome,
                  Alto: c.riskDistribution.alto,
                  Médio: c.riskDistribution.medio,
                  Baixo: c.riskDistribution.baixo,
                }))}
                margin={{ top: 8, right: 16, left: -12, bottom: 0 }}
                barCategoryGap={32}
              >
                <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.65)' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.5)' }} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  contentStyle={{
                    backgroundColor: 'rgba(15,15,18,0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    fontSize: 11,
                  }}
                />
                <Bar dataKey="Baixo" stackId="a" fill="hsl(var(--risk-low))" radius={[0, 0, 4, 4]} />
                <Bar dataKey="Médio" stackId="a" fill="hsl(var(--risk-medium))" />
                <Bar dataKey="Alto" stackId="a" fill="hsl(var(--risk-high))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </motion.div>

      <HelpCard title="Lendo este painel">
        <ul className="list-disc space-y-1 pl-4">
          <li>Cada cartão de turma resume <strong className="text-white">distribuição de risco</strong> e <strong className="text-white">tendência</strong> dos últimos 5 meses (linha sutil ao fundo).</li>
          <li>O gráfico de matérias mostra <strong className="text-white">onde concentrar reforço</strong> — barras vermelhas indicam disciplinas com risco maior que 40%.</li>
          <li>Clique em um aluno crítico para abrir <strong className="text-white">o perfil completo</strong>.</li>
        </ul>
      </HelpCard>
    </div>
  );
};

export default Turmas;
