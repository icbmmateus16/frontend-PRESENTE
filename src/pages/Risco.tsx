import { useState } from 'react';
import { motion } from 'framer-motion';
import { mockAlerts, Alert } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { RiskBadge, StatusChip, HelpCard } from '@/components/shared/Badges';
import { ThresholdSlider } from '@/components/shared/ThresholdSlider';
import {
  AlertTriangle, Zap, X, Sparkles, GraduationCap, Calendar, DollarSign, Activity,
  Brain, Target, TrendingDown, Award, Gauge,
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: REVEAL_EASE },
  }),
};

const featureWeights = [
  { feature: 'Frequência', weight: 32, color: 'hsl(var(--primary))', tip: 'Faltas consecutivas e tendência' },
  { feature: 'Nota média', weight: 24, color: 'hsl(var(--accent))', tip: 'Desempenho nas avaliações' },
  { feature: 'Situação financeira', weight: 18, color: 'hsl(var(--risk-medium))', tip: 'Inadimplência e atrasos' },
  { feature: 'Participação', weight: 12, color: 'hsl(var(--success))', tip: 'Engajamento em sala e atividades' },
  { feature: 'Distância', weight: 8, color: 'hsl(var(--info))', tip: 'Logística de transporte' },
  { feature: 'Necessidades especiais', weight: 6, color: '#A78BFA', tip: 'Suporte de inclusão' },
];

const modelMetrics = [
  { label: 'Acurácia', value: 92, suffix: '%', color: 'hsl(var(--primary))' },
  { label: 'Precision', value: 89, suffix: '%', color: 'hsl(var(--accent))' },
  { label: 'Recall', value: 91, suffix: '%', color: 'hsl(var(--success))' },
  { label: 'F1-score', value: 0.89, decimals: 2, color: 'hsl(var(--info))' },
];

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

