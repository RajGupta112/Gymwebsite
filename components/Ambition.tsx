export default function Ambition() {
  const features = [
    {
      icon: '💪',
      title: 'Strength Training',
      description: 'Build muscle and increase your strength with scientifically-proven progressive overload techniques.'
    },
    {
      icon: '❤️',
      title: 'Cardio Excellence',
      description: 'Improve your cardiovascular health and endurance with varied and engaging workout routines.'
    },
    {
      icon: '🎯',
      title: 'Nutrition Plans',
      description: 'Get personalized meal plans designed by certified nutritionists to fuel your transformation.'
    },
    {
      icon: '📱',
      title: 'Mobile Tracking',
      description: 'Track your progress, log workouts, and monitor nutrition all from our state-of-the-art mobile app.'
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-accent font-semibold text-lg">YOUR AMBITION</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Ignite <span className="text-accent">Your Potential</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide everything you need to achieve your fitness goals and unlock your true potential.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-card border border-border rounded-2xl hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
            >
              {/* Icon */}
              <div className="mb-6 text-4xl">{feature.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

              {/* Accent Line */}
              <div className="mt-6 h-1 w-0 bg-accent group-hover:w-8 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
