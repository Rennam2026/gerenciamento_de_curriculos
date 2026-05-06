'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="flex items-center gap-8">
      <Link
        href="/"
        className={`text-sm font-medium transition-colors ${
          isActive('/')
            ? 'text-blue-600'
            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
        }`}
      >
        Home
      </Link>
      <Link
        href="/sistema/paginas/curriculos"
        className={`text-sm font-medium transition-colors ${
          isActive('/sistema/paginas/curriculos')
            ? 'text-blue-600'
            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
        }`}
      >
        Currículos
      </Link>
    </nav>
  );
}
