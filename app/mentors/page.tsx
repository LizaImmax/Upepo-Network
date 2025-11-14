'use client';

import { useLanguage } from '@/lib/language-context';
import { useState } from 'react';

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

  const mentors: Mentor[] = [
    {
      id: 1,
      name: 'Sarah Omondi',
      role: 'Senior Cloud Architect',
      company: 'AWS',
      expertise: ['Cloud', 'DevOps'],
      country: 'Kenya',
      flag: '🇰🇪',
      bio: 'AWS certified professional with 10+ years helping companies migrate to the cloud.',
      experience: '10+ years',
      sessions: 150,
      rating: 4.9,
      image: 'SO',
      linkedin: '#',
      twitter: '#',
    },
    {
      id: 2,
      name: 'Mohamed El-Sayed',
      role: 'Cybersecurity Lead',
      company: 'Microsoft',
      expertise: ['Security', 'Cloud'],
      country: 'Egypt',
      flag: '🇪🇬',
      bio: 'Security expert specializing in cloud security and threat detection.',
      experience: '8+ years',
      sessions: 120,
      rating: 4.8,
      image: 'ME',
    },
    {
      id: 3,
      name: 'Chioma Nwankwo',
      role: 'DevOps Engineer',
      company: 'Google',
      expertise: ['DevOps', 'Cloud'],
      country: 'Nigeria',
      flag: '🇳🇬',
      bio: 'Passionate about CI/CD, Kubernetes, and infrastructure automation.',
      experience: '7+ years',
      sessions: 95,
      rating: 4.9,
      image: 'CN',
      linkedin: '#',
    },
    {
      id: 4,
      name: 'Jean-Pierre Kamau',
      role: 'Data Science Manager',
      company: 'IBM',
      expertise: ['Data'],
      country: 'Rwanda',
      flag: '🇷🇼',
      bio: 'Machine learning and AI expert helping startups leverage data.',
      experience: '9+ years',
      sessions: 88,
      rating: 4.7,
      image: 'JK',
      twitter: '#',
    },
    {
      id: 5,
      name: 'Amara Okafor',
      role: 'Full Stack Developer',
      company: 'Shopify',
      expertise: ['Web', 'Cloud'],
      country: 'Ghana',
      flag: '🇬🇭',
      bio: 'Building scalable web applications with React, Node.js, and cloud technologies.',
      experience: '6+ years',
      sessions: 110,
      rating: 4.8,
      image: 'AO',
      linkedin: '#',
    },
    {
      id: 6,
      name: 'Youssef Benani',
      role: 'Security Researcher',
      company: 'Cloudflare',
      expertise: ['Security'],
      country: 'Morocco',
      flag: '🇲🇦',
      bio: 'Penetration testing and security research specialist.',
      experience: '5+ years',
      sessions: 75,
      rating: 4.9,
      image: 'YB',
    },
    {
      id: 7,
      name: 'Zainab Abdullahi',
      role: 'Cloud Solutions Architect',
      company: 'Azure',
      expertise: ['Cloud', 'DevOps'],
      country: 'Somalia',
      flag: '🇸🇴',
      bio: 'Azure expert helping organizations optimize their cloud infrastructure.',
      experience: '8+ years',
      sessions: 105,
      rating: 4.8,
      image: 'ZA',
      linkedin: '#',
      twitter: '#',
    },
    {
      id: 8,
      name: 'Kwame Mensah',
      role: 'Site Reliability Engineer',
      company: 'Netflix',
      expertise: ['DevOps', 'Cloud'],
      country: 'Ghana',
      flag: '🇬🇭',
      bio: 'Ensuring 99.99% uptime for global applications at scale.',
      experience: '7+ years',
      sessions: 92,
      rating: 4.9,
      image: 'KM',
    },
    {
      id: 9,
      name: 'Fatima Hassan',
      role: 'Data Engineer',
      company: 'Spotify',
      expertise: ['Data', 'Cloud'],
      country: 'Sudan',
      flag: '🇸🇩',
      bio: 'Building data pipelines and analytics platforms for millions of users.',
      experience: '6+ years',
      sessions: 68,
      rating: 4.7,
      image: 'FH',
      linkedin: '#',
    },
  ];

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
          <div className="flex items-center justify-center space-x-8 text-lg">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">👥</span>
              <span>{mentors.length}+ Mentors</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl">⭐</span>
              <span>4.8+ Average Rating</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🎓</span>
              <span>1000+ Sessions</span>
            </div>
          </div>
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
          <div className="mb-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              Showing {filteredMentors.length} mentor{filteredMentors.length !== 1 ? 's' : ''}
              {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            </p>
          </div>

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
