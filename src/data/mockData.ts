export type RiskLevel = 'alto' | 'medio' | 'baixo';

export interface Student {
  id: string;
  nome: string;
  turma: string;
  curso: string;
  risco: RiskLevel;
  frequencia: number;
  notaMedia: number;
  participacao: number;
  statusFinanceiro: 'em_dia' | '1_atraso' | '2_mais';
  motivos: string[];
  observacoes: string;
  timeline: MonthData[];
}

export interface MonthData {
  mes: string;
  frequencia: number;
  nota: number;
  participacao: number;
  risco: RiskLevel;
  mudanca: number;
}

export interface Alert {
  id: string;
  tipo: string;
  gravidade: RiskLevel;
  aluno: string;
  alunoId: string;
  data: string;
  status: 'aberto' | 'fechado';
  descricao: string;
}

export interface Intervention {
  id: string;
  categoria: 'academico' | 'frequencia' | 'socioemocional' | 'financeiro' | 'inclusao';
  titulo: string;
  descricao: string;
  quandoUsar: string;
  tempoEstimado: string;
  responsavel: string;
  checklist: string[];
}

export interface Communication {
  id: string;
  alunoId: string;
  data: string;
  canal: 'whatsapp' | 'email' | 'interno';
  mensagem: string;
  status: 'enviado' | 'pendente' | 'erro';
  template: string;
}

export interface AuditLog {
  id: string;
  usuario: string;
  acao: string;
  dataHora: string;
  objetoAfetado: string;
}

export interface ClassGroup {
  id: string;
  nome: string;
  curso: string;
  totalAlunos: number;
  professor: string;
  riskDistribution: { alto: number; medio: number; baixo: number };
  materias: { nome: string; riscoMedio: number }[];
}

