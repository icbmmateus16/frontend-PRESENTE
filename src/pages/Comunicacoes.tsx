import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockCommunications, messageTemplates, mockStudents } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { StatusChip, HelpCard } from '@/components/shared/Badges';
import { Send, MessageSquare, Mail, FileText, AlertTriangle, CheckCircle, Clock, Inbox } from 'lucide-react';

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

const initialsOf = (nome: string) => nome.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();

const channelMeta: Record<string, { icon: typeof MessageSquare; label: string; color: string }> = {
  whatsapp: { icon: MessageSquare, label: 'WhatsApp', color: '#25D366' },
  email: { icon: Mail, label: 'Email', color: 'hsl(var(--primary))' },
  interno: { icon: FileText, label: 'Interno', color: 'hsl(var(--accent))' },
};

const Comunicacoes = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(messageTemplates[0].id);
  const [selectedStudent, setSelectedStudent] = useState(mockStudents[0].id);
  const [canal, setCanal] = useState('interno');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const template = messageTemplates.find(t => t.id === selectedTemplate)!;
  const student = mockStudents.find(s => s.id === selectedStudent)!;

  const preview = template.corpo
    .replace('{NOME}', student.nome)
    .replace('{TURMA}', student.turma)
    .replace('{RISCO}', student.risco.toUpperCase())
    .replace('{MOTIVOS}', student.motivos.join(', ') || 'nenhum');

  const handleSend = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setTimeout(() => setSent(false), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <div className="section-num mb-2">
          <span className="section-num__digit">CM</span>
          <div className="section-num__line" />
          <span>Mensagens e templates</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-gradient-fade">Comunicações</h2>
        <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
          Envie mensagens (simuladas) por WhatsApp, e-mail ou nota interna — com variáveis dinâmicas.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        className="grid gap-px overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--border))] md:grid-cols-4"
      >
        {[
          { label: 'Enviadas hoje', value: 12, icon: Send, color: 'hsl(var(--primary))' },
          { label: 'Pendentes', value: 3, icon: Clock, color: 'hsl(var(--warning))' },
          { label: 'Templates', value: messageTemplates.length, icon: FileText, color: 'hsl(var(--accent))' },
          { label: 'Taxa de entrega', value: '98%', icon: CheckCircle, color: 'hsl(var(--success))' },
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

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Compose */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-3">
          <Card>
            <CardHeader title="Nova mensagem" subtitle="Use templates com variáveis pré-preenchidas" />
            <div className="space-y-4 p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                    Modelo
                  </label>
                  <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                    <SelectTrigger className="h-9 border-[hsl(var(--border))] bg-card text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {messageTemplates.map(t => (
                        <SelectItem key={t.id} value={t.id} className="text-xs">{t.nome}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                    Aluno destinatário
                  </label>
                  <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                    <SelectTrigger className="h-9 border-[hsl(var(--border))] bg-card text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {mockStudents.map(s => (
                        <SelectItem key={s.id} value={s.id} className="text-xs">
                          {s.nome} ({s.id})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                  Canal
                </label>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(channelMeta).map(([key, meta]) => {
                    const active = canal === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setCanal(key)}
                        className={`group relative flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                          active
                            ? 'border-[hsl(var(--border-strong))] bg-card text-foreground shadow-sm'
                            : 'border-[hsl(var(--border))] bg-transparent text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-foreground'
                        }`}
                      >
                        <meta.icon className="h-3.5 w-3.5" style={{ color: active ? meta.color : undefined }} />
                        {meta.label}
                      </button>
                    );
                  })}
                </div>
                {canal !== 'interno' && (
                  <div className="mt-2 flex items-center gap-1.5 rounded-md border border-[hsl(var(--warning))]/30 bg-[hsl(var(--warning))]/10 px-3 py-1.5 text-[10px] text-[hsl(var(--warning))]">
                    <AlertTriangle className="h-3 w-3" />
                    <span>Modo demo — envio é simulado, não chega ao destinatário real</span>
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                  Prévia da mensagem
                </label>
                <Textarea
                  value={preview}
                  readOnly
                  className="min-h-[110px] border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/40 text-xs"
                />
                <p className="mt-1.5 flex flex-wrap gap-2 text-[10px] text-[hsl(var(--muted-foreground))]">
                  <span>Variáveis disponíveis:</span>
                  {['{NOME}', '{TURMA}', '{RISCO}', '{MOTIVOS}'].map(v => (
                    <span key={v} className="rounded border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-1.5 py-0.5 font-mono text-[hsl(var(--muted-foreground))]">
                      {v}
                    </span>
                  ))}
                </p>
              </div>

              <Button
                onClick={handleSend}
                disabled={sending}
                className={`h-10 w-full rounded-full text-xs font-semibold ${
                  sent
                    ? 'bg-[hsl(var(--success))] text-white'
                    : 'bg-gradient-brand text-white shadow-glow-brand hover:scale-[1.01]'
                }`}
              >
                {sending ? (
                  <>
                    <div className="mr-2 h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Enviando...
                  </>
                ) : sent ? (
                  <>
                    <CheckCircle className="mr-1.5 h-4 w-4" /> Enviado com sucesso
                  </>
                ) : (
                  <>
                    <Send className="mr-1.5 h-4 w-4" /> Enviar mensagem
                  </>
                )}
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* History */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader
              title="Histórico"
              subtitle="Últimas comunicações registradas"
              right={
                <span className="flex items-center gap-1.5 text-[10px] font-mono text-[hsl(var(--muted-foreground))]">
                  <Inbox className="h-3 w-3" /> {mockCommunications.length} total
                </span>
              }
            />
            <div className="space-y-2 p-4">
              <AnimatePresence>
                {mockCommunications.map((c, idx) => {
                  const st = mockStudents.find(s => s.id === c.alunoId);
                  const meta = channelMeta[c.canal];
                  return (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx, duration: 0.5, ease: REVEAL_EASE }}
                      className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/40 p-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-brand font-display text-[10px] font-bold text-white">
                          {st ? initialsOf(st.nome) : '??'}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-xs font-semibold text-foreground">{st?.nome || c.alunoId}</p>
                            <StatusChip status={c.status} />
                          </div>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[hsl(var(--muted-foreground))]">
                            {c.mensagem}
                          </p>
                          <div className="mt-2 flex items-center gap-2 text-[10px] text-[hsl(var(--muted-foreground))]">
                            <span
                              className="inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5"
                              style={{
                                borderColor: `${meta.color}40`,
                                backgroundColor: `${meta.color}15`,
                                color: meta.color,
                              }}
                            >
                              <meta.icon className="h-2.5 w-2.5" />
                              {meta.label}
                            </span>
                            <span className="font-mono">{c.data}</span>
                            <span>·</span>
                            <span className="truncate">{c.template}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </Card>
        </motion.div>
      </div>

      <HelpCard title="Sobre o módulo de comunicações">
        <p>
          As mensagens são <strong className="text-foreground">simuladas</strong> em modo demo — para envio real, integre
          com Twilio (WhatsApp/SMS) ou um provedor SMTP. Os templates aceitam variáveis que são substituídas
          automaticamente com base no aluno selecionado.
        </p>
      </HelpCard>
    </div>
  );
};

export default Comunicacoes;
