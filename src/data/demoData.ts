import { mockStudents, mockAlerts, mockClasses, Student, Alert, ClassGroup, RiskLevel } from './mockData';

/* ------------------------------------------------------------------ */
/* PERIOD                                                               */
/* ------------------------------------------------------------------ */
export const PERIODS = ['Nov/2025', 'Out/2025', 'Set/2025', 'Ago/2025'] as const;

const PERIOD_INDEX: Record<string, number> = {
  'Nov/2025': 3,
  'Out/2025': 2,
  'Set/2025': 1,
  'Ago/2025': 0,
  'Jul/2025': 0,
};

const PERIOD_CUTOFF_DATE: Record<string, string> = {
  'Nov/2025': '2025-11-30',
  'Out/2025': '2025-10-31',
  'Set/2025': '2025-09-30',
  'Ago/2025': '2025-08-31',
  'Jul/2025': '2025-07-31',
};

const TIMELINE_MONTHS = ['Ago', 'Set', 'Out', 'Nov'];

/* ------------------------------------------------------------------ */
/* SCHOOL PROFILES                                                      */
/* ------------------------------------------------------------------ */
type SchoolProfile = {
  multiplier: number;
  prefix: string;
  classes: string[];
  /** ajuste no índice de risco (positivo = mais risco) */
  riskBias: number;
};

const DEFAULT_SCHOOL = 'Escola Técnica Municipal';

export const SCHOOL_PROFILES: Record<string, SchoolProfile> = {
  'Escola Técnica Municipal': {
    multiplier: 1,
    prefix: 'ETM',
    classes: ['3A-INFO', '2B-ADM', '1A-ENF'],
    riskBias: 0,
  },
  'ETEC Centro': {
    multiplier: 1.6,
    prefix: 'ETEC',
    classes: ['3A-MEC', '2A-INFO', '1B-ELE', '2C-QUI'],
    riskBias: 4,
  },
  'Instituto Federal — IFSP': {
    multiplier: 2.5,
    prefix: 'IFSP',
    classes: ['3C-CT', '2D-CT', '1A-LOG', '4A-EDIF', '2B-INFO'],
    riskBias: -3,
  },
  'Colégio Nossa Senhora': {
    multiplier: 1.2,
    prefix: 'CNS',
    classes: ['3A-EM', '2A-EM', '1A-EM'],
    riskBias: -8,
  },
};

const ADDITIONAL_NAMES = [
  'Felipe O.', 'Gabriela P.', 'Hugo Q.', 'Isadora R.', 'Júlia S.',
  'Kaique T.', 'Lara U.', 'Marcos V.', 'Natália W.', 'Otávio X.',
  'Paula Y.', 'Rafael Z.', 'Sofia A.', 'Thiago B.', 'Vitória C.',
  'William D.', 'Yasmin E.', 'Henrique F.', 'Larissa G.', 'Pedro H.',
];

const ADDITIONAL_OBSERVATIONS = [
  '',
  'Bom desempenho em projetos interdisciplinares.',
  'Apresentou queda recente — investigar.',
  'Mãe contatou a escola sobre dificuldades em casa.',
  '',
  'Engajamento alto em aulas práticas.',
  '',
];

const clampRisk = (n: number): RiskLevel => (n < 30 ? 'baixo' : n < 70 ? 'medio' : 'alto');

/* ------------------------------------------------------------------ */
/* ROSTERS POR ESCOLA                                                   */
/* ------------------------------------------------------------------ */
const rosterCache: Record<string, Student[]> = {};

