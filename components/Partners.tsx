export default function Partners() {
  const partners = [
    { name: 'GainForce', icon: '⚡' },
    { name: 'StrongFit', icon: '💪' },
    { name: 'PowerHub', icon: '🔥' },
    { name: 'EliteFit', icon: '⭐' },
  ]

  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {partners.map((partner) => (
            <div key={partner.name} className="flex items-center gap-3 px-6 py-3 rounded-lg border border-border hover:border-accent/50 transition-colors">
              <span className="text-2xl">{partner.icon}</span>
              <span className="font-semibold text-foreground">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
