import { RiskLevel } from '@/data/mockData';
import { cn } from '@/lib/utils';

export const RiskBadge = ({ risk, size = 'sm' }: { risk: RiskLevel; size?: 'sm' | 'md' }) => {
  const labels: Record<RiskLevel, string> = { alto: 'Alto', medio: 'Médio', baixo: 'Baixo' };
  const classes: Record<RiskLevel, string> = {
    alto: 'risk-high',
    medio: 'risk-medium',
    baixo: 'risk-low',
  };
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full border font-semibold',
      size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
      classes[risk]
    )}>
      <span className={cn(
        'inline-block rounded-full',
        size === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2',
        risk === 'alto' && 'bg-[hsl(var(--risk-high))] shadow-[0_0_6px_hsl(var(--risk-high))]',
        risk === 'medio' && 'bg-[hsl(var(--risk-medium))] shadow-[0_0_6px_hsl(var(--risk-medium))]',
        risk === 'baixo' && 'bg-[hsl(var(--risk-low))] shadow-[0_0_6px_hsl(var(--risk-low))]',
      )} />
      {labels[risk]}
    </span>
  );
};

export const FinancialBadge = ({ status }: { status: string }) => {
  const map: Record<string, { label: string; cls: string }> = {
    em_dia: { label: 'Em dia', cls: 'risk-low' },
    '1_atraso': { label: '1 atraso', cls: 'risk-medium' },
    '2_mais': { label: '2+ atrasos', cls: 'risk-high' },
  };
  const s = map[status] || map.em_dia;
  return <span className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium', s.cls)}>{s.label}</span>;
};

export const HelpCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="relative overflow-hidden rounded-xl border border-accent/15 bg-accent/[0.04] p-5 backdrop-blur-md">
    <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/10 blur-3xl" />
    <h4 className="relative mb-2 flex items-center gap-2 text-sm font-semibold text-accent">
      <span className="grid h-5 w-5 place-items-center rounded-full bg-accent/15 text-[10px]">?</span>
      {title}
    </h4>
    <div className="relative text-xs leading-relaxed text-zinc-400">{children}</div>
  </div>
);

export const KpiCard = ({
  title, value, subtitle, risk, onClick, active, icon: Icon, trend, emphasis = false,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  risk?: RiskLevel;
  onClick?: () => void;
  active?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  trend?: { value: string; up?: boolean };
  emphasis?: boolean;
}) => {
  const accentColor =
    risk === 'alto' ? 'hsl(var(--risk-high))'
    : risk === 'medio' ? 'hsl(var(--risk-medium))'
    : risk === 'baixo' ? 'hsl(var(--risk-low))'
    : 'hsl(var(--accent))';

  return (
    <button
      onClick={onClick}
      className={cn(
        'group relative w-full overflow-hidden rounded-xl border border-white/[0.06] bg-card/40 p-5 text-left transition-all backdrop-blur-md',
        'hover:-translate-y-0.5 hover:border-white/15 hover:bg-card/80',
        active && 'border-white/20 bg-card/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
        emphasis && 'border-[hsl(var(--risk-high))]/20 bg-card/60 shadow-[0_16px_44px_-32px_hsl(var(--risk-high)/0.55)]',
      )}
    >
      <div
        className="absolute -top-px left-0 right-0 h-px opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
      />
      <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-30"
        style={{ background: accentColor }}
      />
      {emphasis && (
        <div
          className="absolute inset-x-0 bottom-0 h-16 opacity-10"
          style={{ background: `linear-gradient(0deg, ${accentColor}, transparent)` }}
        />
      )}
      <div className="relative flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">{title}</span>
        {Icon && <Icon className="h-3.5 w-3.5 text-zinc-600" />}
      </div>
      <div className="relative mt-2 flex items-baseline justify-between gap-2">
        <span className="font-display text-3xl font-bold text-white num-display" style={{ color: risk ? accentColor : undefined }}>
          {value}
        </span>
        {trend && (
          <span className={cn('text-[10px] font-mono font-semibold', trend.up ? 'text-[hsl(var(--risk-high))]' : 'text-[hsl(var(--success))]')}>
            {trend.up ? '↑' : '↓'} {trend.value}
          </span>
        )}
      </div>
      {subtitle && <span className="relative mt-1 block text-xs text-zinc-500">{subtitle}</span>}
    </button>
  );
};

export const EmptyState = ({ message }: { message: string }) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    <div className="mb-3 grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.03]">
      <span className="text-lg text-zinc-500">∅</span>
    </div>
    <p className="text-sm text-zinc-500">{message}</p>
  </div>
);

export const StatusChip = ({ status }: { status: string }) => {
  const map: Record<string, string> = {
    pendente: 'bg-[hsl(var(--warning)/0.1)] text-[hsl(var(--warning))] border-[hsl(var(--warning)/0.3)]',
    em_andamento: 'bg-[hsl(var(--info)/0.1)] text-[hsl(var(--info))] border-[hsl(var(--info)/0.3)]',
    concluido: 'bg-[hsl(var(--success)/0.1)] text-[hsl(var(--success))] border-[hsl(var(--success)/0.3)]',
    aberto: 'bg-[hsl(var(--risk-high)/0.1)] text-[hsl(var(--risk-high))] border-[hsl(var(--risk-high)/0.3)]',
    fechado: 'bg-white/[0.04] text-zinc-500 border-white/10',
    enviado: 'bg-[hsl(var(--success)/0.1)] text-[hsl(var(--success))] border-[hsl(var(--success)/0.3)]',
    erro: 'bg-[hsl(var(--risk-high)/0.1)] text-[hsl(var(--risk-high))] border-[hsl(var(--risk-high)/0.3)]',
  };
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium capitalize', map[status] || map.pendente)}>
      {status.replace('_', ' ')}
    </span>
  );
};