export function getStudentsForSchool(school: string): Student[] {
  if (rosterCache[school]) return rosterCache[school];

  const profile = SCHOOL_PROFILES[school] ?? SCHOOL_PROFILES[DEFAULT_SCHOOL];
  const baseCount = mockStudents.length;
  const targetCount = Math.max(3, Math.round(baseCount * profile.multiplier));

  const list: Student[] = [];
  for (let i = 0; i < targetCount; i++) {
    const base = mockStudents[i % baseCount];
    const isOriginal = i < baseCount && profile.prefix === 'ETM';
    const seed = (i + 1) * 13 + profile.prefix.charCodeAt(0);

    // Variação determinística para clones
    const freqDelta = isOriginal ? 0 : ((seed * 7) % 25) - 12;
    const notaDelta = isOriginal ? 0 : (((seed * 3) % 30) - 15) / 10;
    const partDelta = isOriginal ? 0 : ((seed * 11) % 30) - 15;

    const nome = isOriginal
      ? base.nome
      : i < baseCount
      ? base.nome // mantém o mesmo nome se for o primeiro ciclo da escola
      : ADDITIONAL_NAMES[(i - baseCount) % ADDITIONAL_NAMES.length];

    // Snapshot atual com bias da escola
    const adjFreq = Math.max(20, Math.min(99, base.frequencia + freqDelta - profile.riskBias));
    const adjNota = Math.max(1, Math.min(10, base.notaMedia + notaDelta - profile.riskBias / 30));
    const adjPart = Math.max(10, Math.min(99, base.participacao + partDelta - profile.riskBias));

    // Recompute risk based on adjusted metrics
    const riskScore =
      (60 - adjFreq * 0.4) +
      (10 - adjNota) * 4 +
      (60 - adjPart * 0.3);
    const newRisk = clampRisk(riskScore);

    // Adjust timeline values too (consistent across all months)
    const adjustedTimeline = base.timeline.map(t => {
      const tFreq = Math.max(20, Math.min(99, t.frequencia + freqDelta - profile.riskBias));
      const tNota = Math.max(1, Math.min(10, t.nota + notaDelta - profile.riskBias / 30));
      const tPart = Math.max(10, Math.min(99, t.participacao + partDelta - profile.riskBias));
      const tRiskScore =
        (60 - tFreq * 0.4) + (10 - tNota) * 4 + (60 - tPart * 0.3);
      return {
        ...t,
        frequencia: Math.round(tFreq),
        nota: Math.round(tNota * 10) / 10,
        participacao: Math.round(tPart),
        risco: clampRisk(tRiskScore),
      };
    });

    list.push({
      ...base,
      id: `${profile.prefix}${(i + 1).toString().padStart(3, '0')}`,
      nome,
      turma: profile.classes[i % profile.classes.length],
      frequencia: Math.round(adjFreq),
      notaMedia: Math.round(adjNota * 10) / 10,
      participacao: Math.round(adjPart),
      risco: newRisk,
      observacoes: isOriginal
        ? base.observacoes
        : ADDITIONAL_OBSERVATIONS[seed % ADDITIONAL_OBSERVATIONS.length],
      timeline: adjustedTimeline,
    });
  }

  rosterCache[school] = list;
  return list;
}

/* ------------------------------------------------------------------ */
/* SNAPSHOT POR PERÍODO                                                 */
/* ------------------------------------------------------------------ */
export function applyPeriodToStudents(students: Student[], period: string): Student[] {
  const idx = PERIOD_INDEX[period] ?? 3;
  if (idx === 3) return students; // período corrente, snapshot já é o atual

  return students.map(s => {
    if (idx < 0 || idx >= s.timeline.length) return s;
    const t = s.timeline[idx];
    return {
      ...s,
      frequencia: t.frequencia,
      notaMedia: t.nota,
      participacao: t.participacao,
      risco: t.risco,
    };
  });
}

/* ------------------------------------------------------------------ */
/* GRÁFICO DE EVOLUÇÃO MENSAL (Dashboard)                               */
/* ------------------------------------------------------------------ */
export function getMonthlyEvolution(students: Student[], period: string) {
  const cutoffIdx = PERIOD_INDEX[period] ?? 3;
  const series: { mes: string; alto: number; medio: number; baixo: number }[] = [];

  for (let i = 0; i <= cutoffIdx; i++) {
    let alto = 0, medio = 0, baixo = 0;
    students.forEach(s => {
      const t = s.timeline[i];
      if (!t) return;
      if (t.risco === 'alto') alto++;
      else if (t.risco === 'medio') medio++;
      else baixo++;
    });
    const total = alto + medio + baixo || 1;
    series.push({
      mes: TIMELINE_MONTHS[i],
      alto: Math.round((alto / total) * 100),
      medio: Math.round((medio / total) * 100),
      baixo: Math.round((baixo / total) * 100),
    });
  }
  return series;
}

