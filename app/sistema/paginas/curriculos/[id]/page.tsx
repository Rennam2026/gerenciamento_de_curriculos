'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Curriculo } from '@/lib/types/curriculo';
import { getCurriculoById } from '@/lib/utils';
import {
  FiArrowLeft,
  FiEdit,
  FiDownload,
  FiMail,
  FiPhone,
  FiMapPin,
  FiBriefcase,
  FiBook,
  FiStar,
} from 'react-icons/fi';
import { notFound } from 'next/navigation';
import { toast } from 'sonner';

export default function DetalheCurriculo({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const [curriculo, setCurriculo] = React.useState<Curriculo | null>(null);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    const saved = getCurriculoById(id)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurriculo(saved ?? null)
    setLoaded(true)
  }, [id])

  if (!loaded) {
    return null
  }

  if (!curriculo) {
    notFound();
  }

  const handleDownload = () => {
    toast.success('Download iniciado!', {
      description: 'Seu currículo será baixado em poucos segundos.',
    });
  };

  return (
    <>
      {/* Breadcrumb e Ações */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-900 px-4 py-6 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/sistema/paginas/curriculos"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
          >
            <FiArrowLeft className="w-5 h-5" />
            Voltar
          </Link>
          <div className="flex gap-3">
            <Button asChild variant="outline" size="sm">
              <Link href={`/sistema/paginas/curriculos/${curriculo.id}/editar`}>
                <FiEdit className="w-4 h-4 mr-2" />
                Editar
              </Link>
            </Button>
            <Button onClick={handleDownload} size="sm" className="bg-blue-600 hover:bg-blue-700">
              <FiDownload className="w-4 h-4 mr-2" />
              Baixar PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <section className="bg-white dark:bg-black px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">
              {curriculo.nome}
            </h1>
            <p className="text-xl text-blue-600 font-semibold mb-4">
              {curriculo.cargoDesejado}
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {curriculo.resumoProfissional}
            </p>
          </div>

          {/* Informações de Contato */}
          <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-6 mb-12 border border-blue-200 dark:border-blue-800">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
              Informações de Contato
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <FiMail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Email</p>
                  <a
                    href={`mailto:${curriculo.email}`}
                    className="text-blue-600 hover:underline"
                  >
                    {curriculo.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Telefone</p>
                  <p className="font-medium text-zinc-900 dark:text-white">
                    {curriculo.telefone}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiMapPin className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">CPF</p>
                  <p className="font-medium text-zinc-900 dark:text-white">
                    {curriculo.cpf}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Experiências Profissionais */}
          {curriculo.experiencias.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <FiBriefcase className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  Experiências Profissionais
                </h2>
              </div>

              <div className="space-y-6">
                {curriculo.experiencias.map((exp) => (
                  <div
                    key={`experiencia-${exp.id}`}
                    className="border-l-4 border-blue-600 pl-6 py-2"
                  >
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                      {exp.cargo}
                    </h3>
                    <p className="text-blue-600 font-semibold mb-1">{exp.empresa}</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                      {new Date(exp.dataInicio).toLocaleDateString('pt-BR', {
                        year: 'numeric',
                        month: 'long',
                      })}{' '}
                      -{' '}
                      {exp.dataFim
                        ? new Date(exp.dataFim).toLocaleDateString('pt-BR', {
                          year: 'numeric',
                          month: 'long',
                        })
                        : 'Presente'}
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-300">
                      {exp.descricao}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Formações Acadêmicas */}
          {curriculo.formacoes.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <FiBook className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  Formações Acadêmicas
                </h2>
              </div>

              <div className="space-y-6">
                {curriculo.formacoes.map((form) => (
                  <div
                    key={`formacao-${form.id}`}
                    className="border-l-4 border-indigo-600 pl-6 py-2"
                  >
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                      {form.curso}
                    </h3>
                    <p className="text-indigo-600 font-semibold mb-1">
                      {form.instituicao}
                    </p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
                      {form.nivel}
                    </p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
                      {new Date(form.dataInicio).toLocaleDateString('pt-BR', {
                        year: 'numeric',
                        month: 'long',
                      })}{' '}
                      -{' '}
                      {form.dataFim
                        ? new Date(form.dataFim).toLocaleDateString('pt-BR', {
                          year: 'numeric',
                          month: 'long',
                        })
                        : 'Em andamento'}
                    </p>
                    {form.descricao && (
                      <p className="text-zinc-600 dark:text-zinc-300">
                        {form.descricao}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Habilidades */}
          {curriculo.habilidades.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <FiStar className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  Habilidades
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                {curriculo.habilidades.map((skill, idx) => (
                  <span
                    key={`habilidade-${idx}`}
                    className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium dark:bg-blue-900/30 dark:text-blue-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Rodapé */}
          <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center text-sm text-zinc-500 dark:text-zinc-500">
            <p>
              Atualizado em{' '}
              {new Date(curriculo.dataAtualizacao).toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