export const mockStudents: Student[] = [
  {
    id: 'ALU001',
    nome: 'Ana S.',
    turma: '3A-INFO',
    curso: 'Informática',
    risco: 'alto',
    frequencia: 58,
    notaMedia: 4.2,
    participacao: 30,
    statusFinanceiro: '2_mais',
    motivos: ['baixa frequência', 'inadimplência', 'nota baixa'],
    observacoes: 'Aluna relatou dificuldades de transporte.',
    timeline: [
      { mes: 'Ago/25', frequencia: 85, nota: 6.5, participacao: 70, risco: 'baixo', mudanca: 0 },
      { mes: 'Set/25', frequencia: 72, nota: 5.8, participacao: 55, risco: 'medio', mudanca: -15 },
      { mes: 'Out/25', frequencia: 60, nota: 4.5, participacao: 35, risco: 'alto', mudanca: -22 },
      { mes: 'Nov/25', frequencia: 58, nota: 4.2, participacao: 30, risco: 'alto', mudanca: -5 },
    ],
  },
  {
    id: 'ALU002',
    nome: 'Bruno M.',
    turma: '2B-ADM',
    curso: 'Administração',
    risco: 'medio',
    frequencia: 74,
    notaMedia: 5.8,
    participacao: 55,
    statusFinanceiro: '1_atraso',
    motivos: ['participação baixa', 'nota baixa'],
    observacoes: '',
    timeline: [
      { mes: 'Ago/25', frequencia: 90, nota: 7.0, participacao: 80, risco: 'baixo', mudanca: 0 },
      { mes: 'Set/25', frequencia: 82, nota: 6.5, participacao: 65, risco: 'baixo', mudanca: -8 },
      { mes: 'Out/25', frequencia: 78, nota: 6.0, participacao: 58, risco: 'medio', mudanca: -10 },
      { mes: 'Nov/25', frequencia: 74, nota: 5.8, participacao: 55, risco: 'medio', mudanca: -5 },
    ],
  },
  {
    id: 'ALU003',
    nome: 'Carla T.',
    turma: '1A-ENF',
    curso: 'Enfermagem',
    risco: 'baixo',
    frequencia: 92,
    notaMedia: 8.1,
    participacao: 88,
    statusFinanceiro: 'em_dia',
    motivos: [],
    observacoes: 'Excelente desempenho.',
    timeline: [
      { mes: 'Ago/25', frequencia: 95, nota: 8.5, participacao: 90, risco: 'baixo', mudanca: 0 },
      { mes: 'Set/25', frequencia: 93, nota: 8.3, participacao: 89, risco: 'baixo', mudanca: -2 },
      { mes: 'Out/25', frequencia: 91, nota: 8.0, participacao: 87, risco: 'baixo', mudanca: -2 },
      { mes: 'Nov/25', frequencia: 92, nota: 8.1, participacao: 88, risco: 'baixo', mudanca: 1 },
    ],
  },
  {
    id: 'ALU004',
    nome: 'Diego F.',
    turma: '3A-INFO',
    curso: 'Informática',
    risco: 'alto',
    frequencia: 45,
    notaMedia: 3.5,
    participacao: 20,
    statusFinanceiro: '2_mais',
    motivos: ['baixa frequência', 'nota baixa', 'inadimplência', 'necessidade especial'],
    observacoes: 'Necessita acompanhamento de inclusão (TDAH).',
    timeline: [
      { mes: 'Ago/25', frequencia: 78, nota: 5.5, participacao: 60, risco: 'medio', mudanca: 0 },
      { mes: 'Set/25', frequencia: 62, nota: 4.8, participacao: 40, risco: 'alto', mudanca: -25 },
      { mes: 'Out/25', frequencia: 50, nota: 3.8, participacao: 25, risco: 'alto', mudanca: -18 },
      { mes: 'Nov/25', frequencia: 45, nota: 3.5, participacao: 20, risco: 'alto', mudanca: -10 },
    ],
  },
  {
    id: 'ALU005',
    nome: 'Elena R.',
    turma: '2B-ADM',
    curso: 'Administração',
    risco: 'medio',
    frequencia: 70,
    notaMedia: 6.0,
    participacao: 50,
    statusFinanceiro: 'em_dia',
    motivos: ['baixa frequência', 'participação baixa'],
    observacoes: 'Trabalha em turno noturno, chega atrasada com frequência.',
    timeline: [
      { mes: 'Ago/25', frequencia: 88, nota: 7.2, participacao: 75, risco: 'baixo', mudanca: 0 },
      { mes: 'Set/25', frequencia: 80, nota: 6.8, participacao: 65, risco: 'baixo', mudanca: -9 },
      { mes: 'Out/25', frequencia: 73, nota: 6.2, participacao: 55, risco: 'medio', mudanca: -12 },
      { mes: 'Nov/25', frequencia: 70, nota: 6.0, participacao: 50, risco: 'medio', mudanca: -5 },
    ],
  },
];

export const mockAlerts: Alert[] = [
  { id: 'ALT001', tipo: 'Queda de frequência', gravidade: 'alto', aluno: 'Ana S.', alunoId: 'ALU001', data: '2025-11-15', status: 'aberto', descricao: 'Frequência caiu 22% em outubro.' },
  { id: 'ALT002', tipo: 'Inadimplência', gravidade: 'alto', aluno: 'Ana S.', alunoId: 'ALU001', data: '2025-11-10', status: 'aberto', descricao: '2+ meses de inadimplência.' },
  { id: 'ALT003', tipo: 'Nota despencou', gravidade: 'medio', aluno: 'Bruno M.', alunoId: 'ALU002', data: '2025-11-12', status: 'aberto', descricao: 'Nota caiu de 7.0 para 5.8.' },
  { id: 'ALT004', tipo: 'Frequência crítica', gravidade: 'alto', aluno: 'Diego F.', alunoId: 'ALU004', data: '2025-11-14', status: 'aberto', descricao: 'Frequência abaixo de 50%.' },
  { id: 'ALT005', tipo: 'Queda de participação', gravidade: 'medio', aluno: 'Elena R.', alunoId: 'ALU005', data: '2025-11-13', status: 'fechado', descricao: 'Participação caiu para 50%.' },
];

