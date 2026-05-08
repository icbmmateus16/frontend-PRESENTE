import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockInterventions } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { StatusChip, HelpCard } from '@/components/shared/Badges';
import { Checkbox } from '@/components/ui/checkbox';
import { Clock, User, GraduationCap, Heart, DollarSign, Accessibility, BookOpen, Target, ArrowRight } from 'lucide-react';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: REVEAL_EASE },
  }),
};

const catIcons: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  academico: GraduationCap,
  frequencia: Clock,
  socioemocional: Heart,
  financeiro: DollarSign,
  inclusao: Accessibility,
};

const catLabels: Record<string, string> = {
  academico: 'Acadêmico',
  frequencia: 'Frequência',
  socioemocional: 'Socioemocional',
  financeiro: 'Financeiro',
  inclusao: 'Inclusão',
};

const catColors: Record<string, string> = {
  academico: 'hsl(var(--primary))',
  frequencia: 'hsl(var(--accent))',
  socioemocional: '#F472B6',
  financeiro: 'hsl(var(--success))',
  inclusao: '#A78BFA',
};

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-card/40 backdrop-blur-md ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) => (
  <div className="flex items-baseline justify-between border-b border-[hsl(var(--border))] px-5 py-4">
    <div>
      <p className="font-display text-sm font-semibold text-foreground">{title}</p>
      {subtitle && <p className="mt-0.5 text-[11px] text-[hsl(var(--muted-foreground))]">{subtitle}</p>}
    </div>
    {right}
  </div>
);

