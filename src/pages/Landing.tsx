import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  LineChart,
  Sparkles,
  Database,
  Brain,
  HeartHandshake,
  Quote,
  Check,
  Zap,
  GraduationCap,
  AlertOctagon,
  Lightbulb,
  TrendingUp,
  Sun,
  Moon,
  Menu,
} from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';
import { AnimatedCounter } from '@/components/shared/AnimatedCounter';
import { SectionNumber } from '@/components/landing/SectionNumber';
import { GenerativeBackground } from '@/components/landing/GenerativeBackground';
import { DashboardMockup } from '@/components/landing/DashboardMockup';
import { Wordmark } from '@/components/shared/Wordmark';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: REVEAL_EASE },
  }),
};

const featureImportance = [
  { feature: 'Frequência', weight: 32 },
  { feature: 'Nota média', weight: 24 },
  { feature: 'Situação financeira', weight: 18 },
  { feature: 'Participação', weight: 12 },
  { feature: 'Distância da escola', weight: 8 },
  { feature: 'Histórico familiar', weight: 6 },
];

const NAV_ITEMS = [
  { href: '#problema', label: 'O problema', icon: AlertOctagon },
  { href: '#solucao', label: 'Solução', icon: Lightbulb },
  { href: '#modelo', label: 'A IA', icon: Brain },
  { href: '#impacto', label: 'Impacto', icon: TrendingUp },
];

