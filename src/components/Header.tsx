'use client'

import Link from 'next/link'
import { useState } from 'react'
import { site } from '@/config/site'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link href="/" className="font-heading text-xl font-bold text-primary">
          {site.shortName}
        </Link>

        <button
          type="button"
          className="rounded border border-primary px-3 py-1 text-primary lg:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>

        <nav
          id="main-nav"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col gap-4 bg-background p-4 shadow lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:p-0 lg:shadow-none`}
        >
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-semibold text-primary hover:text-secondary"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="rounded-full bg-secondary px-5 py-2 text-center font-semibold text-white"
          >
            Call {site.phone}
          </a>
        </nav>
      </div>
    </header>
  )
}