const Intervencoes = () => {
  const [activeCat, setActiveCat] = useState<string>('academico');
  const categories = Object.keys(catLabels);

  const planWeeks = [
    { semana: 'Semana 1', acoes: ['Contato com família', 'Avaliação diagnóstica'], responsavel: 'Coordenação', status: 'concluido' },
    { semana: 'Semana 2', acoes: ['Início do reforço escolar', 'Escuta ativa'], responsavel: 'Prof. Ricardo', status: 'em_andamento' },
    { semana: 'Semana 3', acoes: ['Verificar frequência', 'Acompanhar notas'], responsavel: 'Coordenação', status: 'pendente' },
    { semana: 'Semana 4', acoes: ['Reavaliação geral', 'Relatório de progresso'], responsavel: 'Equipe', status: 'pendente' },
  ];

  const filtered = mockInterventions.filter(i => i.categoria === activeCat);

  return (
    <div className="space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <div className="section-num mb-2">
          <span className="section-num__digit">IT</span>
          <div className="section-num__line" />
          <span>Biblioteca de playbooks</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-gradient-fade">Intervenções</h2>
        <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
          Catálogo de ações pedagógicas validadas e plano individual por aluno.
        </p>
      </motion.div>

      {/* Category tabs */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1} className="flex flex-wrap gap-2">
        {categories.map(c => {
          const Icon = catIcons[c];
          const active = activeCat === c;
          return (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className={`group relative flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                active
                  ? 'border-[hsl(var(--border-strong))] bg-card text-foreground shadow-sm'
                  : 'border-[hsl(var(--border))] bg-transparent text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-foreground'
              }`}
            >
              <Icon className="h-3.5 w-3.5" style={{ color: active ? catColors[c] : undefined }} />
              {catLabels[c]}
              {active && (
                <span className="ml-1 rounded-full bg-[hsl(var(--secondary))] px-1.5 py-0.5 font-mono text-[9px]">
                  {filtered.length}
                </span>
              )}
            </button>
          );
        })}
      </motion.div>

      {/* Intervention cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCat}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, y: -8 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
          className="grid gap-4 lg:grid-cols-2"
        >
          {filtered.map(int => (
            <motion.div
              key={int.id}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-card/40 p-5 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[hsl(var(--border-strong))]"
            >
              <div
                className="absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-10 blur-3xl"
                style={{ backgroundColor: catColors[int.categoria] }}
              />
              <div className="relative">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--secondary))]"
                      style={{ color: catColors[int.categoria] }}
                    >
                      {(() => {
                        const Icon = catIcons[int.categoria];
                        return <Icon className="h-5 w-5" />;
                      })()}
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-foreground">{int.titulo}</h4>
                      <p className="mt-0.5 text-[10px] uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                        {int.id}
                      </p>
                    </div>
                  </div>
                  <span
                    className="rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize"
                    style={{
                      borderColor: `${catColors[int.categoria]}40`,
                      backgroundColor: `${catColors[int.categoria]}15`,
                      color: catColors[int.categoria],
                    }}
                  >
                    {catLabels[int.categoria]}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">{int.descricao}</p>

                <div className="mt-4 grid gap-2 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/40 p-3 sm:grid-cols-3">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-[hsl(var(--muted-foreground))]">Quando usar</p>
                    <p className="mt-1 line-clamp-2 text-[10px] text-foreground">{int.quandoUsar}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-[hsl(var(--muted-foreground))]">Tempo</p>
                    <p className="mt-1 text-[10px] font-semibold text-foreground">{int.tempoEstimado}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-[hsl(var(--muted-foreground))]">Responsável</p>
                    <p className="mt-1 line-clamp-2 text-[10px] text-foreground">{int.responsavel}</p>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                    Checklist · {int.checklist.length} ações
                  </p>
                  {int.checklist.slice(0, 4).map((item, i) => (
                    <label key={i} className="flex cursor-pointer items-start gap-2 rounded-md p-1.5 text-xs transition-colors hover:bg-[hsl(var(--secondary))]/60">
                      <Checkbox className="mt-0.5" />
                      <span className="text-[hsl(var(--muted-foreground))]">{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Plano individual — vertical timeline */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <Card>
          <CardHeader
            title="Plano individual — Ana S. (ALU001)"
            subtitle="30 dias · Coordenação pedagógica"
            right={
              <span className="flex items-center gap-1.5 rounded-full border border-[hsl(var(--accent))]/30 bg-[hsl(var(--accent))]/10 px-2.5 py-1 text-[10px] font-semibold text-[hsl(var(--accent))]">
                <Target className="h-3 w-3" /> em execução
              </span>
            }
          />
          <div className="p-5">
            <div className="relative">
              <div className="absolute left-4 top-2 bottom-2 w-px bg-[hsl(var(--border-strong))]" />
              <div className="space-y-4">
                {planWeeks.map((w, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * i, duration: 0.5, ease: REVEAL_EASE }}
                    className="relative flex gap-4 pl-1"
                  >
                    <div className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 ${
                      w.status === 'concluido'
                        ? 'border-[hsl(var(--success))] bg-[hsl(var(--success))]/15 text-[hsl(var(--success))]'
                        : w.status === 'em_andamento'
                        ? 'border-[hsl(var(--accent))] bg-[hsl(var(--accent))]/15 text-[hsl(var(--accent))]'
                        : 'border-[hsl(var(--border-strong))] bg-card text-[hsl(var(--muted-foreground))]'
                    }`}>
                      <span className="font-mono text-[10px] font-bold">{i + 1}</span>
                    </div>
                    <div className="flex-1 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/40 p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-semibold text-foreground">{w.semana}</span>
                        <StatusChip status={w.status} />
                      </div>
                      <ul className="mt-2 space-y-1">
                        {w.acoes.map((a, j) => (
                          <li key={j} className="flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                            <span className="h-1 w-1 rounded-full bg-[hsl(var(--accent))]" />
                            {a}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2 flex items-center gap-1.5 text-[10px] text-[hsl(var(--muted-foreground))]">
                        <User className="h-2.5 w-2.5" />
                        <span>{w.responsavel}</span>
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/40 p-3">
              <div className="flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Plano gerado em <strong className="text-foreground">14/Nov/2025</strong> — última atualização há 3 dias</span>
              </div>
              <Button size="sm" variant="outline" className="h-8 text-xs">
                Editar plano <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      <HelpCard title="Como usar a biblioteca">
        <p>
          Cada categoria tem playbooks validados em pesquisa pedagógica. Use o <strong className="text-foreground">checklist</strong> de
          cada playbook como guia de execução, e o <strong className="text-foreground">plano individual</strong> ao lado para
          acompanhar a progressão de um aluno específico ao longo de 30 dias.
        </p>
      </HelpCard>
    </div>
  );
};

export default Intervencoes;
