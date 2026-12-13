'use client';

import { useLanguage } from '@/lib/language-context';
import { useState } from 'react';
import Link from 'next/link';

type Mentor = {
  id: number;
  name: string;
  role: string;
  company: string;
  expertise: string[];
  country: string;
  flag: string;
  bio: string;
  experience: string;
  sessions: number;
  rating: number;
  image: string;
  linkedin?: string;
  twitter?: string;
};

export default function MentorsPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    { id: 'All', label: t.mentors.filterAll, icon: '🌟' },
    { id: 'Cloud', label: t.mentors.filterCloud, icon: '☁️' },
    { id: 'Security', label: t.mentors.filterSecurity, icon: '🔐' },
    { id: 'DevOps', label: t.mentors.filterDevOps, icon: '⚙️' },
    { id: 'Data', label: t.mentors.filterData, icon: '📊' },
    { id: 'Web', label: t.mentors.filterWeb, icon: '🌐' },
  ];

  const mentors: Mentor[] = []; // Add real entries here, with permission. No sample people or numbers.

  const filteredMentors = selectedCategory === 'All' 
    ? mentors 
    : mentors.filter(mentor => mentor.expertise.includes(selectedCategory));

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-accent-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t.mentors.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {t.mentors.subtitle}
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white dark:bg-gray-900 sticky top-16 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white shadow-lg scale-110'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                <span>{category.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Mentors Grid */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center" hidden={mentors.length === 0}>
            <p className="text-gray-600 dark:text-gray-400">
              Showing {filteredMentors.length} mentor{filteredMentors.length !== 1 ? 's' : ''}
              {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            </p>
          </div>

          {mentors.length === 0 && (
            <div className="card text-center max-w-2xl mx-auto">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Our first mentors are joining now</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                We list mentors only once they have agreed to be shown here. Want to mentor, or looking for one? Get in touch.
              </p>
              <Link href="/contact" className="btn-primary inline-block">Contact us</Link>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMentors.map((mentor) => (
              <div
                key={mentor.id}
                className="card hover:scale-105 transition-all duration-300 group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                      {mentor.image}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {mentor.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center space-x-1">
                        <span>{mentor.flag}</span>
                        <span>{mentor.country}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Role & Company */}
                <div className="mb-4">
                  <p className="text-gray-900 dark:text-white font-semibold">{mentor.role}</p>
                  <p className="text-primary-600 dark:text-primary-400">{mentor.company}</p>
                </div>

                {/* Bio */}
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                  {mentor.bio}
                </p>

                {/* Expertise Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {mentor.expertise.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between mb-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <span>⭐</span>
                    <span className="font-semibold">{mentor.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span>🎓</span>
                    <span>{mentor.sessions} sessions</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span>📅</span>
                    <span>{mentor.experience}</span>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex items-center space-x-3 mb-4">
                  {mentor.linkedin && (
                    <a href={mentor.linkedin} className="text-2xl hover:scale-110 transition-transform">
                      💼
                    </a>
                  )}
                  {mentor.twitter && (
                    <a href={mentor.twitter} className="text-2xl hover:scale-110 transition-transform">
                      🐦
                    </a>
                  )}
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 btn-primary text-sm py-2">
                    {t.mentors.bookSession}
                  </button>
                  <button className="flex-1 btn-outline text-sm py-2">
                    {t.mentors.viewProfile}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredMentors.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                No mentors found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Try selecting a different category
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Become a Mentor CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Want to Become a Mentor?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Share your expertise and help shape the next generation of tech professionals.
          </p>
          <a
            href="/contact"
            className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-xl text-lg inline-block"
          >
            Apply to Mentor →
          </a>
        </div>
      </section>
    </div>
  );
}