export const mockClasses: ClassGroup[] = [
  {
    id: 'T001', nome: '3A-INFO', curso: 'Informática', totalAlunos: 32, professor: 'Prof. Ricardo L.',
    riskDistribution: { alto: 6, medio: 10, baixo: 16 },
    materias: [
      { nome: 'Programação', riscoMedio: 35 },
      { nome: 'Banco de Dados', riscoMedio: 28 },
      { nome: 'Redes', riscoMedio: 42 },
      { nome: 'Matemática', riscoMedio: 55 },
    ],
  },
  {
    id: 'T002', nome: '2B-ADM', curso: 'Administração', totalAlunos: 28, professor: 'Prof. Marta C.',
    riskDistribution: { alto: 3, medio: 8, baixo: 17 },
    materias: [
      { nome: 'Contabilidade', riscoMedio: 30 },
      { nome: 'Marketing', riscoMedio: 18 },
      { nome: 'Direito', riscoMedio: 25 },
      { nome: 'Estatística', riscoMedio: 45 },
    ],
  },
  {
    id: 'T003', nome: '1A-ENF', curso: 'Enfermagem', totalAlunos: 35, professor: 'Prof. Juliana S.',
    riskDistribution: { alto: 2, medio: 5, baixo: 28 },
    materias: [
      { nome: 'Anatomia', riscoMedio: 15 },
      { nome: 'Farmacologia', riscoMedio: 22 },
      { nome: 'Bioquímica', riscoMedio: 30 },
      { nome: 'Enfermagem Básica', riscoMedio: 10 },
    ],
  },
];

export const mockInterventions: Intervention[] = [
  { id: 'INT001', categoria: 'academico', titulo: 'Reforço escolar individualizado', descricao: 'Sessões de tutoria focadas nas matérias com maior dificuldade.', quandoUsar: 'Nota média abaixo de 5.0', tempoEstimado: '4 semanas', responsavel: 'Coordenação pedagógica', checklist: ['Identificar matérias críticas', 'Alocar tutor', 'Definir horários', 'Acompanhar progresso semanal'] },
  { id: 'INT002', categoria: 'academico', titulo: 'Grupo de estudo guiado', descricao: 'Formação de grupos de estudo com monitores.', quandoUsar: 'Participação abaixo de 50%', tempoEstimado: '2 semanas', responsavel: 'Professor da disciplina', checklist: ['Selecionar monitores', 'Formar grupos', 'Definir local e horário', 'Avaliar após 2 semanas'] },
  { id: 'INT003', categoria: 'frequencia', titulo: 'Contato com família', descricao: 'Ligação ou visita para entender motivos de ausência.', quandoUsar: 'Frequência abaixo de 70%', tempoEstimado: '1 semana', responsavel: 'Coordenação / Assistente social', checklist: ['Levantar contatos', 'Realizar contato', 'Registrar motivo', 'Propor solução'] },
  { id: 'INT004', categoria: 'frequencia', titulo: 'Apoio de transporte', descricao: 'Verificar elegibilidade para auxílio-transporte ou rota escolar.', quandoUsar: 'Dificuldade de deslocamento identificada', tempoEstimado: '2 semanas', responsavel: 'Assistente social', checklist: ['Verificar endereço', 'Consultar programas disponíveis', 'Encaminhar solicitação', 'Acompanhar resultado'] },
  { id: 'INT005', categoria: 'socioemocional', titulo: 'Escuta ativa e acolhimento', descricao: 'Sessão individual para compreender situação do aluno.', quandoUsar: 'Mudança brusca de comportamento', tempoEstimado: '1 sessão', responsavel: 'Orientador educacional', checklist: ['Agendar conversa', 'Criar ambiente seguro', 'Registrar pontos-chave', 'Definir encaminhamento'] },
  { id: 'INT006', categoria: 'financeiro', titulo: 'Negociação de débitos', descricao: 'Oferecer parcelamento ou desconto para regularização.', quandoUsar: 'Inadimplência de 2+ meses', tempoEstimado: '1 semana', responsavel: 'Secretaria financeira', checklist: ['Levantar débito total', 'Propor parcelamento', 'Formalizar acordo', 'Monitorar pagamentos'] },
  { id: 'INT007', categoria: 'inclusao', titulo: 'Adaptação curricular (NEE)', descricao: 'Ajustar avaliações e materiais para necessidades especiais.', quandoUsar: 'Laudo ou identificação de NEE', tempoEstimado: '3 semanas', responsavel: 'Coordenação de inclusão', checklist: ['Revisar laudo', 'Reunir com professores', 'Adaptar materiais', 'Avaliar progresso mensal'] },
];

