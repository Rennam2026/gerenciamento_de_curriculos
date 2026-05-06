import * as yup from "yup";

export const curriculoValidationSchema = yup.object({
  nome: yup
    .string()
    .required("Nome é obrigatório")
    .min(3, "Nome deve ter pelo menos 3 caracteres"),
  cargoDesejado: yup
    .string()
    .required("Cargo desejado é obrigatório")
    .min(3, "Cargo deve ter pelo menos 3 caracteres"),
  email: yup
    .string()
    .email("Email inválido")
    .required("Email é obrigatório"),
  telefone: yup
    .string()
    .required("Telefone é obrigatório")
    .matches(
      /^\(\d{2}\)\s9?\d{4}-\d{4}$/,
      "Telefone deve estar no formato (11) 98765-4321"
    ),
  cpf: yup
    .string()
    .required("CPF é obrigatório")
    .matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, "CPF deve estar no formato XXX.XXX.XXX-XX"),
  resumoProfissional: yup
    .string()
    .required("Resumo profissional é obrigatório")
    .min(20, "Resumo deve ter pelo menos 20 caracteres")
    .max(500, "Resumo não pode exceder 500 caracteres"),
  habilidades: yup
    .array()
    .of(yup.string())
    .min(1, "Adicione pelo menos uma habilidade"),
  experiencias: yup.array().optional(),
  formacoes: yup.array().optional(),
});

export const experienciaValidationSchema = yup.object({
  empresa: yup
    .string()
    .required("Empresa é obrigatória")
    .min(2, "Nome da empresa deve ter pelo menos 2 caracteres"),
  cargo: yup
    .string()
    .required("Cargo é obrigatório")
    .min(2, "Cargo deve ter pelo menos 2 caracteres"),
  dataInicio: yup
    .string()
    .required("Data de início é obrigatória"),
  descricao: yup
    .string()
    .required("Descrição é obrigatória")
    .min(10, "Descrição deve ter pelo menos 10 caracteres")
    .max(300, "Descrição não pode exceder 300 caracteres"),
});

export const formacaoValidationSchema = yup.object({
  instituicao: yup
    .string()
    .required("Instituição é obrigatória")
    .min(3, "Instituição deve ter pelo menos 3 caracteres"),
  curso: yup
    .string()
    .required("Curso é obrigatório")
    .min(3, "Curso deve ter pelo menos 3 caracteres"),
  nivel: yup.string().required("Nível de formação é obrigatório"),
  dataInicio: yup
    .string()
    .required("Data de início é obrigatória"),
});

export type CurriculoFormData = yup.InferType<typeof curriculoValidationSchema>;
export type ExperienciaFormData = yup.InferType<
  typeof experienciaValidationSchema
>;
export type FormacaoFormData = yup.InferType<typeof formacaoValidationSchema>;
