'use client';

import { useLanguage } from '@/lib/language-context';
import Link from 'next/link';

export default function AboutPage() {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: '🏗️',
      title: 'Build Community',
      description: 'A place where beginners, mid-level engineers, and senior professionals exchange knowledge, support each other, and grow together.',
    },
    {
      icon: '🎯',
      title: 'Create Opportunities',
      description: 'The pipeline for job opportunities, mentorship, internships, apprenticeship programs, and collaboration on projects.',
    },
    {
      icon: '🌟',
      title: 'Give Visibility',
      description: 'Showcase your cloud projects, security write-ups, labs, GitHub repos, certifications, wins, and progress to the world.',
    },
    {
      icon: '📢',
      title: 'Amplify the Mission',
      description: 'Grow the ecosystem naturally through community advocacy and member contributions.',
    },
  ];

  const components = [
    {
      name: 'Upepo Connect',
      icon: '💬',
      description: 'Main community hub on Discord, Slack, WhatsApp, Telegram, and LinkedIn with channels for cloud, DevOps, cybersecurity, projects, and more.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Upepo Talent',
      icon: '💼',
      description: 'Career pathway featuring CV reviews, portfolio reviews, mock interviews, LinkedIn optimization, job links, and talent matchmaking.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Upepo Leaders Circle',
      icon: '👑',
      description: 'Invite-only inner circle for high-performing members, mentors, and contributors who become future moderators and leaders.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      name: 'Upepo Chapters',
      icon: '🌍',
      description: 'Local communities in Nairobi, Lagos, Accra, Kigali, Johannesburg hosting physical events, meetups, and bootcamps.',
      color: 'from-green-500 to-teal-500',
    },
    {
      name: 'Upepo Challenges',
      icon: '🏆',
      description: 'Monthly and quarterly challenges including cloud, cybersecurity, DevOps sprints, and project challenges.',
      color: 'from-red-500 to-rose-500',
    },
    {
      name: 'Upepo Mentorship',
      icon: '🎓',
      description: '1:1 mentorship, group mentorship, career panels, and weekly live sessions with industry experts.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      name: 'Upepo Opportunities Board',
      icon: '📋',
      description: 'Dedicated space for internships, scholarships, remote jobs, bootcamps, grants, and certification discounts.',
      color: 'from-pink-500 to-purple-500',
    },
  ];

  const values = [
    {
      icon: '✨',
      title: 'Social Proof',
      description: 'Your ecosystem grows with the stories of real people succeeding.',
    },
    {
      icon: '🌱',
      title: 'Growth from Within',
      description: 'Your community becomes your marketing engine.',
    },
    {
      icon: '❤️',
      title: 'Brand Loyalty',
      description: 'People stick with ecosystems that feel like home.',
    },
    {
      icon: '🎨',
      title: 'User-Generated Content',
      description: 'Members contribute projects, ideas, and help others.',
    },
    {
      icon: '👥',
      title: 'Future Team Members',
      description: 'Your moderators and contributors will come from here.',
    },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-accent-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t.about.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {t.about.subtitle}
          </p>
          <div className="text-3xl font-bold mb-4">
            Community + Collaboration + Career Growth
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="card">
              <div className="text-5xl mb-4">🎯</div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {t.about.mission}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {t.about.missionText}
              </p>
            </div>
            <div className="card">
              <div className="text-5xl mb-4">🔭</div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {t.about.vision}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {t.about.visionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Purpose */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">🔥 Core Purpose</h2>
            <p className="section-subtitle">Why Upepo Network exists</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar, index) => (
              <div key={index} className="card hover:scale-105 transition-transform duration-300">
                <div className="text-6xl mb-4">{pillar.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {pillar.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Components */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">🧩 Ecosystem Components</h2>
            <p className="section-subtitle">The building blocks of Upepo Network</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {components.map((component, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${component.color} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative p-6 text-white">
                  <div className="text-5xl mb-4">{component.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{component.name}</h3>
                  <p className="text-white/90">{component.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">💡 Why Upepo Network Matters</h2>
            <p className="section-subtitle">Critical to the ecosystem's success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value, index) => (
              <div key={index} className="card text-center hover:scale-105 transition-transform">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Be Part of Something Bigger
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of tech professionals building the future of African tech together.
          </p>
          <Link href="/contact" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-xl text-lg inline-block">
            Join Upepo Network Today →
          </Link>
        </div>
      </section>
    </div>
  );
}
