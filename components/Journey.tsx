import Image from 'next/image'

export default function Journey() {
  return (
    <section className="py-20 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative h-96 md:h-[500px] overflow-hidden rounded-2xl">
            <Image
              src="/journey-training.jpg"
              alt="Fitness Journey"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent"></div>
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-accent font-semibold text-lg">YOUR FITNESS JOURNEY</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Experience Your <span className="text-accent">Best Self</span>
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Our comprehensive fitness programs are designed by certified trainers and nutritionists. We combine cutting-edge training techniques with personalized nutrition plans to help you achieve unprecedented results.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {[
                { icon: '✓', text: 'Personalized training programs tailored to your goals' },
                { icon: '✓', text: 'Expert nutrition and meal planning guidance' },
                { icon: '✓', text: '24/7 mobile app tracking and support' },
                { icon: '✓', text: 'Community challenges and group competitions' }
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <span className="text-accent text-xl font-bold">{feature.icon}</span>
                  </div>
                  <span className="text-foreground">{feature.text}</span>
                </div>
              ))}
            </div>

            <button className="px-8 py-4 bg-accent text-background font-bold rounded-lg hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/50">
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
