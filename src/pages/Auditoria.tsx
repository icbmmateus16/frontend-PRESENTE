import { useState } from 'react';
import { motion } from 'framer-motion';
import { mockAuditLogs } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Search, Download, Upload, Settings, FileText, AlertTriangle, MessageSquare, Shield, Clock,
} from 'lucide-react';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: REVEAL_EASE },
  }),
};

const actionMeta: { match: string; icon: typeof Upload; color: string }[] = [
  { match: 'importou', icon: Upload, color: 'hsl(var(--primary))' },
  { match: 'alterou', icon: Settings, color: 'hsl(var(--accent))' },
  { match: 'gerou', icon: AlertTriangle, color: 'hsl(var(--warning))' },
  { match: 'fechou', icon: Shield, color: 'hsl(var(--success))' },
  { match: 'registrou', icon: MessageSquare, color: '#A78BFA' },
  { match: 'exportou', icon: Download, color: 'hsl(var(--info))' },
];

const getMeta = (acao: string) => {
  const found = actionMeta.find(m => acao.toLowerCase().includes(m.match));
  return found || { icon: FileText, color: 'hsl(var(--muted-foreground))' };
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

const Auditoria = () => {
  const [search, setSearch] = useState('');
  const [filterUser, setFilterUser] = useState('todos');

  const users = ['todos', ...new Set(mockAuditLogs.map(l => l.usuario))];

  const filtered = mockAuditLogs.filter(l => {
    if (filterUser !== 'todos' && l.usuario !== filterUser) return false;
    if (search && !l.acao.toLowerCase().includes(search.toLowerCase()) && !l.objetoAfetado.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <div className="section-num mb-2">
          <span className="section-num__digit">AL</span>
          <div className="section-num__line" />
          <span>Trilha de auditoria · LGPD</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-gradient-fade">Auditoria & Logs</h2>
        <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
          Registro imutável de todas as ações realizadas no sistema.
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
          { label: 'Eventos hoje', value: 47, icon: Clock, color: 'hsl(var(--primary))' },
          { label: 'Usuários ativos', value: users.length - 1, icon: Shield, color: 'hsl(var(--accent))' },
          { label: 'Imports/exports', value: 6, icon: Upload, color: 'hsl(var(--success))' },
          { label: 'Mudanças críticas', value: 2, icon: AlertTriangle, color: 'hsl(var(--warning))' },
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

      {/* Filters + table */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <Card>
          <CardHeader
            title={`Registro de atividades · ${filtered.length} eventos`}
            subtitle="Todas as ações com timestamp, usuário e objeto afetado"
            right={
              <Button size="sm" variant="outline" className="h-8 border-[hsl(var(--border))] text-xs">
                <Download className="mr-1.5 h-3 w-3" /> Exportar log
              </Button>
            }
          />

          <div className="flex flex-wrap items-center gap-3 border-b border-[hsl(var(--border))] px-5 py-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
              <Input
                placeholder="Buscar ação ou objeto afetado..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="h-8 border-[hsl(var(--border))] bg-card pl-8 text-xs"
              />
            </div>
            <Select value={filterUser} onValueChange={setFilterUser}>
              <SelectTrigger className="h-8 w-full border-[hsl(var(--border))] bg-card text-xs sm:w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {users.map(u => (
                  <SelectItem key={u} value={u} className="text-xs">
                    {u === 'todos' ? 'Todos os usuários' : u}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-[hsl(var(--border))]">
                <tr className="text-left text-[hsl(var(--muted-foreground))]">
                  <th className="px-5 py-2.5 font-medium uppercase tracking-wider">Data/Hora</th>
                  <th className="px-3 py-2.5 font-medium uppercase tracking-wider">Usuário</th>
                  <th className="px-3 py-2.5 font-medium uppercase tracking-wider">Ação</th>
                  <th className="px-3 py-2.5 font-medium uppercase tracking-wider">Objeto afetado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border))]">
                {filtered.map((log, idx) => {
                  const meta = getMeta(log.acao);
                  return (
                    <motion.tr
                      key={log.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.4, ease: REVEAL_EASE }}
                      className="transition-colors hover:bg-[hsl(var(--secondary))]/40"
                    >
                      <td className="px-5 py-3 font-mono text-[hsl(var(--muted-foreground))]">{log.dataHora}</td>
                      <td className="px-3 py-3">
                        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                          <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-brand font-display text-[8px] font-bold text-white">
                            {log.usuario.charAt(0).toUpperCase()}
                          </span>
                          {log.usuario}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className="grid h-6 w-6 place-items-center rounded-md border"
                            style={{
                              borderColor: `${meta.color}30`,
                              backgroundColor: `${meta.color}12`,
                              color: meta.color,
                            }}
                          >
                            <meta.icon className="h-3 w-3" />
                          </span>
                          <span className="font-semibold text-foreground">{log.acao}</span>
                        </span>
                      </td>
                      <td className="px-3 py-3 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">{log.objetoAfetado}</td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-[hsl(var(--border))] px-5 py-3 text-[11px] text-[hsl(var(--muted-foreground))]">
            <span>Logs preservados por <strong className="text-foreground">5 anos</strong> conforme política LGPD</span>
            <span>Mostrando {filtered.length} de {mockAuditLogs.length} eventos</span>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Auditoria;