export const mockCommunications: Communication[] = [
  { id: 'COM001', alunoId: 'ALU001', data: '2025-11-15', canal: 'whatsapp', mensagem: 'Olá, família de Ana S. Gostaríamos de conversar sobre a frequência escolar. Podemos agendar?', status: 'enviado', template: 'Frequência crítica' },
  { id: 'COM002', alunoId: 'ALU001', data: '2025-11-10', canal: 'email', mensagem: 'Prezados responsáveis, informamos que existem pendências financeiras. Entre em contato.', status: 'enviado', template: 'Negociação financeira' },
  { id: 'COM003', alunoId: 'ALU004', data: '2025-11-14', canal: 'interno', mensagem: 'Registrar necessidade de reunião com equipe de inclusão para Diego F.', status: 'pendente', template: 'Registro interno' },
];

export const mockAuditLogs: AuditLog[] = [
  { id: 'LOG001', usuario: 'admin@escola.edu', acao: 'Importou dados CSV', dataHora: '2025-11-01 08:30', objetoAfetado: 'Frequência - Nov/25' },
  { id: 'LOG002', usuario: 'coord@escola.edu', acao: 'Alterou threshold de frequência', dataHora: '2025-11-02 10:15', objetoAfetado: 'Config: freq_alto 65→60' },
  { id: 'LOG003', usuario: 'admin@escola.edu', acao: 'Gerou alertas do mês', dataHora: '2025-11-05 09:00', objetoAfetado: '5 alertas gerados' },
  { id: 'LOG004', usuario: 'prof.ricardo@escola.edu', acao: 'Fechou alerta', dataHora: '2025-11-06 14:20', objetoAfetado: 'ALT005 - Elena R.' },
  { id: 'LOG005', usuario: 'coord@escola.edu', acao: 'Registrou contato com família', dataHora: '2025-11-07 16:45', objetoAfetado: 'ALU001 - Ana S.' },
  { id: 'LOG006', usuario: 'admin@escola.edu', acao: 'Exportou relatório CSV', dataHora: '2025-11-10 11:00', objetoAfetado: 'Relatório Nov/25' },
];

export const messageTemplates = [
  {
    id: 'TPL001',
    nome: 'Contato com família – baixo rendimento',
    corpo: 'Olá, responsável por {NOME}. Gostaríamos de informar que o(a) aluno(a) da turma {TURMA} apresenta rendimento abaixo do esperado. Risco atual: {RISCO}. Motivos: {MOTIVOS}. Gostaríamos de agendar uma conversa.',
  },
  {
    id: 'TPL002',
    nome: 'Frequência crítica',
    corpo: 'Prezados responsáveis de {NOME} ({TURMA}), a frequência escolar está abaixo do mínimo. É fundamental que compareçam à escola para conversarmos sobre soluções.',
  },
  {
    id: 'TPL003',
    nome: 'Negociação financeira',
    corpo: 'Informamos que {NOME} ({TURMA}) possui pendências financeiras. Entre em contato com a secretaria para negociação. Risco de evasão: {RISCO}.',
  },
];

export const riskThresholds = {
  nota: { alto: 5.0, medio: 6.5 },
  frequencia: { alto: 65, medio: 75 },
  participacao: { alto: 40, medio: 60 },
  pagamento: { descricao: 'em dia / 1 atraso / 2+ atrasos' },
};
