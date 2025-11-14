'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';

export default function Home() {
  const { t } = useLanguage();

  const stats = [
    { number: '10K+', label: 'Community Members' },
    { number: '500+', label: 'Mentors' },
    { number: '1000+', label: 'Projects Completed' },
    { number: '50+', label: 'Countries' },
  ];

  const features = [
    {
      icon: '👥',
      title: t.about.community,
      description: t.about.communityText,
    },
    {
      icon: '🤝',
      title: t.about.collaboration,
      description: t.about.collaborationText,
    },
    {
      icon: '📈',
      title: t.about.growth,
      description: t.about.growthText,
    },
    {
      icon: '🌐',
      title: t.about.inclusion,
      description: t.about.inclusionText,
    },
  ];

  const opportunities = [
    {
      icon: '💼',
      title: 'Job Opportunities',
      description: 'Access exclusive job postings from our partner companies',
    },
    {
      icon: '🎓',
      title: 'Mentorship Programs',
      description: '1:1 mentorship from industry professionals',
    },
    {
      icon: '🏆',
      title: 'Challenges & Competitions',
      description: 'Test your skills in monthly tech challenges',
    },
    {
      icon: '🚀',
      title: 'Project Collaborations',
      description: 'Work on real-world projects with peers',
    },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600 bg-clip-text text-transparent animate-pulse-slow">
                {t.hero.title}
              </span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-4 font-semibold">
              {t.hero.subtitle}
            </p>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-4xl mx-auto">
              {t.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact" className="btn-primary text-lg px-8 py-4">
                {t.hero.cta} →
              </Link>
              <Link href="/about" className="btn-outline text-lg px-8 py-4">
                {t.hero.learnMore}
              </Link>
            </div>
          </div>

          {/* Animated Elements */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-slide-up">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">{t.about.values}</h2>
            <p className="section-subtitle">What makes Upepo Network special</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card text-center hover:scale-105 transform transition-all duration-300"
              >
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Opportunities Await</h2>
            <p className="section-subtitle">Unlock your potential with Upepo Network</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {opportunities.map((opp, index) => (
              <div
                key={index}
                className="card flex items-start space-x-4"
              >
                <div className="text-5xl flex-shrink-0">{opp.icon}</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {opp.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{opp.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/community" className="btn-primary text-lg px-8 py-4">
              Explore All Opportunities →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Join the Movement?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Connect with thousands of tech professionals, access mentorship, and accelerate your career growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-xl text-lg"
            >
              Join Now - It's Free!
            </Link>
            <Link
              href="/about"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg transition-all duration-300 text-lg"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Success Stories</h2>
            <p className="section-subtitle">Hear from our community members</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Amina Hassan',
                role: 'Cloud Engineer',
                country: '🇰🇪 Kenya',
                quote: 'Upepo Network helped me land my dream job at a top tech company. The mentorship and community support were invaluable!',
              },
              {
                name: 'Jean-Pierre Mbeki',
                role: 'DevOps Specialist',
                country: '🇨🇩 DRC',
                quote: 'The challenges and projects here pushed me to level up my skills. I\'ve grown more in 6 months than in 2 years alone.',
              },
              {
                name: 'Fatima Osei',
                role: 'Cybersecurity Analyst',
                country: '🇬🇭 Ghana',
                quote: 'Being part of Upepo Network opened doors I never knew existed. The network is truly global and supportive.',
              },
            ].map((testimonial, index) => (
              <div key={index} className="card">
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 dark:text-white">{testimonial.name}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">{testimonial.country}</div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