const Risco = () => {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [generating, setGenerating] = useState(false);
  const [closingId, setClosingId] = useState<string | null>(null);

  const generateAlerts = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 1800);
  };

  const closeAlert = (id: string) => {
    setAlerts(prev => prev.map(a => (a.id === id ? { ...a, status: 'fechado' as const } : a)));
    setClosingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <div className="section-num mb-2">
            <span className="section-num__digit">RA</span>
            <div className="section-num__line" />
            <span>Modelo IA · Console de risco</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-gradient-fade">Risco & Alertas</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Ajuste os limiares, inspecione o modelo e gerencie alertas — tudo em tempo real.
          </p>
        </div>
        <Button
          onClick={generateAlerts}
          disabled={generating}
          className="h-10 rounded-full bg-gradient-brand px-5 text-xs font-semibold text-white shadow-glow-brand hover:scale-[1.02]"
        >
          <Zap className="mr-1.5 h-3.5 w-3.5" />
          {generating ? 'Analisando 1.247 alunos...' : 'Gerar alertas do mês'}
        </Button>
      </motion.div>

      {generating && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 rounded-xl border border-accent/20 bg-accent/[0.04] p-4 backdrop-blur-md"
        >
          <div className="grid h-8 w-8 place-items-center rounded-full bg-accent/15">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-accent border-t-transparent" />
          </div>
          <p className="text-sm text-white">
            <span className="font-semibold">Analisando risco...</span>
            <span className="ml-1 text-zinc-400">Modelo XGBoost + NN avaliando 47 features para cada aluno</span>
          </p>
        </motion.div>
      )}

      {/* Model metrics strip */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
        <Card>
          <CardHeader
            title="Performance do modelo"
            subtitle="Métricas validadas no conjunto de teste (20% dos dados)"
            right={
              <span className="flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/[0.04] px-2.5 py-1 text-[10px] font-mono text-accent">
                <Sparkles className="h-3 w-3" /> XGBoost + NN
              </span>
            }
          />
          <div className="grid gap-px bg-white/[0.04] md:grid-cols-4">
            {modelMetrics.map((m, idx) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.08, duration: 0.5, ease: REVEAL_EASE }}
                className="relative bg-card/60 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">{m.label}</span>
                  <Award className="h-3 w-3" style={{ color: m.color }} />
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold num-display" style={{ color: m.color }}>
                    {m.decimals ? m.value.toFixed(m.decimals) : m.value}
                  </span>
                  {m.suffix && <span className="text-sm font-semibold text-zinc-500">{m.suffix}</span>}
                </div>
                {/* Mini bar */}
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.04]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${m.suffix === '%' ? m.value : m.value * 100}%` }}
                    transition={{ duration: 1.2, delay: 0.3 + idx * 0.1, ease: REVEAL_EASE }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: m.color, boxShadow: `0 0 8px ${m.color}` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Console de regras + SHAP */}
      <div className="grid gap-4 lg:grid-cols-5">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2} className="lg:col-span-3">
          <Card>
            <CardHeader
              title="Console de regras"
              subtitle="Defina os limiares para classificação automática de risco"
              right={
                <span className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500">
                  <Gauge className="h-3 w-3" /> 3 thresholds ativos
                </span>
              }
            />
            <div className="space-y-3 p-5">
              <ThresholdSlider label="Nota Média" unit="" max={10} high={5} medium={6.5} icon={Award} />
              <ThresholdSlider label="Frequência" unit="%" max={100} high={65} medium={75} icon={Calendar} />
              <ThresholdSlider label="Participação" unit="%" max={100} high={40} medium={60} icon={Activity} />

              {/* Pagamento — discrete */}
              <div className="rounded-xl border border-white/[0.06] bg-card/40 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <div className="grid h-7 w-7 place-items-center rounded-md border border-white/10 bg-white/[0.04]">
                    <DollarSign className="h-3.5 w-3.5 text-accent" />
                  </div>
                  <span className="font-display text-sm font-semibold text-white">Situação financeira</span>
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  <div className="rounded-lg border border-[hsl(var(--risk-low))]/30 bg-[hsl(var(--risk-low))]/10 p-3 text-center">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-[hsl(var(--risk-low))]">Em dia</p>
                    <p className="mt-1 text-xs text-white">Sem risco</p>
                  </div>
                  <div className="rounded-lg border border-[hsl(var(--risk-medium))]/30 bg-[hsl(var(--risk-medium))]/10 p-3 text-center">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-[hsl(var(--risk-medium))]">1 atraso</p>
                    <p className="mt-1 text-xs text-white">Médio</p>
                  </div>
                  <div className="rounded-lg border border-[hsl(var(--risk-high))]/30 bg-[hsl(var(--risk-high))]/10 p-3 text-center">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-[hsl(var(--risk-high))]">2+ atrasos</p>
                    <p className="mt-1 text-xs text-white">Alto</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* SHAP + score gauge */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3} className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader
              title="Score de risco — Ana S."
              subtitle="Probabilidade de evasão estimada pelo modelo"
            />
            <div className="relative p-5">
              <ResponsiveContainer width="100%" height={180}>
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="68%"
                  outerRadius="100%"
                  data={[{ name: 'risco', score: 87, fill: 'hsl(var(--risk-high))' }]}
                  startAngle={90}
                  endAngle={-270}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar dataKey="score" cornerRadius={20} background={{ fill: 'rgba(255,255,255,0.05)' }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <p className="font-display text-4xl font-bold text-[hsl(var(--risk-high))] num-display">87</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-widest text-zinc-500">de 100</p>
                </div>
              </div>
              <p className="mt-2 text-center text-[11px] text-zinc-500">Alto risco · ação urgente recomendada</p>
            </div>
          </Card>

          <Card>
            <CardHeader title="Top features (SHAP)" subtitle="Contribuição de cada variável para Ana S." />
            <div className="p-5">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={featureWeights} layout="vertical" margin={{ top: 0, right: 24, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 9, fill: 'rgba(255,255,255,0.5)' }} tickLine={false} axisLine={false} unit="%" />
                  <YAxis
                    type="category"
                    dataKey="feature"
                    tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.7)' }}
                    tickLine={false}
                    axisLine={false}
                    width={120}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                    contentStyle={{
                      backgroundColor: 'rgba(15,15,18,0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 8,
                      fontSize: 11,
                    }}
                    formatter={(value: number, _name, props) => [`${value}% — ${props.payload.tip}`, '']}
                  />
                  <Bar dataKey="weight" radius={[0, 6, 6, 0]}>
                    {featureWeights.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Help card explanation */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={4}>
        <Card>
          <CardHeader
            title="Como o modelo decide"
            subtitle="Pipeline transparente do dado bruto à classificação final"
            right={
              <span className="flex items-center gap-1.5 text-[10px] font-mono text-accent">
                <Brain className="h-3 w-3" /> IA explicável
              </span>
            }
          />
          <div className="grid gap-px bg-white/[0.04] md:grid-cols-4">
            {[
              { num: '01', icon: GraduationCap, title: 'Coleta', body: 'Frequência, notas, financeiro e contexto socioeconômico' },
              { num: '02', icon: Activity, title: 'Pré-processo', body: 'Limpeza, feature engineering, VIF (multicolinearidade)' },
              { num: '03', icon: Brain, title: 'Inferência', body: 'XGBoost + Rede Neural votam em conjunto' },
              { num: '04', icon: Target, title: 'Explicação', body: 'SHAP gera os motivos por aluno em texto natural' },
            ].map(step => (
              <div key={step.num} className="bg-card/60 p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-zinc-600">{step.num}</span>
                  <step.icon className="h-3.5 w-3.5 text-accent" />
                </div>
                <p className="font-display text-sm font-semibold text-white">{step.title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">{step.body}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Alerts table */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5}>
        <Card>
          <CardHeader
            title={`Alertas ativos · ${alerts.filter(a => a.status === 'aberto').length} abertos`}
            subtitle="Eventos detectados pelo modelo na última análise"
            right={
              <span className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500">
                <AlertTriangle className="h-3 w-3 text-[hsl(var(--risk-high))]" /> {alerts.length} no histórico
              </span>
            }
          />
          <div className="overflow-x-auto px-5 py-3">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/[0.05] text-left text-zinc-500">
                  <th className="pb-2 font-medium uppercase tracking-wider">Tipo</th>
                  <th className="pb-2 font-medium uppercase tracking-wider">Gravidade</th>
                  <th className="pb-2 font-medium uppercase tracking-wider">Aluno</th>
                  <th className="pb-2 font-medium uppercase tracking-wider">Data</th>
                  <th className="pb-2 font-medium uppercase tracking-wider">Status</th>
                  <th className="pb-2 font-medium uppercase tracking-wider">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {alerts.map(a => (
                  <tr key={a.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="py-3 font-medium text-white">
                      <span className="flex items-center gap-2">
                        {a.tipo.toLowerCase().includes('frequência') ? <Calendar className="h-3 w-3 text-accent" />
                          : a.tipo.toLowerCase().includes('inadim') ? <DollarSign className="h-3 w-3 text-accent" />
                          : a.tipo.toLowerCase().includes('nota') ? <TrendingDown className="h-3 w-3 text-accent" />
                          : <AlertTriangle className="h-3 w-3 text-accent" />}
                        {a.tipo}
                      </span>
                    </td>
                    <td className="py-3"><RiskBadge risk={a.gravidade} /></td>
                    <td className="py-3 text-white">{a.aluno}</td>
                    <td className="py-3 font-mono text-zinc-500">{a.data}</td>
                    <td className="py-3"><StatusChip status={a.status} /></td>
                    <td className="py-3">
                      {a.status === 'aberto' ? (
                        <Dialog open={closingId === a.id} onOpenChange={open => setClosingId(open ? a.id : null)}>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="h-7 border-white/10 bg-white/[0.02] text-[10px] hover:bg-white/[0.06]">
                              <X className="mr-1 h-3 w-3" /> Fechar
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle className="text-sm">Fechar Alerta</DialogTitle>
                            </DialogHeader>
                            <p className="mb-2 text-xs text-zinc-400">{a.tipo} — {a.aluno}</p>
                            <Textarea placeholder="Comentário sobre a resolução..." className="text-xs" />
                            <Button size="sm" className="mt-2 text-xs" onClick={() => closeAlert(a.id)}>
                              Confirmar fechamento
                            </Button>
                          </DialogContent>
                        </Dialog>
                      ) : (
                        <span className="font-mono text-[10px] text-zinc-600">resolvido</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      <HelpCard title="Como funcionam os alertas">
        <p>
          O modelo é executado mensalmente sobre os dados atualizados. Sempre que um aluno ultrapassa um limiar
          ou é classificado como alto risco com mais de 80% de confiança, um alerta é gerado.
          Você pode <strong className="text-white">ajustar os limiares</strong> acima — mudanças impactam apenas as próximas análises.
        </p>
      </HelpCard>
    </div>
  );
};

export default Risco;
