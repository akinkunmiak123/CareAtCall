import Link from 'next/link'

type Props = { title: string; summary: string; slug: string }

export default function ServiceCard({ title, summary, slug }: Props) {
  return (
    <Link
      href={`/services/${slug}`}
      className="block rounded-2xl border border-primary/10 border-t-4 border-t-accent-3 p-6 shadow-sm transition hover:shadow-md"
    >
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2">{summary}</p>
      <span className="mt-4 inline-block font-semibold text-secondary">
        Learn more →
      </span>
    </Link>
  )
}
