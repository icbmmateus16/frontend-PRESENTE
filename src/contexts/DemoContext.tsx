import { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import {
  getStudentsForSchool,
  applyPeriodToStudents,
  getMonthlyEvolution,
  getAlertsForPeriod,
  getClassesForSchool,
  computeKPIs,
} from '@/data/demoData';

interface DemoContextType {
  demoMode: boolean;
  toggleDemo: () => void;
  selectedSchool: string;
  setSelectedSchool: (s: string) => void;
  selectedPeriod: string;
  setSelectedPeriod: (p: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export const DemoProvider = ({ children }: { children: ReactNode }) => {
  const [demoMode, setDemoMode] = useState(true);
  const [selectedSchool, setSelectedSchool] = useState('Escola Técnica Municipal');
  const [selectedPeriod, setSelectedPeriod] = useState('Nov/2025');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <DemoContext.Provider value={{
      demoMode,
      toggleDemo: () => setDemoMode(p => !p),
      selectedSchool, setSelectedSchool,
      selectedPeriod, setSelectedPeriod,
      searchQuery, setSearchQuery,
    }}>
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
};

/**
 * Hook que retorna os dados derivados (alunos, alertas, KPIs, evolução, turmas)
 * já filtrados pela escola e período selecionados no header.
 *
 * Use isso em vez de importar `mockStudents` direto — assim os filtros do header
 * passam a impactar a tela.
 */
export const useDemoData = () => {
  const { selectedSchool, selectedPeriod } = useDemo();

  const baseStudents = useMemo(
    () => getStudentsForSchool(selectedSchool),
    [selectedSchool],
  );

  const students = useMemo(
    () => applyPeriodToStudents(baseStudents, selectedPeriod),
    [baseStudents, selectedPeriod],
  );

  const monthlyEvolution = useMemo(
    () => getMonthlyEvolution(baseStudents, selectedPeriod),
    [baseStudents, selectedPeriod],
  );

  const alerts = useMemo(
    () => getAlertsForPeriod(selectedPeriod, students),
    [selectedPeriod, students],
  );

  const classes = useMemo(
    () => getClassesForSchool(selectedSchool, students),
    [selectedSchool, students],
  );

  const kpis = useMemo(() => computeKPIs(students), [students]);

  return {
    school: selectedSchool,
    period: selectedPeriod,
    students,
    baseStudents,
    monthlyEvolution,
    alerts,
    classes,
    kpis,
  };
};
