'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Curriculo } from '@/lib/types/curriculo';
import { getCurriculoById, getStoredCurriculos } from '@/lib/utils';
import { FiArrowLeft, FiSave } from 'react-icons/fi';
import { notFound } from 'next/navigation';

interface EditCurriculoForm {
  nome: string;
  cargoDesejado: string;
  email: string;
  telefone: string;
  cpf: string;
  resumoProfissional: string;
}

export default function EditarCurriculo({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const router = useRouter();
  const [curriculo, setCurriculo] = React.useState<Curriculo | null>(null);
  const [loaded, setLoaded] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditCurriculoForm>({
    defaultValues: {
      nome: '',
      cargoDesejado: '',
      email: '',
      telefone: '',
      cpf: '',
      resumoProfissional: '',
    },
  });

  React.useEffect(() => {
    const saved = getCurriculoById(id)
    setCurriculo(saved ?? null)
    setLoaded(true)

    if (saved) {
      reset({
        nome: saved.nome,
        cargoDesejado: saved.cargoDesejado,
        email: saved.email,
        telefone: saved.telefone,
        cpf: saved.cpf,
        resumoProfissional: saved.resumoProfissional,
      })
    }
  }, [id, reset])

  if (!loaded) {
    return null
  }

  if (!curriculo) {
    notFound();
  }

  const onSubmit = (data: EditCurriculoForm) => {
    const stored = getStoredCurriculos()
    const updatedCurriculo: Curriculo = {
      ...curriculo!,
      ...data,
      dataAtualizacao: new Date().toISOString().split('T')[0],
    }

    const updatedStore = [
      ...stored.filter((item) => item.id !== id),
      updatedCurriculo,
    ]

    localStorage.setItem('curriculos', JSON.stringify(updatedStore))

    toast.success('Dados atualizados!', {
      description: 'As alterações foram salvas localmente.',
    });
    router.push(`/sistema/paginas/curriculos/${id}`);
  };

  return (
    <section className="px-4 py-12 bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
              Editar Currículo
            </h1>
            <p className="text-zinc-600 dark:text-zinc-300 mt-2">
              Atualize as informações do currículo e salve as alterações.
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href={`/sistema/paginas/curriculos/${id}`}>
              <FiArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Link>
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="nome">Nome Completo</Label>
              <Input
                id="nome"
                {...register('nome', { required: 'Nome é obrigatório.' })}
                className={errors.nome ? 'border-red-500' : ''}
              />
              {errors.nome && (
                <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="cargoDesejado">Cargo Desejado</Label>
              <Input
                id="cargoDesejado"
                {...register('cargoDesejado', {
                  required: 'Cargo desejado é obrigatório.',
                })}
                className={errors.cargoDesejado ? 'border-red-500' : ''}
              />
              {errors.cargoDesejado && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.cargoDesejado.message}
                </p>
              )}
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                {...register('email', {
                  required: 'Email é obrigatório.',
                })}
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="telefone">Telefone</Label>
              <Input
                id="telefone"
                {...register('telefone', {
                  required: 'Telefone é obrigatório.',
                })}
                className={errors.telefone ? 'border-red-500' : ''}
              />
              {errors.telefone && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.telefone.message}
                </p>
              )}
            </div>
            <div>
              <Label htmlFor="cpf">CPF</Label>
              <Input
                id="cpf"
                {...register('cpf', { required: 'CPF é obrigatório.' })}
                className={errors.cpf ? 'border-red-500' : ''}
              />
              {errors.cpf && (
                <p className="text-red-500 text-sm mt-1">{errors.cpf.message}</p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="resumoProfissional">Resumo Profissional</Label>
            <Textarea
              id="resumoProfissional"
              {...register('resumoProfissional', {
                required: 'Resumo profissional é obrigatório.',
              })}
              rows={6}
              className={errors.resumoProfissional ? 'border-red-500' : ''}
            />
            {errors.resumoProfissional && (
              <p className="text-red-500 text-sm mt-1">
                {errors.resumoProfissional.message}
              </p>
            )}
          </div>

          <Button type="submit" className="inline-flex items-center gap-2">
            <FiSave className="w-4 h-4" />
            Salvar Alterações
          </Button>
        </form>
      </div>
    </section>
  );
}
