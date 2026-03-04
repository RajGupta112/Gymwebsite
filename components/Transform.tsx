import Image from 'next/image'

export default function Transform() {
  const transformations = [
    {
      title: 'Beginner',
      subtitle: 'Start Your Journey',
      image: '/hero-athlete.jpg',
      duration: '12 weeks'
    },
    {
      title: 'Intermediate',
      subtitle: 'Level Up',
      image: '/transform-1.jpg',
      duration: '24 weeks'
    },
    {
      title: 'Advanced',
      subtitle: 'Elite Status',
      image: '/journey-training.jpg',
      duration: '52 weeks'
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Transform <span className="text-accent">Your Body</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real transformations from real people. See how our members have achieved their fitness goals.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {transformations.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
            >
              {/* Image */}
              <div className="relative h-96 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="space-y-2">
                  <div className="inline-block px-3 py-1 bg-accent/20 border border-accent rounded-full mb-2">
                    <span className="text-accent text-sm font-semibold">{item.duration}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  <p className="text-accent text-sm">{item.subtitle}</p>
                </div>
              </div>

              {/* Hover Indicator */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-accent/20 border border-accent rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
