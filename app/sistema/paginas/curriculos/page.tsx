'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Curriculo } from '@/lib/types/curriculo';
import {
  getMergedCurriculos,
  getStoredCurriculos,
  saveStoredCurriculos,
  addDeletedCurriculoId,
} from '@/lib/utils';
import { FiArrowRight, FiEdit, FiTrash2, FiEye } from 'react-icons/fi';
import { toast } from 'sonner';
import { useEffect, useState } from 'react';

export default function ListaCurriculos() {
  const [curriculos, setCurriculos] = useState<Curriculo[]>([]);

  useEffect(() => {
    setCurriculos(getMergedCurriculos())
  }, [])

  const handleDelete = (id: string) => {
    setCurriculos(curriculos.filter((cv) => cv.id !== id));

    const stored = getStoredCurriculos()
    const isStored = stored.some((cv) => cv.id === id)

    if (isStored) {
      saveStoredCurriculos(stored.filter((cv) => cv.id !== id))
    } else {
      addDeletedCurriculoId(id)
    }

    toast.success('Currículo excluído com sucesso!', {
      description: 'O currículo foi removido da lista.',
    });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-900 px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4">
            <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-200">
              Gerenciador de Currículos
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-3">
            Meus Currículos
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300 mb-6">
            Visualize, edite ou crie novos currículos
          </p>
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/sistema/paginas/curriculos/novo">
              + Novo Currículo
            </Link>
          </Button>
        </div>
      </section>

      {/* Lista de Currículos */}
      <section className="px-4 py-12 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto">
          {curriculos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-4">
                Nenhum currículo cadastrado ainda.
              </p>
              <Button asChild>
                <Link href="/sistema/paginas/curriculos/novo">
                  Criar Seu Primeiro Currículo
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {curriculos.map((curriculo) => (
                <div
                  key={curriculo.id}
                  className="group rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 hover:shadow-lg dark:hover:shadow-blue-900/20 transition-all hover:border-blue-500"
                >
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">
                      {curriculo.nome}
                    </h3>
                    <p className="text-sm text-blue-600 font-medium">
                      {curriculo.cargoDesejado}
                    </p>
                  </div>

                  {/* Resumo Profissional */}
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">
                    {curriculo.resumoProfissional}
                  </p>

                  {/* Informações */}
                  <div className="space-y-2 mb-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
                    <p className="text-xs text-zinc-500 dark:text-zinc-500">
                      📧 {curriculo.email}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-500">
                      📱 {curriculo.telefone}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {curriculo.habilidades.slice(0, 3).map((skill, idx) => (
                        <span
                          key={idx}
                          className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full dark:bg-blue-900/30 dark:text-blue-300"
                        >
                          {skill}
                        </span>
                      ))}
                      {curriculo.habilidades.length > 3 && (
                        <span className="inline-block bg-zinc-100 text-zinc-600 text-xs px-2 py-1 rounded-full dark:bg-zinc-800 dark:text-zinc-300">
                          +{curriculo.habilidades.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Ações */}
                  <div className="flex gap-3">
                    <Button asChild size="sm" variant="outline" className="flex-1">
                      <Link href={`/sistema/paginas/curriculos/${curriculo.id}`}>
                        <FiEye className="w-4 h-4 mr-2" />
                        Ver
                      </Link>
                    </Button>
                    <Button asChild size="sm" variant="outline" className="flex-1">
                      <Link href={`/sistema/paginas/curriculos/${curriculo.id}/editar`}>
                        <FiEdit className="w-4 h-4 mr-2" />
                        Editar
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 text-red-600 hover:text-red-700 hover:border-red-200"
                      onClick={() => handleDelete(curriculo.id)}
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