/* ------------------------------------------------------------------ */
/* ALERTAS FILTRADOS POR PERÍODO                                        */
/* ------------------------------------------------------------------ */
export function getAlertsForPeriod(period: string, students: Student[]): Alert[] {
  const cutoff = PERIOD_CUTOFF_DATE[period] ?? '2025-11-30';
  const studentMap = new Map(students.map(s => [s.id, s]));
  const altoStudents = students.filter(s => s.risco === 'alto');

  // Mantém os alertas originais que se encaixam no período
  const baseFiltered = mockAlerts.filter(a => a.data <= cutoff);

  // Se a escola não tem ALU001..., gera alertas equivalentes a partir dos alunos de risco
  const hasOriginalIds = baseFiltered.some(a => studentMap.has(a.alunoId));
  if (hasOriginalIds && students[0]?.id?.startsWith('ETM')) {
    return baseFiltered;
  }

  // Sintetiza alertas baseados no roster atual
  const synthesized: Alert[] = [];
  altoStudents.slice(0, 6).forEach((s, i) => {
    const types = [
      { tipo: 'Queda de frequência', desc: `Frequência caiu para ${s.frequencia}%.` },
      { tipo: 'Nota despencou', desc: `Nota média atual: ${s.notaMedia}.` },
      { tipo: 'Frequência crítica', desc: `Frequência abaixo do limiar.` },
      { tipo: 'Inadimplência', desc: '2+ meses de inadimplência.' },
    ];
    const t = types[i % types.length];
    synthesized.push({
      id: `ALT-${s.id}-${i}`,
      tipo: t.tipo,
      gravidade: 'alto',
      aluno: s.nome,
      alunoId: s.id,
      data: cutoff,
      status: i % 4 === 3 ? 'fechado' : 'aberto',
      descricao: t.desc,
    });
  });

  // Adiciona alertas médios para alunos em risco médio
  students
    .filter(s => s.risco === 'medio')
    .slice(0, 3)
    .forEach((s, i) => {
      synthesized.push({
        id: `ALT-${s.id}-M${i}`,
        tipo: 'Queda de participação',
        gravidade: 'medio',
        aluno: s.nome,
        alunoId: s.id,
        data: cutoff,
        status: 'aberto',
        descricao: `Participação caiu para ${s.participacao}%.`,
      });
    });

  return synthesized;
}

/* ------------------------------------------------------------------ */
/* TURMAS POR ESCOLA                                                    */
/* ------------------------------------------------------------------ */
export function getClassesForSchool(school: string, students: Student[]): ClassGroup[] {
  const profile = SCHOOL_PROFILES[school] ?? SCHOOL_PROFILES[DEFAULT_SCHOOL];
  const baseTeachers = ['Prof. Ricardo L.', 'Prof. Marta C.', 'Prof. Juliana S.', 'Prof. Bruno P.', 'Prof. Carla M.'];
  const baseCourses: Record<string, string> = {
    'INFO': 'Informática', 'ADM': 'Administração', 'ENF': 'Enfermagem',
    'MEC': 'Mecânica', 'ELE': 'Eletrônica', 'QUI': 'Química',
    'CT': 'Ciência e Tecnologia', 'LOG': 'Logística', 'EDIF': 'Edificações',
    'EM': 'Ensino Médio',
  };
  const baseSubjects = mockClasses[0].materias;

  return profile.classes.map((nome, i) => {
    const courseKey = nome.split('-')[1] ?? 'EM';
    const curso = baseCourses[courseKey] ?? 'Geral';
    const inClass = students.filter(s => s.turma === nome);
    const alto = inClass.filter(s => s.risco === 'alto').length;
    const medio = inClass.filter(s => s.risco === 'medio').length;
    const baixo = inClass.filter(s => s.risco === 'baixo').length;

    return {
      id: `${profile.prefix}-T${i + 1}`,
      nome,
      curso,
      totalAlunos: Math.max(inClass.length, 24 + (i * 3) % 12),
      professor: baseTeachers[i % baseTeachers.length],
      riskDistribution: { alto, medio, baixo },
      materias: baseSubjects.map(m => ({
        ...m,
        riscoMedio: Math.max(8, Math.min(80, m.riscoMedio + profile.riskBias)),
      })),
    };
  });
}

/* ------------------------------------------------------------------ */
/* KPIs DERIVADOS                                                       */
/* ------------------------------------------------------------------ */
export function computeKPIs(students: Student[]) {
  const total = students.length;
  const alto = students.filter(s => s.risco === 'alto').length;
  const medio = students.filter(s => s.risco === 'medio').length;
  const baixo = students.filter(s => s.risco === 'baixo').length;
  const inadimplentes = students.filter(s => s.statusFinanceiro === '2_mais').length;
  const freqCritica = students.filter(s => s.frequencia < 65).length;
  return {
    total,
    alto,
    medio,
    baixo,
    inadimplentes,
    freqCritica,
    altoPct: Math.round((alto / total) * 100),
    medioPct: Math.round((medio / total) * 100),
    baixoPct: Math.round((baixo / total) * 100),
  };
}
