'use client';

import { useLanguage } from '@/lib/language-context';
import { useState } from 'react';

export default function CommunityPage() {
  const { t } = useLanguage();
  const [hoveredPlatform, setHoveredPlatform] = useState<string | null>(null);

  const platforms = [
    {
      id: 'discord',
      name: t.community.discord,
      description: t.community.discordDesc,
      icon: '💬',
      members: '8,500+',
      color: 'from-indigo-500 to-purple-500',
      link: '#',
      features: ['Real-time chat', 'Voice channels', 'Project collaboration', 'Code reviews'],
    },
    {
      id: 'slack',
      name: t.community.slack,
      description: t.community.slackDesc,
      icon: '💼',
      members: '5,200+',
      color: 'from-purple-500 to-pink-500',
      link: '#',
      features: ['Professional networking', 'Job postings', 'Industry discussions', 'Mentor matching'],
    },
    {
      id: 'whatsapp',
      name: t.community.whatsapp,
      description: t.community.whatsappDesc,
      icon: '💚',
      members: '12,000+',
      color: 'from-green-500 to-emerald-500',
      link: '#',
      features: ['Quick updates', 'Regional groups', 'Event announcements', 'Daily tips'],
    },
    {
      id: 'telegram',
      name: t.community.telegram,
      description: t.community.telegramDesc,
      icon: '✈️',
      members: '6,800+',
      color: 'from-blue-500 to-cyan-500',
      link: '#',
      features: ['Tech news', 'Resource sharing', 'Community polls', 'Bot integrations'],
    },
    {
      id: 'linkedin',
      name: t.community.linkedin,
      description: t.community.linkedinDesc,
      icon: '🔗',
      members: '15,000+',
      color: 'from-blue-600 to-blue-400',
      link: '#',
      features: ['Professional connections', 'Thought leadership', 'Career opportunities', 'Industry insights'],
    },
  ];

  const channels = [
    { name: '#cloud-beginners', emoji: '☁️', description: 'Start your cloud journey here' },
    { name: '#aws', emoji: '🟧', description: 'Amazon Web Services discussions' },
    { name: '#azure', emoji: '🔵', description: 'Microsoft Azure community' },
    { name: '#gcp', emoji: '🔴', description: 'Google Cloud Platform' },
    { name: '#devops', emoji: '⚙️', description: 'DevOps practices and tools' },
    { name: '#cybersecurity', emoji: '🔐', description: 'Security best practices' },
    { name: '#kubernetes', emoji: '☸️', description: 'Container orchestration' },
    { name: '#terraform', emoji: '🏗️', description: 'Infrastructure as Code' },
    { name: '#projects', emoji: '🚀', description: 'Showcase your work' },
    { name: '#wins', emoji: '🎉', description: 'Celebrate achievements' },
    { name: '#interview-prep', emoji: '📝', description: 'Interview tips and practice' },
    { name: '#jobs', emoji: '💼', description: 'Job opportunities' },
  ];

  const stats = [
    { number: '30K+', label: 'Total Members', icon: '👥' },
    { number: '150+', label: 'Countries', icon: '🌍' },
    { number: '24/7', label: 'Active Community', icon: '⚡' },
    { number: '1000+', label: 'Daily Messages', icon: '💬' },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-accent-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t.community.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {t.community.subtitle}
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-2">{stat.icon}</div>
                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Choose Your Platform</h2>
            <p className="section-subtitle">Connect on your favorite platform or join them all!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platforms.map((platform) => (
              <div
                key={platform.id}
                className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                onMouseEnter={() => setHoveredPlatform(platform.id)}
                onMouseLeave={() => setHoveredPlatform(null)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${platform.color} opacity-90 hover:opacity-100 transition-opacity`}></div>
                <div className="relative p-8 text-white">
                  <div className="text-6xl mb-4">{platform.icon}</div>
                  <h3 className="text-3xl font-bold mb-2">{platform.name}</h3>
                  <div className="text-2xl font-semibold mb-4">{platform.members} {t.community.members}</div>
                  <p className="text-white/90 mb-6">{platform.description}</p>
                  
                  {hoveredPlatform === platform.id && (
                    <div className="space-y-2 mb-6 animate-slide-up">
                      {platform.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <span>✓</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <a
                    href={platform.link}
                    className="block w-full bg-white text-gray-900 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors text-center"
                  >
                    {t.community.joinNow} →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Channels Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Community Channels</h2>
            <p className="section-subtitle">Find your tribe in our specialized channels</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {channels.map((channel, index) => (
              <div
                key={index}
                className="card hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-3xl">{channel.emoji}</span>
                  <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                    {channel.name}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{channel.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Guidelines */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Community Guidelines</h2>
            <p className="section-subtitle">Making Upepo Network a safe and welcoming space for all</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: '🤝',
                title: 'Be Respectful',
                description: 'Treat everyone with kindness and respect, regardless of their experience level.',
              },
              {
                icon: '💡',
                title: 'Share Knowledge',
                description: 'Help others learn and grow. No question is too small.',
              },
              {
                icon: '🌈',
                title: 'Embrace Diversity',
                description: 'We celebrate diverse perspectives and backgrounds.',
              },
              {
                icon: '🚫',
                title: 'No Spam',
                description: 'Keep discussions relevant and valuable for the community.',
              },
              {
                icon: '🔒',
                title: 'Protect Privacy',
                description: 'Respect others\' privacy and confidential information.',
              },
              {
                icon: '⚡',
                title: 'Stay Active',
                description: 'Engage regularly, contribute, and support fellow members.',
              },
            ].map((guideline, index) => (
              <div key={index} className="card flex items-start space-x-4">
                <div className="text-5xl flex-shrink-0">{guideline.icon}</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {guideline.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{guideline.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Connect?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join over 30,000 tech professionals building the future together.
          </p>
          <a
            href="#"
            className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-xl text-lg inline-block"
          >
            Join All Platforms →
          </a>
        </div>
      </section>
    </div>
  );
}
