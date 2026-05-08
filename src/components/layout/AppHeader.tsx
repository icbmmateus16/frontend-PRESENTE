import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle,
  ChevronDown,
  Database,
  GraduationCap,
  HelpCircle,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings as SettingsIcon,
  Sparkles,
  Sun,
  User,
  X,
  Zap,
} from 'lucide-react';
import { useDemo, useDemoData } from '@/contexts/DemoContext';
import { useTheme } from '@/hooks/useTheme';
import { RiskBadge } from '@/components/shared/Badges';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const schools = [
  'Escola Técnica Municipal',
  'ETEC Centro',
  'Instituto Federal — IFSP',
  'Colégio Nossa Senhora',
];

const periods = ['Nov/2025', 'Out/2025', 'Set/2025', 'Ago/2025', 'Jul/2025'];

const initialsOf = (nome: string) =>
  nome.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();

const ModelStatusPopover = () => {
  const [retraining, setRetraining] = useState(false);

  const handleRetrain = () => {
    setRetraining(true);
    setTimeout(() => setRetraining(false), 2000);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--accent))]/30 bg-[hsl(var(--accent))]/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[hsl(var(--accent))] transition-colors hover:bg-[hsl(var(--accent))]/15">
          <Sparkles className="h-3 w-3" />
          IA ativa
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[min(20rem,calc(100vw-2rem))] p-0">
        <div className="border-b p-4" style={{ borderColor: 'hsl(var(--border))' }}>
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-brand text-white">
              <Brain className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-foreground">Modelo ativo</p>
              <p className="text-[11px] text-muted-foreground">XGBoost + Rede Neural - ensemble</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 p-4">
          {[
            { label: 'Acurácia', value: '92%', color: 'text-[hsl(var(--success))]' },
            { label: 'F1-score', value: '0.89', color: 'text-foreground' },
            { label: 'Treinado em', value: '15/Nov/2025', color: 'text-foreground' },
            { label: 'Última inferência', value: 'há 12 minutos', color: 'text-muted-foreground' },
            { label: 'Próxima predição', value: 'automática (24h)', color: 'text-muted-foreground' },
          ].map(stat => (
            <div key={stat.label} className="flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{stat.label}</span>
              <span className={`font-mono text-xs font-semibold ${stat.color}`}>{stat.value}</span>
            </div>
          ))}
        </div>

        <div className="border-t p-3" style={{ borderColor: 'hsl(var(--border))' }}>
          <Button
            size="sm"
            className="h-9 w-full bg-gradient-brand text-xs font-semibold text-white shadow-glow-brand hover:opacity-90"
            onClick={handleRetrain}
            disabled={retraining}
          >
            {retraining ? (
              <>
                <div className="mr-1.5 h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Treinando...
              </>
            ) : (
              <>
                <Zap className="mr-1.5 h-3.5 w-3.5" />
                Reentrenar agora
              </>
            )}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

