'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  FiTarget,
  FiCheck,
  FiUsers,
  FiZap,
  FiShield,
  FiSmile,
  FiArrowRight,
} from 'react-icons/fi';

export default function Home() {
  const benefits = [
    {
      icon: FiTarget,
      title: 'Fácil de Usar',
      description: 'Interface intuitiva que qualquer pessoa pode utilizar sem dificuldades',
    },
    {
      icon: FiCheck,
      title: 'Validações Rigorosas',
      description: 'Garantia de dados corretos com validações em tempo real',
    },
    {
      icon: FiZap,
      title: 'Rápido e Responsivo',
      description: 'Performance otimizada para uma experiência fluida e rápida',
    },
    {
      icon: FiShield,
      title: 'Seguro',
      description: 'Seus dados são tratados com máxima segurança e privacidade',
    },
    {
      icon: FiUsers,
      title: 'Colaborativo',
      description: 'Compartilhe e gerencie currículos de múltiplos candidatos',
    },
    {
      icon: FiSmile,
      title: 'Feedback Instantâneo',
      description: 'Notificações em tempo real sobre suas ações e alterações',
    },
  ];

  const stats = [
    { number: '3+', label: 'Currículos Cadastrados' },
    { number: '100%', label: 'Disponibilidade' },
    { number: '50ms', label: 'Tempo de Resposta' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-900 px-4">
        <div className="max-w-7xl mx-auto w-full text-center">
          <div className="mb-8 inline-block">
            <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-200">
              ✨ Bem-vindo ao CurrículoHub
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 dark:text-white mb-6 leading-tight">
            Gerenciar Currículos Nunca Foi Tão <span className="text-blue-600">Simples</span>
          </h1>

          <p className="text-xl text-zinc-600 dark:text-zinc-300 mb-10 max-w-2xl mx-auto">
            Plataforma moderna e intuitiva para criar, editar e gerenciar currículos com validações rigorosas e feedback instantâneo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/sistema/paginas/curriculos/novo">
                Criar Novo Currículo <FiArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/sistema/paginas/curriculos">
                Ver Currículos
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow-sm">
                <p className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              Por Que Escolher CurrículoHub?
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">
              Recursos poderosos para simplificar o gerenciamento de currículos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="group p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 transition-all hover:shadow-lg dark:hover:shadow-blue-900/20 hover:bg-blue-50 dark:hover:bg-blue-950/10"
                >
                  <Icon className="w-10 h-10 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-600 dark:bg-blue-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto para Começar?
          </h2>
          <p className="text-lg text-blue-100 mb-10">
            Crie seu primeiro currículo agora e aproveite todos os recursos da plataforma.
          </p>
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
            <Link href="/sistema/paginas/curriculos/novo">
              Comece Agora
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
