import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { HelpCard } from '@/components/shared/Badges';
import {
  Upload, FileText, Wand2, CheckCircle, XCircle, AlertTriangle, Database, FileSpreadsheet,
  ArrowRight, Sparkles, Hash, ChevronRight,
} from 'lucide-react';
import { useDemo } from '@/contexts/DemoContext';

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

const CardHeader = ({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) => (
  <div className="flex items-baseline justify-between border-b border-[hsl(var(--border))] px-5 py-4">
    <div>
      <p className="font-display text-sm font-semibold text-foreground">{title}</p>
      {subtitle && <p className="mt-0.5 text-[11px] text-[hsl(var(--muted-foreground))]">{subtitle}</p>}
    </div>
    {right}
  </div>
);

const Dados = () => {
  const { demoMode } = useDemo();
  const [importStatus, setImportStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const simulateImport = () => {
    setImportStatus('loading');
    setTimeout(() => setImportStatus('success'), 2000);
  };

  const sources = [
    {
      icon: Upload,
      tag: '01',
      title: 'Upload CSV',
      body: 'Importe frequência, notas, participação e dados financeiros via planilha estruturada.',
      cta: importStatus === 'loading' ? 'Importando...' : 'Selecionar arquivo',
      onClick: simulateImport,
      featured: true,
    },
    {
      icon: FileText,
      tag: '02',
      title: 'Formulário manual',
      body: 'Cadastre dados de alunos individualmente — útil para complementar a base.',
      cta: 'Abrir formulário',
      onClick: () => {},
      featured: false,
    },
    {
      icon: Wand2,
      tag: '03',
      title: 'Modo demo',
      body: 'Gere dados sintéticos para testar o sistema sem dados reais da instituição.',
      cta: demoMode ? 'Demo ativo' : 'Gerar dados',
      onClick: () => {},
      featured: false,
      disabled: demoMode,
    },
  ];

  const mapping = [
    { csv: 'matricula', campo: 'aluno_id', ok: true, type: 'string' },
    { csv: 'nome_aluno', campo: 'nome', ok: true, type: 'string' },
    { csv: 'turma_cod', campo: 'turma', ok: true, type: 'string' },
    { csv: 'freq_pct', campo: 'frequencia', ok: true, type: 'number' },
    { csv: 'media_notas', campo: 'nota_media', ok: true, type: 'number' },
    { csv: 'participacao', campo: 'participacao', ok: false, type: 'number' },
    { csv: 'status_pgto', campo: 'status_financeiro', ok: true, type: 'enum' },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <div className="section-num mb-2">
          <span className="section-num__digit">DI</span>
          <div className="section-num__line" />
          <span>Pipeline de dados</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-gradient-fade">Dados & Importação</h2>
        <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
          Conecte fontes de dados, mapeie colunas e valide a qualidade antes da inferência.
        </p>
      </motion.div>

      {/* Hero stats */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        className="grid gap-px overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--border))] md:grid-cols-4"
      >
        {[
          { label: 'Registros importados', value: '1.247', icon: Database, color: 'hsl(var(--primary))' },
          { label: 'Última sincronia', value: 'há 2h', icon: Sparkles, color: 'hsl(var(--accent))' },
          { label: 'Colunas mapeadas', value: '6 de 7', icon: Hash, color: 'hsl(var(--warning))' },
          { label: 'Qualidade dos dados', value: '98%', icon: CheckCircle, color: 'hsl(var(--success))' },
        ].map(s => (
          <motion.div key={s.label} variants={fadeUp} className="bg-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">{s.label}</span>
              <s.icon className="h-3.5 w-3.5" style={{ color: s.color }} />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-foreground num-display">{s.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Data sources */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        className="grid gap-4 md:grid-cols-3"
      >
        {sources.map(src => (
          <motion.button
            key={src.title}
            variants={fadeUp}
            onClick={src.onClick}
            disabled={src.disabled}
            className={`group relative overflow-hidden rounded-xl border bg-card/40 p-6 text-left backdrop-blur-md transition-all hover:-translate-y-0.5 disabled:opacity-50 ${
              src.featured ? 'border-[hsl(var(--accent))]/40' : 'border-[hsl(var(--border))] hover:border-[hsl(var(--border-strong))]'
            }`}
          >
            {src.featured && (
              <div className="absolute -top-px left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-[hsl(var(--accent))] to-transparent" />
            )}
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-brand opacity-0 blur-3xl transition-opacity group-hover:opacity-15" />
            <div className="relative">
              <div className="mb-4 flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-[hsl(var(--border-strong))] bg-[hsl(var(--secondary))]">
                  <src.icon className="h-5 w-5 text-[hsl(var(--accent))]" />
                </div>
                <span className="font-mono text-xs font-bold tracking-widest text-[hsl(var(--muted-foreground))]">{src.tag}</span>
              </div>
              <h3 className="font-display text-base font-bold text-foreground">{src.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">{src.body}</p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[hsl(var(--primary))]">
                {src.cta}
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Mapeamento */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <Card>
          <CardHeader
            title="Mapeamento de colunas"
            subtitle="Configure como o CSV se conecta aos campos internos"
            right={
              <span className="flex items-center gap-1.5 rounded-full border border-[hsl(var(--border-strong))] bg-[hsl(var(--secondary))] px-2.5 py-1 text-[10px] font-mono text-[hsl(var(--muted-foreground))]">
                <FileSpreadsheet className="h-3 w-3" /> 7 colunas
              </span>
            }
          />
          <div className="overflow-x-auto px-5 py-3">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[hsl(var(--border))] text-left text-[hsl(var(--muted-foreground))]">
                  <th className="pb-2 font-medium uppercase tracking-wider">Coluna CSV</th>
                  <th className="pb-2 font-medium"></th>
                  <th className="pb-2 font-medium uppercase tracking-wider">Campo interno</th>
                  <th className="pb-2 font-medium uppercase tracking-wider">Tipo</th>
                  <th className="pb-2 font-medium uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {mapping.map(r => (
                  <tr key={r.csv} className="transition-colors hover:bg-[hsl(var(--secondary))]/40">
                    <td className="py-3 font-mono text-[hsl(var(--muted-foreground))]">{r.csv}</td>
                    <td className="py-3"><ChevronRight className="h-3 w-3 text-[hsl(var(--muted-foreground))]" /></td>
                    <td className="py-3 font-medium text-foreground">{r.campo}</td>
                    <td className="py-3">
                      <span className="rounded border border-[hsl(var(--border-strong))] bg-[hsl(var(--secondary))] px-2 py-0.5 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                        {r.type}
                      </span>
                    </td>
                    <td className="py-3">
                      {r.ok ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--success))]/10 px-2 py-0.5 text-[10px] font-medium text-[hsl(var(--success))]">
                          <CheckCircle className="h-2.5 w-2.5" /> mapeado
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--warning))]/10 px-2 py-0.5 text-[10px] font-medium text-[hsl(var(--warning))]">
                          <AlertTriangle className="h-2.5 w-2.5" /> revisar
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      {/* Status */}
      <AnimatePresence>
        {importStatus !== 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <Card className={
              importStatus === 'success' ? 'border-[hsl(var(--success))]/30'
              : importStatus === 'error' ? 'border-[hsl(var(--risk-high))]/30'
              : ''
            }>
              <div className="flex items-center gap-3 p-5">
                {importStatus === 'loading' && (
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-[hsl(var(--primary))]/10">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-[hsl(var(--primary))] border-t-transparent" />
                  </div>
                )}
                {importStatus === 'success' && (
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-[hsl(var(--success))]/15">
                    <CheckCircle className="h-5 w-5 text-[hsl(var(--success))]" />
                  </div>
                )}
                {importStatus === 'error' && (
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-[hsl(var(--risk-high))]/15">
                    <XCircle className="h-5 w-5 text-[hsl(var(--risk-high))]" />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {importStatus === 'loading' && 'Analisando e importando dados...'}
                    {importStatus === 'success' && 'Importação concluída com sucesso'}
                    {importStatus === 'error' && 'Erro na importação — coluna ausente'}
                  </p>
                  {importStatus === 'success' && (
                    <p className="mt-0.5 text-xs text-[hsl(var(--muted-foreground))]">
                      <span className="font-mono font-semibold text-[hsl(var(--success))]">5 registros inseridos</span>
                      <span className="ml-2">·</span>
                      <span className="ml-2 font-mono">0 erros</span>
                      <span className="ml-2">·</span>
                      <span className="ml-2 font-mono">1 aviso</span>
                    </p>
                  )}
                </div>
                {importStatus === 'success' && (
                  <Button size="sm" variant="outline" className="ml-auto h-8 text-xs">
                    Ver detalhes
                  </Button>
                )}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <HelpCard title="Formatos aceitos">
        <p>
          O sistema aceita arquivos <strong className="text-foreground">CSV com codificação UTF-8</strong> e até 50MB.
          As colunas são mapeadas automaticamente quando o cabeçalho é reconhecido. Dados faltantes são sinalizados
          durante a validação e exibidos no painel de qualidade acima.
        </p>
      </HelpCard>
    </div>
  );
};

export default Dados;
