import { site } from '@/config/site'

export default function CtaBand() {
  return (
    <section className="bg-secondary p-10 text-center text-white">
      <h2 className="text-3xl font-bold text-white">Talk to us about care</h2>
      <p className="mt-2">Tell us what you or your loved one needs.</p>
      <a
        href={site.phoneHref}
        className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-semibold text-primary"
      >
        Call {site.phone}
      </a>
    </section>
  )
}
