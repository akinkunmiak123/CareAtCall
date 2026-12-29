const swatches = [
  'bg-primary text-white',
  'bg-secondary text-white',
  'bg-accent-1 text-foreground',
  'bg-accent-2 text-foreground',
  'bg-accent-3 text-foreground',
  'bg-accent-4 text-foreground',
]

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-4xl font-bold">Care in the comfort of home</h1>
      <p className="mt-3 text-lg">
        Personal, respectful support across Gloucestershire.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {swatches.map((c) => (
          <div key={c} className={`${c} rounded-xl p-6 font-semibold`}>
            {c.split(' ')[0].replace('bg-', '')}
          </div>
        ))}
      </div>
    </main>
  )
}
