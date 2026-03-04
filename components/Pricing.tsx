'use client'

import { useState } from 'react'

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for beginners',
      monthlyPrice: 10,
      yearlyPrice: 100,
      features: [
        'Access to basic workouts',
        'Limited form guides',
        'Community access',
        'Mobile app basics',
        'Email support'
      ],
      highlighted: false
    },
    {
      name: 'Professional',
      description: 'For serious fitness enthusiasts',
      monthlyPrice: 15,
      yearlyPrice: 150,
      features: [
        'All Starter features',
        'Personalized workout plans',
        'Nutrition guidance',
        'Video coaching calls (2/month)',
        'Advanced analytics',
        'Priority support'
      ],
      highlighted: true
    },
    {
      name: 'Elite',
      description: 'For elite athletes',
      monthlyPrice: 20,
      yearlyPrice: 200,
      features: [
        'All Professional features',
        'One-on-one coaching',
        'Custom meal plans',
        'Unlimited coaching calls',
        'Wearable integration',
        '24/7 priority support',
        'Private community access'
      ],
      highlighted: false
    }
  ]

  const getPrice = (plan: typeof plans[0]) => {
    return billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice
  }

  return (
    <section id='pricing' className="py-20 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Choose <span className="text-accent">Your Plan</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible pricing options designed to fit every budget and fitness level.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-lg border border-border p-1 bg-background">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 ${
                billingPeriod === 'monthly'
                  ? 'bg-accent text-background'
                  : 'text-foreground hover:text-accent'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 ${
                billingPeriod === 'yearly'
                  ? 'bg-accent text-background'
                  : 'text-foreground hover:text-accent'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-accent/20 text-accent px-2 py-1 rounded">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-accent/10 to-accent/5 border-accent lg:scale-105'
                  : 'bg-background border-border hover:border-accent/50'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="inline-block px-4 py-1 bg-accent text-background font-bold text-sm rounded-full">
                    MOST POPULAR
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white">${getPrice(plan)}</span>
                  <span className="text-muted-foreground">/{billingPeriod === 'monthly' ? 'month' : 'year'}</span>
                </div>
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-3 px-6 rounded-lg font-bold mb-8 transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-accent text-background hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/50'
                    : 'bg-background border-2 border-accent text-accent hover:bg-accent/10'
                }`}
              >
                Get Started
              </button>

              {/* Features List */}
              <div className="space-y-4">
                <p className="text-sm font-semibold text-accent mb-4">INCLUDES:</p>
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
