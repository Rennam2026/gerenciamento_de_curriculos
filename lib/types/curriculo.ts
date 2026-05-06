export interface Experiencia {
  id: string;
  empresa: string;
  cargo: string;
  dataInicio: string;
  dataFim?: string;
  descricao: string;
  ativo?: boolean;
}

export interface Formacao {
  id: string;
  instituicao: string;
  curso: string;
  nivel: string;
  dataInicio: string;
  dataFim?: string;
  descricao?: string;
}

export interface Curriculo {
  id: string;
  nome: string;
  cargoDesejado: string;
  email: string;
  telefone: string;
  cpf: string;
  resumoProfissional: string;
  foto?: string;
  experiencias: Experiencia[];
  formacoes: Formacao[];
  habilidades: string[];
  dataCriacao: string;
  dataAtualizacao: string;
}

export interface FormCurriculoData {
  nome: string;
  cargoDesejado: string;
  email: string;
  telefone: string;
  cpf: string;
  resumoProfissional: string;
  foto?: string;
  experiencias: Experiencia[];
  formacoes: Formacao[];
  habilidades: string[];
}
