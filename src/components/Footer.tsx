import Link from 'next/link'
import { site } from '@/config/site'

export default function Footer() {
  return (
    <footer className="mt-16 bg-primary text-white">
      <div className="mx-auto grid max-w-6xl gap-8 p-6 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg font-bold">{site.name}</p>
          <p className="mt-2">{site.address}</p>
          <p className="mt-2">
            <a href={site.phoneHref}>{site.phone}</a>
          </p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div>
          <p className="font-bold">Services</p>
          <ul className="mt-2 space-y-1">
            {site.services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold">Company</p>
          <ul className="mt-2 space-y-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/20 p-4 text-center text-sm">
        © {new Date().getFullYear()} {site.name}
        {site.companyNumber && ` · Company no. ${site.companyNumber}`}
      </p>
    </footer>
  )
}
