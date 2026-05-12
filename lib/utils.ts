import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { Curriculo } from "@/lib/types/curriculo"
import { mockCurriculos } from "@/lib/data/mock-curriculos"

const STORAGE_KEY = 'curriculos'
const DELETED_KEY = 'deletedCurriculos'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getStoredCurriculos(): Curriculo[] {
  if (typeof window === 'undefined') return []

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as Curriculo[]) : []
  } catch {
    return []
  }
}

export function saveStoredCurriculos(curriculos: Curriculo[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculos))
}

export function getDeletedCurriculoIds(): string[] {
  if (typeof window === 'undefined') return []

  try {
    const stored = localStorage.getItem(DELETED_KEY)
    return stored ? (JSON.parse(stored) as string[]) : []
  } catch {
    return []
  }
}

export function saveDeletedCurriculoIds(ids: string[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(DELETED_KEY, JSON.stringify(ids))
}

export function addDeletedCurriculoId(id: string) {
  const deletedIds = getDeletedCurriculoIds()
  if (!deletedIds.includes(id)) {
    saveDeletedCurriculoIds([...deletedIds, id])
  }
}

export function getMergedCurriculos(): Curriculo[] {
  const storedCurriculos = getStoredCurriculos()
  const deletedCurriculoIds = getDeletedCurriculoIds()
  const merged = new Map<string, Curriculo>()

  mockCurriculos.forEach((curriculo) => merged.set(curriculo.id, curriculo))
  storedCurriculos.forEach((curriculo) => merged.set(curriculo.id, curriculo))

  return Array.from(merged.values()).filter(
    (curriculo) => !deletedCurriculoIds.includes(curriculo.id)
  )
}

export function getCurriculoById(id: string): Curriculo | undefined {
  return getMergedCurriculos().find((curriculo) => curriculo.id === id)
}
