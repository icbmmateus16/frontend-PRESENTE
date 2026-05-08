import { useState } from 'react';
import { motion } from 'framer-motion';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { ThresholdSlider } from '@/components/shared/ThresholdSlider';
import { Award, Calendar, Activity, ShieldCheck, Users, Lock, Eye, Settings as SettingsIcon, Save, ArrowRight } from 'lucide-react';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: REVEAL_EASE },
  }),
};

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-card/40 backdrop-blur-md ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ title, subtitle, icon: Icon }: { title: string; subtitle?: string; icon?: typeof Users }) => (
  <div className="flex items-center gap-3 border-b border-[hsl(var(--border))] px-5 py-4">
    {Icon && (
      <div className="grid h-8 w-8 place-items-center rounded-lg border border-[hsl(var(--border-strong))] bg-[hsl(var(--secondary))]">
        <Icon className="h-4 w-4 text-[hsl(var(--accent))]" />
      </div>
    )}
    <div>
      <p className="font-display text-sm font-semibold text-foreground">{title}</p>
      {subtitle && <p className="mt-0.5 text-[11px] text-[hsl(var(--muted-foreground))]">{subtitle}</p>}
    </div>
  </div>
);

const Configuracoes = () => {
  const [anonimizar, setAnonimizar] = useState(false);
  const [permissions, setPermissions] = useState({
    profDataFin: false,
    coordThresh: true,
    profAlerts: true,
  });

  const profiles = [
    {
      perfil: 'Gestor',
      permissoes: 'Acesso total ao sistema',
      icon: ShieldCheck,
      color: 'hsl(var(--primary))',
      members: 2,
    },
    {
      perfil: 'Coordenação',
      permissoes: 'Tudo, exceto configurações de sistema',
      icon: Users,
      color: 'hsl(var(--accent))',
      members: 5,
    },
    {
      perfil: 'Professor',
      permissoes: 'Apenas turmas próprias',
      icon: Eye,
      color: 'hsl(var(--success))',
      members: 24,
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <div className="section-num mb-2">
          <span className="section-num__digit">CG</span>
          <div className="section-num__line" />
          <span>Parametrização do sistema</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-gradient-fade">Configurações</h2>
        <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
          Ajuste limiares de risco, perfis de acesso e políticas de privacidade.
        </p>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Thresholds */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Thresholds de risco"
              subtitle="Limiares automáticos do classificador. Mudanças impactam a próxima análise."
              icon={SettingsIcon}
            />
            <div className="grid gap-3 p-5 md:grid-cols-3">
              <ThresholdSlider label="Nota Média" max={10} high={5} medium={6.5} icon={Award} />
              <ThresholdSlider label="Frequência" unit="%" max={100} high={65} medium={75} icon={Calendar} />
              <ThresholdSlider label="Participação" unit="%" max={100} high={40} medium={60} icon={Activity} />
            </div>
            <div className="flex items-center justify-between border-t border-[hsl(var(--border))] px-5 py-3">
              <p className="text-[11px] text-[hsl(var(--muted-foreground))]">Última alteração: <strong className="text-foreground">há 6 dias</strong> · por <strong className="text-foreground">coord@escola.edu</strong></p>
              <Button size="sm" className="h-8 rounded-full bg-gradient-brand text-xs text-white shadow-glow-brand">
                <Save className="mr-1.5 h-3 w-3" /> Salvar thresholds
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* User profiles */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
          <Card>
            <CardHeader title="Perfis de usuário" subtitle="Controle de acesso por papel" icon={Users} />
            <div className="space-y-2 p-4">
              {profiles.map(p => (
                <div
                  key={p.perfil}
                  className="group flex items-center gap-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/40 p-3 transition-colors hover:bg-[hsl(var(--secondary))]"
                >
                  <div
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[hsl(var(--border-strong))]"
                    style={{ backgroundColor: `${p.color}15`, color: p.color }}
                  >
                    <p.icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">{p.perfil}</p>
                      <span className="font-mono text-[10px] text-[hsl(var(--muted-foreground))]">{p.members} ativos</span>
                    </div>
                    <p className="text-[11px] text-[hsl(var(--muted-foreground))]">{p.permissoes}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px] text-[hsl(var(--muted-foreground))] hover:text-foreground">
                    Editar <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Permissions */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}>
          <Card>
            <CardHeader title="Permissões granulares" subtitle="Liberações específicas por perfil" icon={Lock} />
            <div className="space-y-1 p-4">
              {[
                { key: 'profDataFin', label: 'Professor vê dados financeiros', sub: 'Inadimplência e situação de pagamento' },
                { key: 'coordThresh', label: 'Coordenação edita thresholds', sub: 'Limiares do classificador IA' },
                { key: 'profAlerts', label: 'Professor cria alertas manuais', sub: 'Marcar aluno como prioridade fora do modelo' },
              ].map(p => (
                <div
                  key={p.key}
                  className="flex items-center justify-between rounded-lg p-3 transition-colors hover:bg-[hsl(var(--secondary))]/60"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{p.label}</p>
                    <p className="text-[11px] text-[hsl(var(--muted-foreground))]">{p.sub}</p>
                  </div>
                  <Switch
                    checked={permissions[p.key as keyof typeof permissions]}
                    onCheckedChange={v => setPermissions({ ...permissions, [p.key]: v })}
                  />
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Privacy */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3} className="lg:col-span-2">
          <Card>
            <CardHeader title="Privacidade & LGPD" subtitle="Proteção de dados dos alunos" icon={ShieldCheck} />
            <div className="grid gap-px bg-[hsl(var(--border))] md:grid-cols-3">
              <div className="bg-card p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Anonimizar nomes</p>
                    <p className="mt-0.5 text-[11px] text-[hsl(var(--muted-foreground))]">Exibe iniciais ou ID</p>
                  </div>
                  <Switch checked={anonimizar} onCheckedChange={setAnonimizar} />
                </div>
                {anonimizar && (
                  <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[hsl(var(--success))]">
                    <span className="h-1 w-1 rounded-full bg-[hsl(var(--success))]" />
                    Aplicado em todo o sistema
                  </p>
                )}
              </div>
              <div className="bg-card p-5">
                <p className="text-sm font-medium text-foreground">Retenção de dados</p>
                <p className="mt-0.5 text-[11px] text-[hsl(var(--muted-foreground))]">5 anos após egresso</p>
                <Button variant="outline" size="sm" className="mt-3 h-7 text-[10px]">
                  Editar política
                </Button>
              </div>
              <div className="bg-card p-5">
                <p className="text-sm font-medium text-foreground">Auditoria de acessos</p>
                <p className="mt-0.5 text-[11px] text-[hsl(var(--muted-foreground))]">Todas as ações registradas</p>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[hsl(var(--success))]">
                  <span className="h-1 w-1 rounded-full bg-[hsl(var(--success))]" />
                  ativo
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Configuracoes;
