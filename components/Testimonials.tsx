'use client'

export default function Testimonials() {
  const testimonials = [
    { id: 1, video: "/videos/testimonial1.mp4" },
    { id: 2, video: "/videos/testimonial2.mp4" },
    { id: 3, video: "/videos/testimonial3.mp4" }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Hear From Our <span className="text-accent">Community</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real transformations and success stories from members like you.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
            >
              
              {/* Video Container */}
              <div className="aspect-[9/16] bg-black overflow-hidden">
                <video
                  src={testimonial.video}
                  className="w-full h-full object-cover"
                  controls
                  playsInline
                />
              </div>

              {/* Badge */}
              <div className="p-4 border-t border-border">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full">
                  <span className="text-accent text-sm font-medium">
                    Real Success Story
                  </span>
                  <span className="text-accent text-lg">✓</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground mb-6">
            Ready to become the next success story?
          </p>
          <a
            href="#community"
            className="inline-flex items-center justify-center px-8 py-3 bg-accent text-background font-bold rounded-lg hover:bg-accent/90 transition-colors duration-300"
          >
            Join Our Community
          </a>
        </div>

      </div>
    </section>
  )
}