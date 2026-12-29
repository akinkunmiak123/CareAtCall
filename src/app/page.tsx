import Link from 'next/link'
import CtaBand from '@/components/CtaBand'
import ServiceCard from '@/components/ServiceCard'
import { site } from '@/config/site'

const steps = [
  {
    title: 'Get in touch',
    text: 'Call or email us about the support you need.',
  },
  {
    title: 'Care assessment',
    text: 'We talk through needs, routines and preferences.',
  },
  {
    title: 'Care begins',
    text: 'We agree a care plan and review it as needs change.',
  },
]

export default function Home() {
  return (
    <main>
      <section className="bg-primary/5">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h1 className="max-w-2xl text-4xl font-bold md:text-5xl">
            Care in the comfort of your own home
          </h1>
          <p className="mt-4 max-w-xl text-lg">
            Personal, respectful home care across Gloucestershire.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-secondary px-6 py-3 font-semibold text-white"
            >
              Request a care assessment
            </Link>
            <Link
              href="/careers"
              className="rounded-full border-2 border-primary px-6 py-3 font-semibold text-primary"
            >
              Work with us
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold">Our services</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.map((s) => (
            <ServiceCard key={s.slug} {...s} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-3xl font-bold">How it works</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-2 font-bold">
                {i + 1}
              </span>
              <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
              <p className="mt-1">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
    </main>
  )
}
