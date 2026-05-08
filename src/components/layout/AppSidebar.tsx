import { Link, NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Database,
  AlertTriangle,
  HeartHandshake,
  MessageSquare,
  BarChart3,
  Settings,
  ClipboardList,
  HelpCircle,
  ArrowLeft,
} from 'lucide-react';
import { useDemo } from '@/contexts/DemoContext';
import { Switch } from '@/components/ui/switch';
import { Wordmark } from '@/components/shared/Wordmark';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';

const navItems = [
  { to: '/app', icon: LayoutDashboard, label: 'Visão Geral', exact: true },
  { to: '/app/alunos', icon: Users, label: 'Alunos' },
  { to: '/app/turmas', icon: BookOpen, label: 'Turmas & Cursos' },
  { to: '/app/dados', icon: Database, label: 'Dados & Importação' },
  { to: '/app/risco', icon: AlertTriangle, label: 'Risco & Alertas' },
  { to: '/app/intervencoes', icon: HeartHandshake, label: 'Intervencoes' },
  { to: '/app/comunicacoes', icon: MessageSquare, label: 'Comunicacoes' },
  { to: '/app/relatorios', icon: BarChart3, label: 'Relatorios' },
  { to: '/app/configuracoes', icon: Settings, label: 'Configuracoes' },
  { to: '/app/auditoria', icon: ClipboardList, label: 'Auditoria & Logs' },
  { to: '/app/ajuda', icon: HelpCircle, label: 'Ajuda' },
];

interface AppSidebarProps {
  isMobile?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

interface SidebarContentProps {
  onNavigate?: () => void;
  mobile?: boolean;
}

const SidebarContent = ({ onNavigate, mobile = false }: SidebarContentProps) => {
  const location = useLocation();
  const { demoMode, toggleDemo } = useDemo();

  return (
    <div
      className={cn(
        'flex h-full flex-col bg-[hsl(var(--sidebar-background))]',
        mobile ? 'text-[hsl(var(--sidebar-foreground))]' : 'border-r text-[hsl(var(--sidebar-foreground))]',
      )}
      style={{ borderColor: 'hsl(var(--sidebar-border))' }}
    >
      <Link
        to="/"
        onClick={onNavigate}
        className="group flex items-center gap-2.5 border-b px-5 py-5 transition-colors hover:bg-[hsl(var(--sidebar-accent))]"
        style={{ borderColor: 'hsl(var(--sidebar-border))' }}
      >
        <ArrowLeft className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))] transition-transform group-hover:-translate-x-0.5 group-hover:text-[hsl(var(--foreground))]" />
        <div className="min-w-0 flex-1 leading-tight">
          <Wordmark size="md" className="!text-[hsl(var(--foreground))]" />
          <p className="mt-0.5 truncate text-[10px] uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
            Prevencao de Evasao
          </p>
        </div>
      </Link>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
          Navegação
        </p>
        {navItems.map(item => {
          const isActive = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to);
          return (
            <RouterNavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              onClick={onNavigate}
              className={cn(
                'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all',
                isActive
                  ? 'bg-[hsl(var(--sidebar-accent))] font-medium text-[hsl(var(--foreground))]'
                  : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--sidebar-accent))] hover:text-[hsl(var(--foreground))]',
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-[hsl(var(--primary))] to-[hsl(var(--accent))]" />
              )}
              <item.icon
                className={cn(
                  'h-4 w-4 shrink-0 transition-colors',
                  isActive ? 'text-[hsl(var(--accent))]' : 'text-[hsl(var(--muted-foreground))]',
                )}
              />
              <span className="truncate">{item.label}</span>
            </RouterNavLink>
          );
        })}
      </nav>

      <div className="border-t px-4 py-3" style={{ borderColor: 'hsl(var(--sidebar-border))' }}>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-[hsl(var(--muted-foreground))]">Modo Demo</span>
          <Switch checked={demoMode} onCheckedChange={toggleDemo} className="scale-75" />
        </div>
        {demoMode && (
          <p className="mt-1 flex items-center gap-1.5 text-[10px] text-[hsl(var(--accent))]">
            <span className="h-1 w-1 rounded-full bg-[hsl(var(--accent))] shadow-[0_0_6px_hsl(var(--accent))]" />
            Dados ficticios ativos
          </p>
        )}
      </div>
    </div>
  );
};

export const AppSidebar = ({ isMobile = false, open = false, onOpenChange }: AppSidebarProps) => {
  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="left"
          className="w-[88vw] max-w-[320px] border-r border-[hsl(var(--sidebar-border))] bg-[hsl(var(--sidebar-background))] p-0 text-[hsl(var(--sidebar-foreground))]"
        >
          <SheetTitle className="sr-only">Navegação principal</SheetTitle>
          <SidebarContent mobile onNavigate={() => onOpenChange?.(false)} />
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <aside
      className="sticky top-0 hidden h-screen w-64 shrink-0 md:flex"
      style={{ borderColor: 'hsl(var(--sidebar-border))' }}
    >
      <SidebarContent />
    </aside>
  );
};
