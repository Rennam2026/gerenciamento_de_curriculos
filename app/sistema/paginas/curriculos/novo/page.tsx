'use client';

import { useState } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { FiPlus, FiTrash2, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';

interface CurriculoFormData {
  nome: string;
  cargoDesejado: string;
  email: string;
  telefone: string;
  cpf: string;
  resumoProfissional: string;
  habilidades: string[];
  experiencias?: Array<{
    empresa: string;
    cargo: string;
    dataInicio: string;
    dataFim?: string;
    descricao: string;
  }>;
  formacoes?: Array<{
    instituicao: string;
    curso: string;
    nivel: string;
    dataInicio: string;
    dataFim?: string;
    descricao?: string;
  }>;
}

export default function NovoCurriculo() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentHabilidade, setCurrentHabilidade] = useState('');

  const formatTelefone = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const formatCPF = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
  };

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<CurriculoFormData>({
    defaultValues: {
      habilidades: [],
      experiencias: [],
      formacoes: [],
    },
  });

  const habilidades = watch('habilidades');
  const experiencias = useFieldArray({ control, name: 'experiencias' });
  const formacoes = useFieldArray({ control, name: 'formacoes' });

  const handleAddHabilidade = () => {
    if (currentHabilidade.trim()) {
      setValue('habilidades', [...habilidades, currentHabilidade]);
      setCurrentHabilidade('');
    }
  };

  const handleRemoveHabilidade = (index: number) => {
    setValue(
      'habilidades',
      habilidades.filter((_, i) => i !== index)
    );
  };

  const onSubmit = async (data: CurriculoFormData) => {
    setIsSubmitting(true);
    try {
      // Simular delay de requisição
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Salvar dados (mockado no localStorage)
      const novoCV = {
        id: Date.now().toString(),
        ...data,
        foto: '/avatars/avatar-default.jpg',
        dataCriacao: new Date().toISOString().split('T')[0],
        dataAtualizacao: new Date().toISOString().split('T')[0],
      };

      const curriculosSalvos = JSON.parse(
        localStorage.getItem('curriculos') || '[]'
      );
      curriculosSalvos.push(novoCV);
      localStorage.setItem('curriculos', JSON.stringify(curriculosSalvos));

      toast.success('Currículo criado com sucesso!', {
        description: `Currículo de ${data.nome} foi salvo na plataforma.`,
      });

      // Redirecionar após 1.5 segundos
      setTimeout(() => {
        router.push(`/sistema/paginas/curriculos/${novoCV.id}`);
      }, 1500);
    } catch (error) {
      toast.error('Erro ao salvar currículo', {
        description: 'Tente novamente mais tarde.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-900 px-4 py-6 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/sistema/paginas/curriculos"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:hover:text-blue-400 transition-colors mb-4"
          >
            <FiArrowLeft className="w-5 h-5" />
            Voltar
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">
            Criar Novo Currículo
          </h1>
          <p className="text-zinc-600 dark:text-zinc-300 mt-2">
            Preencha os dados para criar seu currículo
          </p>
        </div>
      </div>

      {/* Formulário */}
      <section className="bg-white dark:bg-black px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Seção Pessoal */}
            <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">
                Informações Pessoais
              </h2>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="nome">Nome Completo *</Label>
                  <Input
                    id="nome"
                    {...register('nome')}
                    placeholder="João Silva"
                    className={errors.nome ? 'border-red-500' : ''}
                  />
                  {errors.nome && (
                    <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cargoDesejado">Cargo Desejado *</Label>
                  <Input
                    id="cargoDesejado"
                    {...register('cargoDesejado')}
                    placeholder="Desenvolvedor Full Stack"
                    className={errors.cargoDesejado ? 'border-red-500' : ''}
                  />
                  {errors.cargoDesejado && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.cargoDesejado.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register('email')}
                    placeholder="seu.email@example.com"
                    className={errors.email ? 'border-red-500' : ''}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="telefone">Telefone *</Label>
                  <Controller
                    name="telefone"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="telefone"
                        inputMode="tel"
                        placeholder="(11) 98765-4321"
                        value={field.value || ''}
                        onChange={(event) => field.onChange(formatTelefone(event.target.value))}
                        className={errors.telefone ? 'border-red-500' : ''}
                      />
                    )}
                  />
                  {errors.telefone && (
                    <p className="text-red-500 text-sm mt-1">{errors.telefone.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="cpf">CPF *</Label>
                  <Controller
                    name="cpf"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="cpf"
                        inputMode="numeric"
                        placeholder="123.456.789-10"
                        value={field.value || ''}
                        onChange={(event) => field.onChange(formatCPF(event.target.value))}
                        className={errors.cpf ? 'border-red-500' : ''}
                      />
                    )}
                  />
                  {errors.cpf && (
                    <p className="text-red-500 text-sm mt-1">{errors.cpf.message}</p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="resumoProfissional">Resumo Profissional *</Label>
                <Textarea
                  id="resumoProfissional"
                  {...register('resumoProfissional')}
                  placeholder="Fale sobre sua experiência e objetivos profissionais..."
                  rows={4}
                  className={errors.resumoProfissional ? 'border-red-500' : ''}
                />
                {errors.resumoProfissional && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.resumoProfissional.message}
                  </p>
                )}
              </div>
            </div>

            {/* Habilidades */}
            <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">
                Habilidades *
              </h2>

              <div className="flex gap-2 mb-4">
                <Input
                  value={currentHabilidade}
                  onChange={(e) => setCurrentHabilidade(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddHabilidade();
                    }
                  }}
                  placeholder="Ex: React, Node.js, TypeScript..."
                />
                <Button type="button" onClick={handleAddHabilidade} size="sm">
                  <FiPlus className="w-4 h-4 mr-2" />
                  Adicionar
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {habilidades.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm dark:bg-blue-900/30 dark:text-blue-300"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveHabilidade(index)}
                      className="hover:text-blue-900 dark:hover:text-blue-100"
                    >
                      <FiTrash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>

              {errors.habilidades && (
                <p className="text-red-500 text-sm mt-2">{errors.habilidades.message}</p>
              )}
            </div>

            {/* Experiências Profissionais */}
            <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Experiências Profissionais
                </h2>
                <Button
                  type="button"
                  onClick={() =>
                    experiencias.append({
                      empresa: '',
                      cargo: '',
                      dataInicio: '',
                      descricao: '',
                    })
                  }
                  size="sm"
                  variant="outline"
                >
                  <FiPlus className="w-4 h-4 mr-2" />
                  Adicionar
                </Button>
              </div>

              <div className="space-y-6">
                {experiencias.fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900/50"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold">Experiência {index + 1}</h3>
                      <button
                        type="button"
                        onClick={() => experiencias.remove(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Empresa</Label>
                        <Input {...register(`experiencias.${index}.empresa`)} />
                      </div>
                      <div>
                        <Label>Cargo</Label>
                        <Input {...register(`experiencias.${index}.cargo`)} />
                      </div>
                      <div>
                        <Label>Data de Início</Label>
                        <Input
                          type="date"
                          {...register(`experiencias.${index}.dataInicio`)}
                        />
                      </div>
                      <div>
                        <Label>Data de Fim (opcional)</Label>
                        <Input
                          type="date"
                          {...register(`experiencias.${index}.dataFim`)}
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <Label>Descrição</Label>
                      <Textarea
                        {...register(`experiencias.${index}.descricao`)}
                        rows={3}
                        placeholder="Descreva suas responsabilidades e realizações..."
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Formações Acadêmicas */}
            <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Formações Acadêmicas
                </h2>
                <Button
                  type="button"
                  onClick={() =>
                    formacoes.append({
                      instituicao: '',
                      curso: '',
                      nivel: '',
                      dataInicio: '',
                    })
                  }
                  size="sm"
                  variant="outline"
                >
                  <FiPlus className="w-4 h-4 mr-2" />
                  Adicionar
                </Button>
              </div>

              <div className="space-y-6">
                {formacoes.fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900/50"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-semibold">Formação {index + 1}</h3>
                      <button
                        type="button"
                        onClick={() => formacoes.remove(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <Label>Instituição</Label>
                        <Input
                          {...register(`formacoes.${index}.instituicao`)}
                          placeholder="USP, UFRJ, etc..."
                        />
                      </div>
                      <div>
                        <Label>Curso</Label>
                        <Input
                          {...register(`formacoes.${index}.curso`)}
                          placeholder="Ciência da Computação"
                        />
                      </div>
                      <div>
                        <Label>Nível</Label>
                        <select
                          {...register(`formacoes.${index}.nivel`)}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="">Selecione o nível</option>
                          <option value="Graduação">Graduação</option>
                          <option value="Pós-graduação">Pós-graduação</option>
                          <option value="Mestrado">Mestrado</option>
                          <option value="Doutorado">Doutorado</option>
                          <option value="Certificação">Certificação</option>
                        </select>
                      </div>
                      <div>
                        <Label>Data de Início</Label>
                        <Input
                          type="date"
                          {...register(`formacoes.${index}.dataInicio`)}
                        />
                      </div>
                    </div>

                    <div>
                      <Label>Data de Fim (opcional)</Label>
                      <Input
                        type="date"
                        {...register(`formacoes.${index}.dataFim`)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Botões de Ação */}
            <div className="flex gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <Button asChild variant="outline">
                <Link href="/sistema/paginas/curriculos">Cancelar</Link>
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-600 hover:bg-blue-700 flex-1"
              >
                {isSubmitting ? 'Salvando...' : 'Salvar Currículo'}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