const SearchPopover = () => {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery } = useDemo();
  const { students, classes } = useDemoData();
  const [open, setOpen] = useState(false);
  const q = searchQuery.trim().toLowerCase();

  const studentResults = useMemo(() => {
    if (!q) return [];
    return students
      .filter(student =>
        student.nome.toLowerCase().includes(q) ||
        student.id.toLowerCase().includes(q) ||
        student.turma.toLowerCase().includes(q),
      )
      .slice(0, 5);
  }, [q, students]);

  const classResults = useMemo(() => {
    if (!q) return [];
    return classes
      .filter(classItem => classItem.nome.toLowerCase().includes(q) || classItem.curso.toLowerCase().includes(q))
      .slice(0, 3);
  }, [q, classes]);

  const showPopover = open && q.length > 0;
  const totalResults = studentResults.length + classResults.length;

  const clearSearch = () => {
    setSearchQuery('');
    setOpen(false);
  };

  return (
    <Popover open={showPopover} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="relative w-full sm:w-auto">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar aluno, turma..."
            value={searchQuery}
            onChange={event => {
              setSearchQuery(event.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            className="h-9 w-full border-[hsl(var(--border))] bg-card pl-8 text-xs placeholder:text-muted-foreground sm:w-56"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-[hsl(var(--secondary))] hover:text-foreground"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-[min(20rem,calc(100vw-2rem))] p-0"
        onOpenAutoFocus={event => event.preventDefault()}
      >
        {totalResults === 0 ? (
          <div className="p-8 text-center">
            <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-[hsl(var(--secondary))]">
              <Search className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-sm font-semibold text-foreground">Nada encontrado</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">Tente outro termo ou ID de aluno</p>
          </div>
        ) : (
          <div className="max-h-[420px] overflow-y-auto">
            {studentResults.length > 0 && (
              <div>
                <p className="border-b px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground" style={{ borderColor: 'hsl(var(--border))' }}>
                  Alunos - {studentResults.length}
                </p>
                {studentResults.map(student => (
                  <button
                    key={student.id}
                    onClick={() => {
                      clearSearch();
                      navigate(`/app/alunos?id=${student.id}`);
                    }}
                    className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-[hsl(var(--secondary))]"
                  >
                    <div
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold text-white ${
                        student.risco === 'alto'
                          ? 'bg-[hsl(var(--risk-high))]'
                          : student.risco === 'medio'
                            ? 'bg-[hsl(var(--risk-medium))]'
                            : 'bg-[hsl(var(--risk-low))]'
                      }`}
                    >
                      {initialsOf(student.nome)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="truncate text-xs font-semibold text-foreground">{student.nome}</p>
                        <span className="font-mono text-[9px] text-muted-foreground">{student.id}</span>
                      </div>
                      <p className="text-[10px] text-muted-foreground">
                        {student.turma} - freq {student.frequencia}% - nota {student.notaMedia}
                      </p>
                    </div>
                    <RiskBadge risk={student.risco} />
                  </button>
                ))}
              </div>
            )}

            {classResults.length > 0 && (
              <div className="border-t" style={{ borderColor: 'hsl(var(--border))' }}>
                <p className="border-b px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground" style={{ borderColor: 'hsl(var(--border))' }}>
                  Turmas - {classResults.length}
                </p>
                {classResults.map(classItem => (
                  <button
                    key={classItem.id}
                    onClick={() => {
                      clearSearch();
                      navigate('/app/turmas');
                    }}
                    className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-[hsl(var(--secondary))]"
                  >
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border bg-card" style={{ borderColor: 'hsl(var(--border))' }}>
                      <BookOpen className="h-4 w-4 text-[hsl(var(--accent))]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-foreground">{classItem.nome}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {classItem.curso} - {classItem.totalAlunos} alunos
                      </p>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};

const NotificationsPopover = () => {
  const navigate = useNavigate();
  const { demoMode } = useDemo();
  const { alerts } = useDemoData();
  const openAlerts = alerts.filter(alert => alert.status === 'aberto');

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="relative rounded-md p-2 transition-colors hover:bg-[hsl(var(--secondary))]">
          <Bell className="h-4 w-4 text-muted-foreground" />
          {demoMode && openAlerts.length > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[hsl(var(--risk-high))] text-[9px] font-bold text-white shadow-[0_0_8px_hsl(var(--risk-high)/0.6)]">
              {openAlerts.length}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="w-[min(24rem,calc(100vw-2rem))] p-0">
        <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: 'hsl(var(--border))' }}>
          <div>
            <p className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
              <AlertTriangle className="h-4 w-4 text-[hsl(var(--risk-high))]" />
              Alertas ativos
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {openAlerts.length} aberto(s) - gerados pelo modelo
            </p>
          </div>
          <span className="rounded-full border bg-card px-2 py-0.5 font-mono text-[10px] text-muted-foreground" style={{ borderColor: 'hsl(var(--border))' }}>
            {alerts.length} total
          </span>
        </div>

        {openAlerts.length === 0 ? (
          <div className="p-8 text-center">
            <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-[hsl(var(--success))]/15">
              <CheckCircle className="h-5 w-5 text-[hsl(var(--success))]" />
            </div>
            <p className="text-sm font-semibold text-foreground">Sem alertas pendentes</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">Todos os riscos foram tratados ou estão monitorados</p>
          </div>
        ) : (
          <div className="max-h-[420px] divide-y overflow-y-auto" style={{ borderColor: 'hsl(var(--border))' }}>
            {openAlerts.map(alert => (
              <button
                key={alert.id}
                onClick={() => navigate('/app/risco')}
                className="flex w-full items-start gap-3 p-3.5 text-left transition-colors hover:bg-[hsl(var(--secondary))]"
              >
                <span
                  className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                    alert.gravidade === 'alto'
                      ? 'bg-[hsl(var(--risk-high))] shadow-[0_0_8px_hsl(var(--risk-high))]'
                      : 'bg-[hsl(var(--risk-medium))] shadow-[0_0_6px_hsl(var(--risk-medium))]'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-xs font-semibold text-foreground">{alert.tipo}</p>
                    <span className="font-mono text-[10px] text-muted-foreground">{alert.data}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    <span className="text-foreground">{alert.aluno}</span> - {alert.descricao}
                  </p>
                </div>
                <ArrowRight className="mt-1 h-3 w-3 shrink-0 text-muted-foreground" />
              </button>
            ))}
          </div>
        )}

        <div className="border-t p-2" style={{ borderColor: 'hsl(var(--border))' }}>
          <Button variant="ghost" size="sm" className="w-full text-xs" onClick={() => navigate('/app/risco')}>
            Abrir Console de Risco
            <ArrowRight className="ml-1 h-3 w-3" />
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

const UserMenu = () => {
  const navigate = useNavigate();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex cursor-pointer items-center gap-2 rounded-md border bg-card px-2 py-1.5 transition-colors hover:bg-[hsl(var(--secondary))] sm:px-2.5"
          style={{ borderColor: 'hsl(var(--border))' }}
        >
          <div className="grid h-6 w-6 place-items-center rounded-full bg-gradient-brand text-white">
            <User className="h-3 w-3" />
          </div>
          <span className="hidden text-xs font-medium sm:inline">Admin</span>
          <ChevronDown className="hidden h-3 w-3 text-muted-foreground sm:block" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-[min(16rem,calc(100vw-2rem))] p-0">
        <div className="border-b p-4" style={{ borderColor: 'hsl(var(--border))' }}>
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-brand font-display text-xs font-bold text-white">
              MC
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">Mateus Correia</p>
              <p className="truncate text-[11px] text-muted-foreground">admin@presente.app</p>
            </div>
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--accent))]/30 bg-[hsl(var(--accent))]/10 px-2 py-0.5 text-[10px] font-medium text-[hsl(var(--accent))]">
            <Activity className="h-2.5 w-2.5" /> Coordenador geral
          </div>
        </div>

        <div className="p-1">
          <DropdownMenuItem className="cursor-pointer text-xs" onClick={() => navigate('/app/configuracoes')}>
            <SettingsIcon className="mr-2 h-3.5 w-3.5" /> Configurações
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer text-xs" onClick={() => navigate('/app/auditoria')}>
            <Database className="mr-2 h-3.5 w-3.5" /> Auditoria & logs
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer text-xs" onClick={() => navigate('/app/ajuda')}>
            <HelpCircle className="mr-2 h-3.5 w-3.5" /> Ajuda & docs
          </DropdownMenuItem>
        </div>

        <DropdownMenuSeparator className="my-0" />

        <div className="p-1">
          <DropdownMenuLabel className="px-2 py-1.5 text-[9px] font-semibold uppercase tracking-widest text-muted-foreground">
            Sessão
          </DropdownMenuLabel>
          <DropdownMenuItem asChild className="cursor-pointer text-xs">
            <Link to="/">
              <ArrowRight className="mr-2 h-3.5 w-3.5 rotate-180" /> Voltar para a Landing
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer text-xs text-[hsl(var(--risk-high))] focus:text-[hsl(var(--risk-high))]">
            <LogOut className="mr-2 h-3.5 w-3.5" /> Encerrar sessão
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

interface AppHeaderProps {
  isMobile?: boolean;
  onMenuClick?: () => void;
}

export const AppHeader = ({ isMobile = false, onMenuClick }: AppHeaderProps) => {
  const { selectedSchool, setSelectedSchool, selectedPeriod, setSelectedPeriod } = useDemo();
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className="sticky top-0 z-30 shrink-0 border-b bg-background/80 backdrop-blur-xl"
      style={{ borderColor: 'hsl(var(--border))' }}
    >
      <div className="flex flex-col gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            {isMobile && (
              <button
                type="button"
                onClick={onMenuClick}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border bg-card transition-colors hover:bg-[hsl(var(--secondary))] md:hidden"
                style={{ borderColor: 'hsl(var(--border))' }}
                aria-label="Abrir navegação"
              >
                <Menu className="h-4 w-4" />
              </button>
            )}

            <div className="min-w-0 md:hidden">
              <p className="truncate text-sm font-semibold text-foreground">{selectedSchool}</p>
              <p className="text-[11px] text-muted-foreground">{selectedPeriod}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border bg-card text-muted-foreground transition-colors hover:bg-[hsl(var(--secondary))] hover:text-foreground"
              style={{ borderColor: 'hsl(var(--border))' }}
              title={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <div className="hidden sm:block">
              <NotificationsPopover />
            </div>
            <div className="hidden sm:block">
              <UserMenu />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <Select value={selectedSchool} onValueChange={setSelectedSchool}>
              <SelectTrigger className="h-9 w-full border-[hsl(var(--border))] bg-card text-xs sm:w-60 md:w-72">
                <span className="flex items-center gap-2">
                  <GraduationCap className="h-3 w-3 text-[hsl(var(--accent))]" />
                  <SelectValue />
                </span>
              </SelectTrigger>
              <SelectContent>
                {schools.map(school => (
                  <SelectItem key={school} value={school}>{school}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="h-9 w-full border-[hsl(var(--border))] bg-card text-xs sm:w-36">
                <span className="flex items-center gap-2">
                  <Calendar className="h-3 w-3 text-[hsl(var(--accent))]" />
                  <SelectValue />
                </span>
              </SelectTrigger>
              <SelectContent>
                {periods.map(period => (
                  <SelectItem key={period} value={period}>{period}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="hidden md:block">
              <ModelStatusPopover />
            </div>
          </div>

          <div className="w-full xl:w-auto">
            <SearchPopover />
          </div>
        </div>
      </div>
    </header>
  );
};