/* ------------------------------------------------------------------ */
/* NAV                                                                 */
/* ------------------------------------------------------------------ */
const FloatingNav = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease: REVEAL_EASE }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[rgba(9,9,11,0.65)] backdrop-blur-2xl"
    >
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:min-h-[68px] sm:px-8">
        <Link to="/" className="flex shrink-0 items-center">
          <Wordmark size="md" />
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {[
            { href: '#problema', label: 'O problema', icon: AlertOctagon },
            { href: '#solucao', label: 'Solução', icon: Lightbulb },
            { href: '#modelo', label: 'A IA', icon: Brain },
            { href: '#impacto', label: 'Impacto', icon: TrendingUp },
          ].map(item => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative flex items-center gap-1.5 rounded-full border border-transparent px-3.5 py-1.5 text-[13px] font-medium text-zinc-400 transition-all hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
              >
                <item.icon className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-[hsl(var(--accent))]" />
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            title={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-white md:hidden"
                aria-label="Abrir menu da landing"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[88vw] max-w-[320px] border-l border-white/10 bg-background/95 p-0 text-foreground backdrop-blur-2xl"
            >
              <SheetTitle className="sr-only">Menu da landing page</SheetTitle>
              <div className="flex h-full flex-col">
                <div className="border-b border-white/10 px-5 py-5">
                  <Wordmark size="md" />
                  <p className="mt-1 text-xs text-zinc-500">Navegacao principal</p>
                </div>
                <div className="flex-1 space-y-2 px-4 py-4">
                  {NAV_ITEMS.map(item => (
                    <SheetClose asChild key={item.href}>
                      <a
                        href={item.href}
                        className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.06]"
                      >
                        <item.icon className="h-4 w-4 text-[hsl(var(--accent))]" />
                        {item.label}
                      </a>
                    </SheetClose>
                  ))}
                </div>
                <div className="border-t border-white/10 px-4 py-4">
                  <SheetClose asChild>
                    <Link
                      to="/app"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-semibold text-white shadow-glow-brand"
                    >
                      Acessar plataforma
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Link
            to="/app"
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-[13px] font-semibold text-white shadow-glow-brand transition-all hover:scale-[1.04] sm:px-5"
          >
            <span className="hidden sm:inline">Acessar plataforma</span>
            <span className="sm:hidden">Entrar</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

/* ------------------------------------------------------------------ */
/* HERO (com impact strip integrado)                                   */
/* ------------------------------------------------------------------ */
const Hero = () => (
  <section className="relative pt-32 pb-16 md:pt-44 md:pb-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: REVEAL_EASE }}
        >
          <div className="pill-badge">
            <span className="pill-dot" />
            Plataforma educacional baseada em Machine Learning
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: REVEAL_EASE }}
          className="mt-7 max-w-5xl text-balance font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] text-gradient-fade sm:text-5xl md:text-7xl lg:text-[80px]"
        >
          Antecipe a evasão escolar antes que ela aconteça.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: REVEAL_EASE }}
          className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg md:text-xl"
        >
          Uma camada de inteligência sobre os dados que sua instituição já possui. Identifique alunos em risco com semanas de antecedência e reduza a evasão com precisão cirúrgica.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease: REVEAL_EASE }}
          className="mt-10 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
        >
          <Link
            to="/app"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 text-[15px] font-semibold text-white shadow-glow-brand transition-all hover:scale-[1.02] sm:w-auto"
          >
            Ver demonstração ao vivo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="#solucao"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3.5 text-[15px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10 sm:w-auto"
          >
            Como funciona
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-6 text-sm text-zinc-500"
        >
          Modo demo com dados simulados • Sem cadastro • Pronto em segundos
        </motion.p>

        <DashboardMockup />

        {/* Impact strip integrado, logo após o mockup */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
          className="mt-16 grid w-full max-w-5xl gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.04] sm:grid-cols-2 md:grid-cols-4"
        >
          {[
            { value: 11, suffix: '%', label: 'Taxa de evasão (Brasil)' },
            { value: 12400, prefix: 'R$ ', label: 'Custo por aluno evadido' },
            { value: 92, suffix: '%', label: 'Acurácia do modelo' },
            { value: 6, suffix: ' sem', label: 'Antecedência da predição' },
          ].map(item => (
            <motion.div key={item.label} variants={revealVariants} className="bg-card/40 p-7 text-center backdrop-blur-md">
              <p className="font-display text-3xl font-bold text-white num-display md:text-4xl">
                <AnimatedCounter to={item.value} prefix={item.prefix} suffix={item.suffix} />
              </p>
              <p className="mt-2 text-xs uppercase tracking-wider text-zinc-500">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* PROBLEMA                                                            */
/* ------------------------------------------------------------------ */
const Problem = () => (
  <section id="problema" className="relative scroll-mt-24 border-t border-white/[0.05] px-4 py-24 sm:px-6 md:py-28">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={revealVariants}>
            <SectionNumber number="01" label="O problema" />
          </motion.div>
          <motion.h2
            variants={revealVariants}
            className="text-balance font-display text-4xl font-extrabold leading-[1.1] text-gradient-fade md:text-5xl"
          >
            A evasão é detectada quando já é tarde demais.
          </motion.h2>
          <motion.p variants={revealVariants} className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-zinc-400">
            No ensino técnico e superior brasileiro, a evasão custa <strong className="text-white">mais de R$ 11 bilhões por ano</strong>. Cada aluno que abandona é uma trajetória interrompida — e um custo direto para escolas, famílias e o setor produtivo.
          </motion.p>

          <motion.ul variants={revealVariants} className="mt-8 space-y-3">
            {[
              'Coordenação trabalha em modo reativo, nunca preventivo',
              'Decisões pedagógicas baseadas em intuição, não em dados',
              'Sinais críticos diluídos em planilhas trimestrais',
              'Equipe não consegue priorizar entre 1.000 alunos',
            ].map(text => (
              <li key={text} className="flex items-start gap-3 text-zinc-300">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[hsl(var(--risk-high))] shadow-[0_0_8px_hsl(var(--risk-high))]" />
                <span className="text-sm">{text}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: REVEAL_EASE }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-3xl bg-gradient-brand opacity-10 blur-3xl" />
          <div className="relative rounded-2xl border border-white/[0.08] bg-card/60 p-8 backdrop-blur-xl">
            <div className="mb-6 flex items-baseline justify-between">
              <p className="font-display text-base font-semibold text-white">Sem IA vs. com PRESENTE!</p>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">simulação</span>
            </div>
            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Sem IA — taxa de evasão</span>
                  <span className="font-mono font-semibold text-[hsl(var(--risk-high))]">15.5%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.04]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '78%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.3, ease: REVEAL_EASE }}
                    className="h-full rounded-full bg-[hsl(var(--risk-high))]"
                  />
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Com PRESENTE! — taxa de evasão</span>
                  <span className="font-mono font-semibold text-[hsl(var(--success))]">5.2%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.04]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '26%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.5, ease: REVEAL_EASE }}
                    className="h-full rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--success))]"
                  />
                </div>
              </div>
            </div>
            <div className="mt-7 flex items-baseline justify-between border-t border-white/[0.05] pt-5">
              <span className="text-xs text-zinc-500">Redução em 8 meses</span>
              <span className="font-display text-2xl font-bold text-gradient-brand num-display">−66%</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* SOLUÇÃO                                                             */
/* ------------------------------------------------------------------ */
const Solution = () => {
  const cards = [
    {
      icon: Database,
      title: 'Conecte os dados',
      body: 'Importe frequência, notas, situação financeira e dados socioeconômicos via planilha ou API. Pipeline auditável e reproduzível.',
      tag: '01',
    },
    {
      icon: Brain,
      title: 'A IA prediz quem está em risco',
      body: 'Modelos XGBoost e Rede Neural classificam cada aluno em alto, médio ou baixo risco — com explicação dos fatores em jogo.',
      tag: '02',
      featured: true,
    },
    {
      icon: HeartHandshake,
      title: 'Sua equipe age com precisão',
      body: 'Ranking de prioridades, modelos de comunicação com famílias e biblioteca de intervenções recomendadas.',
      tag: '03',
    },
  ];

  const supports = [
    { icon: ShieldCheck, title: 'LGPD-ready', body: 'Criptografia, controle de acesso, log de auditoria.' },
    { icon: LineChart, title: 'Dashboards executivos', body: 'KPIs em tempo real para diretoria e mantenedores.' },
    { icon: Sparkles, title: 'IA explicável', body: 'Cada predição vem com motivos. Sem caixa-preta.' },
  ];

  return (
    <section id="solucao" className="relative scroll-mt-24 border-t border-white/[0.05] px-4 py-24 sm:px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <SectionNumber number="02" label="A solução" />
          <h2 className="mx-auto max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] text-gradient-fade md:text-5xl">
            Três passos. Resultados em semanas.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-zinc-400">
            Do primeiro upload de planilha à intervenção pedagógica, o PRESENTE! orquestra todo o ciclo de prevenção.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          className="grid gap-5 md:grid-cols-3"
        >
          {cards.map(card => (
            <motion.div
              key={card.title}
              variants={revealVariants}
              className={`group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-card/40 p-7 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-white/15 hover:bg-card/80 ${
                card.featured ? 'lg:scale-[1.02]' : ''
              }`}
            >
              {card.featured && (
                <div className="absolute -top-px left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
              )}
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-brand opacity-0 blur-3xl transition-opacity group-hover:opacity-25" />
              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <card.icon className="h-5 w-5 text-accent" />
                  </div>
                  <span className="font-mono text-xs font-bold tracking-widest text-zinc-600">{card.tag}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{card.body}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2, ease: REVEAL_EASE }}
          className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.04] md:grid-cols-3"
        >
          {supports.map(item => (
            <div key={item.title} className="flex items-start gap-4 bg-card/40 p-6 backdrop-blur-md">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04]">
                <item.icon className="h-4 w-4 text-accent" />
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-1 text-xs text-zinc-400">{item.body}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* MODELO                                                              */
/* ------------------------------------------------------------------ */
const ModelSection = () => (
  <section id="modelo" className="relative scroll-mt-24 border-t border-white/[0.05] px-4 py-24 sm:px-6 md:py-28">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={revealVariants}>
            <SectionNumber number="03" label="Sob o capô" />
          </motion.div>
          <motion.h2
            variants={revealVariants}
            className="text-balance font-display text-4xl font-extrabold leading-[1.1] text-gradient-fade md:text-5xl"
          >
            Engenharia de dados séria. <span className="text-gradient-brand">IA explicável.</span>
          </motion.h2>
          <motion.p variants={revealVariants} className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-zinc-400">
            Combinamos dois modelos complementares: <strong className="text-white">XGBoost</strong> para interpretabilidade e velocidade, e uma <strong className="text-white">Rede Neural</strong> para padrões não-lineares. Cada decisão é rastreável.
          </motion.p>

          <motion.div variants={revealVariants} className="mt-8 grid gap-4 border-y border-white/[0.05] py-6 sm:grid-cols-3 sm:gap-6">
            {[
              { value: 92, suffix: '%', label: 'Acurácia' },
              { value: 0.89, decimals: 2, label: 'F1-score' },
              { value: 47, label: 'Features' },
            ].map(stat => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-white num-display">
                  <AnimatedCounter to={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.ul variants={revealVariants} className="mt-7 space-y-3">
            {[
              'Pipeline com split 60/20/20 e seed fixa para reprodutibilidade',
              'Sem data leakage: scaling apenas no treino, validação independente',
              'Análise de multicolinearidade (VIF) e feature engineering por domínio',
              'Modelos versionados, scaler e métricas persistidos',
            ].map(item => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-400">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--success))]" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: REVEAL_EASE }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-3xl bg-gradient-brand opacity-10 blur-3xl" />
          <div className="relative rounded-2xl border border-white/[0.08] bg-card/60 p-8 backdrop-blur-xl">
            <div className="mb-1 flex items-baseline justify-between">
              <p className="font-display text-base font-semibold text-white">Importância das variáveis</p>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">SHAP-like</span>
            </div>
            <p className="mb-6 text-xs text-zinc-500">O que mais pesa na predição de risco</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={featureImportance} layout="vertical" margin={{ top: 0, right: 24, left: 8, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.45)' }} tickLine={false} axisLine={false} unit="%" />
                <YAxis
                  type="category"
                  dataKey="feature"
                  tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.7)' }}
                  tickLine={false}
                  axisLine={false}
                  width={140}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  contentStyle={{
                    backgroundColor: 'rgba(15,15,18,0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(value: number) => `${value}%`}
                />
                <Bar dataKey="weight" radius={[0, 8, 8, 0]}>
                  {featureImportance.map((_, idx) => {
                    const colors = [
                      'hsl(var(--primary))',
                      'hsl(var(--accent))',
                      'hsl(var(--risk-medium))',
                      'hsl(var(--success))',
                      'hsl(var(--info))',
                      'hsl(var(--muted-foreground))',
                    ];
                    return <Cell key={idx} fill={colors[idx]} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* IMPACTO + TESTIMONIAL                                               */
/* ------------------------------------------------------------------ */
const Impact = () => (
  <section id="impacto" className="relative scroll-mt-24 border-t border-white/[0.05] px-4 py-24 sm:px-6 md:py-28">
    <div className="mx-auto max-w-7xl">
      <div className="mb-14 text-center">
        <SectionNumber number="04" label="Impacto" />
        <h2 className="mx-auto max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] text-gradient-fade md:text-5xl">
          Resultados que <span className="text-gradient-brand">coordenadores e mantenedores</span> enxergam.
        </h2>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.04] md:grid-cols-4"
      >
        {[
          { value: 12000, prefix: '+', label: 'Alunos monitorados', sub: 'em redes parceiras' },
          { value: 36, suffix: '%', label: 'Redução de evasão', sub: 'em 8 meses' },
          { value: 4.2, decimals: 1, suffix: '×', label: 'ROI estimado', sub: 'no primeiro ano' },
          { value: 18, label: 'Instituições', sub: 'em piloto e produção' },
        ].map(item => (
          <motion.div key={item.label} variants={revealVariants} className="bg-card/40 p-7 backdrop-blur-md">
            <p className="font-display text-4xl font-extrabold text-gradient-brand num-display">
              <AnimatedCounter to={item.value} prefix={item.prefix} suffix={item.suffix} decimals={item.decimals ?? 0} />
            </p>
            <p className="mt-3 text-sm font-semibold text-white">{item.label}</p>
            <p className="mt-0.5 text-xs text-zinc-500">{item.sub}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.figure
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: REVEAL_EASE }}
        className="relative mt-16 overflow-hidden rounded-2xl border border-white/[0.06] bg-card/30 p-10 backdrop-blur-md md:p-14"
      >
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-brand opacity-15 blur-3xl" />
        <Quote className="h-9 w-9 text-accent/40" />
        <blockquote className="mt-6 max-w-3xl text-balance font-display text-xl leading-relaxed text-white md:text-2xl">
          "Em três meses, identificamos 84 alunos em risco que passariam despercebidos. Recuperamos 61 deles. Para nós, isso é o que define um sistema essencial."
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-3 text-sm">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-brand font-display text-xs font-bold text-white">RM</div>
          <div>
            <p className="font-semibold text-white">Renata Moraes</p>
            <p className="text-xs text-zinc-500">Diretora Pedagógica · Rede Educacional Aurora</p>
          </div>
        </figcaption>
      </motion.figure>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* CTA FINAL                                                           */
/* ------------------------------------------------------------------ */
const FinalCTA = () => (
  <section className="relative overflow-hidden border-t border-white/[0.05] px-4 py-24 sm:px-6 md:py-28">
    <div className="absolute inset-0 bg-radial-spotlight opacity-80" />
    <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-brand opacity-15 blur-[140px]" />

    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.85, ease: REVEAL_EASE }}
      className="relative mx-auto max-w-3xl text-center"
    >
      <div className="pill-badge mx-auto">
        <Zap className="h-3.5 w-3.5 text-accent" />
        Pronto em segundos
      </div>
      <h2 className="mt-6 text-balance font-display text-5xl font-extrabold leading-[1.05] tracking-[-0.04em] text-gradient-fade md:text-6xl">
        Veja o PRESENTE<span className="text-gradient-brand">!</span> em ação.
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-zinc-400">
        Modo demo com dados simulados. Sem cadastro, sem fricção. Explore o dashboard executivo, a página de risco e o perfil completo de cada aluno.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          to="/app"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-8 py-4 text-[15px] font-semibold text-white shadow-glow-brand transition-all hover:scale-[1.03] sm:w-auto"
        >
          Entrar na plataforma
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <Link
          to="/app/relatorios"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-[15px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10 sm:w-auto"
        >
          Ver relatórios executivos
        </Link>
      </div>
    </motion.div>
  </section>
);

/* ------------------------------------------------------------------ */
/* FOOTER                                                              */
/* ------------------------------------------------------------------ */
const Footer = () => (
  <footer className="relative border-t border-white/[0.05] bg-background/80 px-4 py-12 backdrop-blur-md sm:px-6">
    <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
      <div className="leading-tight">
        <Wordmark size="md" />
        <p className="mt-1 text-[10px] uppercase tracking-widest text-zinc-500">Prevenção de Evasão · Centelha 3</p>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 sm:gap-6">
        <span className="flex items-center gap-1.5">
          <GraduationCap className="h-3.5 w-3.5" /> Educação · IA · Prevenção
        </span>
        <span className="hidden h-3 w-px bg-white/10 sm:block" />
        <span>© 2026</span>
      </div>
    </div>
  </footer>
);

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
const Landing = () => (
  <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
    <GenerativeBackground />
    <FloatingNav />
    <Hero />
    <Problem />
    <Solution />
    <ModelSection />
    <Impact />
    <FinalCTA />
    <Footer />
  </div>
);

export default Landing;
