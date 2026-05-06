'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FiMenu, FiX, FiBriefcase } from 'react-icons/fi';
import { useState } from 'react';
import Nav from './nav';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-zinc-800 dark:bg-black/95">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <FiBriefcase className="w-6 h-6 text-blue-600" />
            <span className="hidden sm:inline">CurrículoHub</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors dark:text-zinc-400 dark:hover:text-white">
              Home
            </Link>
            <Link href="/sistema/paginas/curriculos" className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors dark:text-zinc-400 dark:hover:text-white">
              Currículos
            </Link>
            <Button asChild size="sm">
              <Link href="/sistema/paginas/curriculos/novo">Novo Currículo</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-3">
            <Link href="/" className="py-2 text-sm hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link href="/sistema/paginas/curriculos" className="py-2 text-sm hover:text-blue-600 transition-colors">
              Currículos
            </Link>
            <Button asChild size="sm" className="w-full">
              <Link href="/sistema/paginas/curriculos/novo">Novo Currículo</Link>
            </Button>
          </div>
        </nav>
      )}
    </>
  );
}
