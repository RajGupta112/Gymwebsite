export default function Articles() {
  const articles = [
    {
      title: 'The Science Behind Progressive Overload',
      author: 'Coach James',
      rating: 5,
      reviews: 234,
      image: '📚'
    },
    {
      title: 'Nutrition Myths Debunked: What Actually Works',
      author: 'Dr. Sarah Chen',
      rating: 5,
      reviews: 189,
      image: '🥗'
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Explore Our <span className="text-accent">Articles</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expert insights and fitness tips from our community of coaches and nutritionists.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article, index) => (
            <div
              key={index}
              className="group p-8 bg-card border border-border rounded-2xl hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 cursor-pointer"
            >
              {/* Article Icon */}
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {article.image}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-accent transition-colors">
                {article.title}
              </h3>

              {/* Author and Rating */}
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div>
                  <p className="text-sm text-muted-foreground">By {article.author}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(article.rating)].map((_, i) => (
                      <span key={i} className="text-accent">⭐</span>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">({article.reviews})</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
