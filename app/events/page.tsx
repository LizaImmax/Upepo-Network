'use client';

import { useLanguage } from '@/lib/language-context';
import { useState } from 'react';

type Event = {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  type: 'Virtual' | 'In-Person' | 'Hybrid';
  category: 'Workshop' | 'Challenge' | 'Meetup' | 'Webinar' | 'Bootcamp';
  location: string;
  attendees: number;
  maxAttendees?: number;
  host: string;
  image: string;
  tags: string[];
  registrationLink: string;
};

export default function EventsPage() {
  const { t } = useLanguage();
  const [showUpcoming, setShowUpcoming] = useState(true);

  const events: Event[] = [
    {
      id: 1,
      title: 'AWS Cloud Practitioner Bootcamp',
      description: 'Intensive 3-day bootcamp covering all AWS Cloud Practitioner exam topics. Includes hands-on labs, practice tests, and exam strategies.',
      date: '2025-11-20',
      time: '09:00 - 17:00 EAT',
      type: 'Hybrid',
      category: 'Bootcamp',
      location: 'Nairobi, Kenya / Online',
      attendees: 145,
      maxAttendees: 200,
      host: 'Sarah Omondi',
      image: '☁️',
      tags: ['AWS', 'Cloud', 'Certification'],
      registrationLink: '#',
    },
    {
      id: 2,
      title: 'Kubernetes Challenge: Microservices Deployment',
      description: 'Build and deploy a complete microservices application on Kubernetes. Win prizes and earn certificates!',
      date: '2025-11-15',
      time: 'All Day',
      type: 'Virtual',
      category: 'Challenge',
      location: 'Online',
      attendees: 523,
      host: 'Upepo Network',
      image: '🏆',
      tags: ['Kubernetes', 'DevOps', 'Challenge'],
      registrationLink: '#',
    },
    {
      id: 3,
      title: 'Cybersecurity Career Panel',
      description: 'Industry experts share insights on breaking into cybersecurity, required skills, certifications, and career paths.',
      date: '2025-11-18',
      time: '18:00 - 20:00 EAT',
      type: 'Virtual',
      category: 'Webinar',
      location: 'Zoom',
      attendees: 892,
      maxAttendees: 1000,
      host: 'Youssef Benani & Team',
      image: '🔐',
      tags: ['Cybersecurity', 'Career', 'Panel'],
      registrationLink: '#',
    },
    {
      id: 4,
      title: 'Lagos Tech Meetup: Cloud Native Applications',
      description: 'Monthly meetup for cloud professionals. Network, share experiences, and learn about cloud-native technologies.',
      date: '2025-11-22',
      time: '17:00 - 21:00 WAT',
      type: 'In-Person',
      category: 'Meetup',
      location: 'Lagos, Nigeria',
      attendees: 78,
      maxAttendees: 100,
      host: 'Upepo Lagos Chapter',
      image: '🤝',
      tags: ['Networking', 'Cloud', 'Meetup'],
      registrationLink: '#',
    },
    {
      id: 5,
      title: 'Terraform Workshop: Infrastructure as Code',
      description: 'Hands-on workshop covering Terraform basics to advanced concepts. Build real infrastructure on AWS.',
      date: '2025-11-25',
      time: '14:00 - 18:00 EAT',
      type: 'Virtual',
      category: 'Workshop',
      location: 'Online',
      attendees: 234,
      maxAttendees: 300,
      host: 'Zainab Abdullahi',
      image: '🏗️',
      tags: ['Terraform', 'IaC', 'AWS'],
      registrationLink: '#',
    },
    {
      id: 6,
      title: 'AI/ML Project Sprint',
      description: '48-hour hackathon to build machine learning projects. Mentorship, prizes, and networking included.',
      date: '2025-11-28',
      time: '09:00 - 09:00 (48hrs)',
      type: 'Virtual',
      category: 'Challenge',
      location: 'Online',
      attendees: 412,
      host: 'Jean-Pierre Kamau',
      image: '🤖',
      tags: ['AI', 'ML', 'Hackathon'],
      registrationLink: '#',
    },
    // Past Events
    {
      id: 7,
      title: 'Docker & Containers Masterclass',
      description: 'Complete guide to containerization with Docker. From basics to orchestration.',
      date: '2025-10-15',
      time: '10:00 - 16:00 EAT',
      type: 'Virtual',
      category: 'Workshop',
      location: 'Online',
      attendees: 456,
      host: 'Kwame Mensah',
      image: '🐳',
      tags: ['Docker', 'Containers', 'DevOps'],
      registrationLink: '#',
    },
    {
      id: 8,
      title: 'Women in Cloud Tech Summit',
      description: 'Celebrating and empowering women in cloud computing. Success stories, networking, and mentorship.',
      date: '2025-10-08',
      time: '09:00 - 17:00 EAT',
      type: 'Hybrid',
      category: 'Meetup',
      location: 'Accra, Ghana / Online',
      attendees: 687,
      maxAttendees: 500,
      host: 'Upepo Network',
      image: '👩‍💻',
      tags: ['Women in Tech', 'Cloud', 'Summit'],
      registrationLink: '#',
    },
  ];

  const upcomingEvents = events.filter(event => new Date(event.date) >= new Date());
  const pastEvents = events.filter(event => new Date(event.date) < new Date());
  const displayEvents = showUpcoming ? upcomingEvents : pastEvents;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Virtual':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      case 'In-Person':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'Hybrid':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Workshop':
        return 'from-blue-500 to-cyan-500';
      case 'Challenge':
        return 'from-orange-500 to-red-500';
      case 'Meetup':
        return 'from-green-500 to-teal-500';
      case 'Webinar':
        return 'from-purple-500 to-pink-500';
      case 'Bootcamp':
        return 'from-yellow-500 to-orange-500';
      default:
        return 'from-gray-500 to-gray-700';
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-accent-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t.events.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {t.events.subtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-lg">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">📅</span>
              <span>{upcomingEvents.length} {t.events.upcoming}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl">👥</span>
              <span>{events.reduce((sum, e) => sum + e.attendees, 0)}+ Total {t.events.attendees}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🌍</span>
              <span>Global Community</span>
            </div>
          </div>
        </div>
      </section>

      {/* Toggle Section */}
      <section className="py-8 bg-white dark:bg-gray-900 sticky top-16 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="inline-flex rounded-full bg-gray-100 dark:bg-gray-800 p-1">
              <button
                onClick={() => setShowUpcoming(true)}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  showUpcoming
                    ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white shadow-lg'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {t.events.upcoming} ({upcomingEvents.length})
              </button>
              <button
                onClick={() => setShowUpcoming(false)}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  !showUpcoming
                    ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white shadow-lg'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {t.events.past} ({pastEvents.length})
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {displayEvents.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                No {showUpcoming ? 'upcoming' : 'past'} events
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Check back soon for new events!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {displayEvents.map((event) => (
                <div
                  key={event.id}
                  className="card hover:scale-105 transition-all duration-300 overflow-hidden"
                >
                  {/* Event Header */}
                  <div className={`bg-gradient-to-r ${getCategoryColor(event.category)} p-6 -m-6 mb-6`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-7xl">{event.image}</div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(event.type)}`}>
                          {event.type}
                        </span>
                        <span className="px-3 py-1 bg-white/20 text-white rounded-full text-xs font-semibold">
                          {event.category}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {event.title}
                    </h3>
                  </div>

                  {/* Event Details */}
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {event.description}
                  </p>

                  {/* Meta Info */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                      <span className="text-xl">📅</span>
                      <span className="font-semibold">{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                      <span className="text-xl">⏰</span>
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                      <span className="text-xl">📍</span>
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                      <span className="text-xl">👤</span>
                      <span>Hosted by <strong>{event.host}</strong></span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                      <span className="text-xl">👥</span>
                      <span>
                        {event.attendees} {t.events.attendees}
                        {event.maxAttendees && ` / ${event.maxAttendees} max`}
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar for Registration */}
                  {event.maxAttendees && showUpcoming && (
                    <div className="mb-4">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-primary-600 to-accent-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                        {Math.round((event.attendees / event.maxAttendees) * 100)}% Full
                      </p>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {event.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-1 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  {showUpcoming && (
                    <a href={event.registrationLink} className="btn-primary w-full text-center block">
                      {t.events.rsvp} →
                    </a>
                  )}
                  {!showUpcoming && (
                    <button className="btn-outline w-full" disabled>
                      Event Ended
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Host Event CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Want to Host an Event?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Share your expertise with the community. We'll help you organize workshops, challenges, and meetups.
          </p>
          <a
            href="/contact"
            className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-xl text-lg inline-block"
          >
            Propose an Event →
          </a>
        </div>
      </section>
    </div>
  );
}
