import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockStudents, mockClasses } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { RiskBadge, HelpCard } from '@/components/shared/Badges';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, FileText, BarChart3, Users, AlertTriangle, DollarSign, ArrowRight } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer, Tooltip,
} from 'recharts';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: REVEAL_EASE },
  }),
};

const RISK_COLORS = {
  alto: 'hsl(var(--risk-high))',
  medio: 'hsl(var(--risk-medium))',
  baixo: 'hsl(var(--risk-low))',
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

const Relatorios = () => {
  const [reportType, setReportType] = useState<'turma' | 'risco' | 'inadimplencia'>('turma');

  const turmaChartData = mockClasses.map(c => ({
    name: c.nome,
    Alto: c.riskDistribution.alto,
    Médio: c.riskDistribution.medio,
    Baixo: c.riskDistribution.baixo,
  }));

  const riskPieData = [
    { name: 'Alto', value: mockStudents.filter(s => s.risco === 'alto').length, fill: RISK_COLORS.alto },
    { name: 'Médio', value: mockStudents.filter(s => s.risco === 'medio').length, fill: RISK_COLORS.medio },
    { name: 'Baixo', value: mockStudents.filter(s => s.risco === 'baixo').length, fill: RISK_COLORS.baixo },
  ];

  const inadimplenciaData = [
    { name: 'Em dia', value: mockStudents.filter(s => s.statusFinanceiro === 'em_dia').length, fill: RISK_COLORS.baixo },
    { name: '1 mês', value: mockStudents.filter(s => s.statusFinanceiro === '1_atraso').length, fill: RISK_COLORS.medio },
    { name: '2+ meses', value: mockStudents.filter(s => s.statusFinanceiro === '2_mais').length, fill: RISK_COLORS.alto },
  ];

  const evolucaoData =
    mockStudents[0]?.timeline?.map(t => ({
      mes: t.mes,
      Frequência: t.frequencia,
      Nota: t.nota * 10,
      Participação: t.participacao,
    })) || [];

  const tabs: { id: typeof reportType; label: string; icon: typeof Users; count: number }[] = [
    { id: 'turma', label: 'Por turma', icon: Users, count: mockClasses.length },
    { id: 'risco', label: 'Por risco', icon: AlertTriangle, count: mockStudents.length },
    {
      id: 'inadimplencia',
      label: 'Inadimplência',
      icon: DollarSign,
      count: mockStudents.filter(s => s.statusFinanceiro !== 'em_dia').length,
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <div className="section-num mb-2">
            <span className="section-num__digit">RP</span>
            <div className="section-num__line" />
            <span>Relatórios executivos</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-gradient-fade">Relatórios</h2>
          <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
            Visualize tendências, exporte CSV ou gere PDF formatado para reuniões.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" className="h-9 rounded-full border-[hsl(var(--border))] bg-card text-xs">
            <Download className="mr-1.5 h-3.5 w-3.5" /> Exportar CSV
          </Button>
          <Button size="sm" className="h-9 rounded-full bg-gradient-brand text-xs text-white shadow-glow-brand">
            <FileText className="mr-1.5 h-3.5 w-3.5" /> Gerar PDF
          </Button>
        </div>
      </motion.div>

      {/* Charts row — sempre visíveis */}
      <div className="grid gap-4 lg:grid-cols-2">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <Card>
            <CardHeader
              title="Risco por turma"
              subtitle="Composição da carteira de alunos"
              right={<span className="font-mono text-[10px] uppercase tracking-widest text-[hsl(var(--muted-foreground))]">stacked</span>}
            />
            <div className="p-5">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={turmaChartData} margin={{ top: 8, right: 16, left: -16, bottom: 0 }} barCategoryGap={32}>
                  <CartesianGrid stroke="rgba(15,15,18,0.06)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(15,15,18,0.03)' }}
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 8,
                      fontSize: 11,
                    }}
                  />
                  <Bar dataKey="Baixo" stackId="a" fill={RISK_COLORS.baixo} radius={[0, 0, 4, 4]} />
                  <Bar dataKey="Médio" stackId="a" fill={RISK_COLORS.medio} />
                  <Bar dataKey="Alto" stackId="a" fill={RISK_COLORS.alto} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
          <Card>
            <CardHeader title="Proporção geral de risco" subtitle="Total de alunos monitorados" />
            <div className="grid items-center gap-4 p-5 md:grid-cols-2">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={riskPieData}
                    dataKey="value"
                    innerRadius={50}
                    outerRadius={78}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {riskPieData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 8,
                      fontSize: 11,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {riskPieData.map(item => (
                  <div key={item.name} className="flex items-center justify-between rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/40 p-2.5 text-xs">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill, boxShadow: `0 0 6px ${item.fill}` }} />
                      <span className="text-foreground">{item.name}</span>
                    </span>
                    <span className="font-mono font-semibold text-foreground num-display">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}>
          <Card>
            <CardHeader title="Status financeiro" subtitle="Distribuição de inadimplência" />
            <div className="grid items-center gap-4 p-5 md:grid-cols-2">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={inadimplenciaData}
                    dataKey="value"
                    innerRadius={50}
                    outerRadius={78}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {inadimplenciaData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 8,
                      fontSize: 11,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {inadimplenciaData.map(item => (
                  <div key={item.name} className="flex items-center justify-between rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/40 p-2.5 text-xs">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }} />
                      <span className="text-foreground">{item.name}</span>
                    </span>
                    <span className="font-mono font-semibold text-foreground num-display">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}>
          <Card>
            <CardHeader
              title="Evolução do aluno destaque"
              subtitle="Ana S. (ALU001) — frequência, nota e participação"
            />
            <div className="p-5">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={evolucaoData} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(15,15,18,0.06)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="mes" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: 8,
                      fontSize: 11,
                    }}
                  />
                  <Line type="monotone" dataKey="Frequência" stroke="hsl(var(--primary))" strokeWidth={2.2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="Nota" stroke="hsl(var(--accent))" strokeWidth={2.2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="Participação" stroke="hsl(var(--success))" strokeWidth={2.2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-2 flex items-center justify-center gap-5 text-[10px] text-[hsl(var(--muted-foreground))]">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[hsl(var(--primary))]" /> Frequência</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[hsl(var(--accent))]" /> Nota ×10</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[hsl(var(--success))]" /> Participação</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Detail tabs */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <div className="flex flex-wrap gap-2">
          {tabs.map(t => {
            const active = reportType === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setReportType(t.id)}
                className={`group relative flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'border-[hsl(var(--border-strong))] bg-card text-foreground shadow-sm'
                    : 'border-[hsl(var(--border))] bg-transparent text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-foreground'
                }`}
              >
                <t.icon className="h-3.5 w-3.5" />
                {t.label}
                <span className="ml-1 rounded-full bg-[hsl(var(--secondary))] px-1.5 py-0.5 font-mono text-[9px]">
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={reportType}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: REVEAL_EASE }}
        >
          {reportType === 'turma' && (
            <Card>
              <CardHeader title="Detalhamento por turma" subtitle="Distribuição completa de risco" />
              <div className="overflow-x-auto px-5 py-3">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[hsl(var(--border))] text-left text-[hsl(var(--muted-foreground))]">
                      <th className="pb-2 font-medium uppercase tracking-wider">Turma</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Curso</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Total</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Alto</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Médio</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Baixo</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Professor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[hsl(var(--border))]">
                    {mockClasses.map(c => (
                      <tr key={c.id} className="transition-colors hover:bg-[hsl(var(--secondary))]/40">
                        <td className="py-3 font-semibold text-foreground">{c.nome}</td>
                        <td className="py-3 text-[hsl(var(--muted-foreground))]">{c.curso}</td>
                        <td className="py-3 font-mono text-foreground">{c.totalAlunos}</td>
                        <td className="py-3 font-mono font-semibold text-[hsl(var(--risk-high))]">{c.riskDistribution.alto}</td>
                        <td className="py-3 font-mono font-semibold text-[hsl(var(--risk-medium))]">{c.riskDistribution.medio}</td>
                        <td className="py-3 font-mono font-semibold text-[hsl(var(--risk-low))]">{c.riskDistribution.baixo}</td>
                        <td className="py-3 text-[hsl(var(--muted-foreground))]">{c.professor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {reportType === 'risco' && (
            <div className="grid gap-4 md:grid-cols-3">
              {(['alto', 'medio', 'baixo'] as const).map((r, idx) => {
                const students = mockStudents.filter(s => s.risco === r);
                return (
                  <motion.div
                    key={r}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * idx, duration: 0.5, ease: REVEAL_EASE }}
                  >
                    <Card>
                      <CardHeader
                        title={r === 'alto' ? 'Alto risco' : r === 'medio' ? 'Médio risco' : 'Baixo risco'}
                        subtitle={`${students.length} alunos nesta categoria`}
                        right={<RiskBadge risk={r} size="md" />}
                      />
                      <div className="p-4">
                        {students.length > 0 ? (
                          <div className="space-y-1">
                            {students.map(s => (
                              <div
                                key={s.id}
                                className="flex items-center justify-between rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/40 px-3 py-2 text-xs"
                              >
                                <div>
                                  <p className="font-semibold text-foreground">{s.nome}</p>
                                  <p className="text-[10px] text-[hsl(var(--muted-foreground))]">{s.turma}</p>
                                </div>
                                <ArrowRight className="h-3 w-3 text-[hsl(var(--muted-foreground))]" />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="py-4 text-center text-xs text-[hsl(var(--muted-foreground))]">Nenhum aluno nesta faixa</p>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}

          {reportType === 'inadimplencia' && (
            <Card>
              <CardHeader
                title="Detalhamento de inadimplência"
                subtitle="Alunos com pagamentos em atraso"
                right={
                  <span className="flex items-center gap-1.5 rounded-full border border-[hsl(var(--warning))]/30 bg-[hsl(var(--warning))]/10 px-2.5 py-1 text-[10px] font-semibold text-[hsl(var(--warning))]">
                    <DollarSign className="h-3 w-3" /> impacto financeiro
                  </span>
                }
              />
              <div className="overflow-x-auto px-5 py-3">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[hsl(var(--border))] text-left text-[hsl(var(--muted-foreground))]">
                      <th className="pb-2 font-medium uppercase tracking-wider">Aluno</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Turma</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Status</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Risco</th>
                      <th className="pb-2 font-medium uppercase tracking-wider">Impacto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[hsl(var(--border))]">
                    {mockStudents
                      .filter(s => s.statusFinanceiro !== 'em_dia')
                      .map(s => (
                        <tr key={s.id} className="transition-colors hover:bg-[hsl(var(--secondary))]/40">
                          <td className="py-3 font-semibold text-foreground">{s.nome}</td>
                          <td className="py-3 text-[hsl(var(--muted-foreground))]">{s.turma}</td>
                          <td className="py-3">
                            <span className={`font-mono ${
                              s.statusFinanceiro === '2_mais'
                                ? 'font-semibold text-[hsl(var(--risk-high))]'
                                : 'text-[hsl(var(--risk-medium))]'
                            }`}>
                              {s.statusFinanceiro === '2_mais' ? '2+ meses' : '1 mês'}
                            </span>
                          </td>
                          <td className="py-3"><RiskBadge risk={s.risco} /></td>
                          <td className="py-3 text-[10px] text-[hsl(var(--muted-foreground))]">
                            Contribui para elevação do risco
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Individual report */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <Card>
          <CardHeader title="Relatório individual" subtitle="Snapshot por aluno" />
          <div className="p-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-xs font-medium text-[hsl(var(--muted-foreground))]">Aluno:</span>
              <Select defaultValue="ALU001">
                <SelectTrigger className="h-9 w-full border-[hsl(var(--border))] bg-card text-xs sm:w-56">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {mockStudents.map(s => (
                    <SelectItem key={s.id} value={s.id} className="text-xs">{s.nome}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/40 p-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 text-xs">
                  <p>
                    <span className="text-[hsl(var(--muted-foreground))]">Aluno:</span>{' '}
                    <strong className="text-foreground">Ana S. (ALU001)</strong>
                  </p>
                  <p>
                    <span className="text-[hsl(var(--muted-foreground))]">Turma:</span>{' '}
                    <strong className="text-foreground">3A-INFO</strong>
                  </p>
                  <p>
                    <span className="text-[hsl(var(--muted-foreground))]">Risco atual:</span>{' '}
                    <RiskBadge risk="alto" />
                  </p>
                </div>
                <div className="space-y-2 text-xs">
                  <p>
                    <span className="text-[hsl(var(--muted-foreground))]">Frequência:</span>{' '}
                    <strong className="font-mono text-foreground">58%</strong>
                  </p>
                  <p>
                    <span className="text-[hsl(var(--muted-foreground))]">Nota média:</span>{' '}
                    <strong className="font-mono text-foreground">4.2</strong>
                  </p>
                  <p>
                    <span className="text-[hsl(var(--muted-foreground))]">Intervenções:</span>{' '}
                    <strong className="text-foreground">2 ativas</strong>
                  </p>
                </div>
              </div>
              <div className="mt-4 rounded-lg border border-[hsl(var(--accent))]/20 bg-[hsl(var(--accent))]/[0.04] p-3 text-xs">
                <p className="font-semibold text-[hsl(var(--accent))]">Conclusão</p>
                <p className="mt-1 text-[hsl(var(--muted-foreground))]">
                  Risco subiu de baixo para alto em 3 meses. Necessita ação imediata da coordenação.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      <HelpCard title="Como exportar para a diretoria">
        <p>
          Use <strong className="text-foreground">"Gerar PDF"</strong> para um relatório formatado pronto para apresentação,
          ou <strong className="text-foreground">"Exportar CSV"</strong> para análises adicionais. Os relatórios refletem o estado
          atual do sistema com base no período selecionado no cabeçalho.
        </p>
      </HelpCard>

      <BarChart3 className="hidden" />
    </div>
  );
};

export default Relatorios;
