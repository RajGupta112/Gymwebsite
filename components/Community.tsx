'use client'

import { useState } from 'react'

export default function Community() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-20 bg-accent text-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Content */}
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Let's Join Our Community
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Be part of thousands of people transforming their lives. Get exclusive content, daily motivation, and expert guidance.
            </p>
          </div>

          {/* Email Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-4 bg-background text-foreground rounded-lg outline-none focus:ring-2 focus:ring-background focus:ring-offset-2 focus:ring-offset-accent"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-background text-accent font-bold rounded-lg hover:bg-background/90 transition-all duration-300 whitespace-nowrap hover:shadow-lg"
            >
              Join Now
            </button>
          </form>

          {/* Success Message */}
          {submitted && (
            <div className="text-background font-semibold animate-pulse">
              ✓ Welcome! Check your email for exclusive content.
            </div>
          )}

          {/* Privacy Note */}
          <p className="text-sm opacity-75">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  )
}
