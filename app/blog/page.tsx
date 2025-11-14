'use client';

import { useLanguage } from '@/lib/language-context';
import { useState } from 'react';
import Link from 'next/link';

type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: number;
  image: string;
  tags: string[];
};

export default function BlogPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    { id: 'All', label: t.blog.filterAll, icon: '📚' },
    { id: 'News', label: t.blog.filterNews, icon: '📰' },
    { id: 'Tutorials', label: t.blog.filterTutorials, icon: '🎓' },
    { id: 'Success', label: t.blog.filterSuccess, icon: '🌟' },
    { id: 'Events', label: t.blog.filterEvents, icon: '🎉' },
  ];

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'Upepo Network Launches New Mentorship Program',
      excerpt: 'We\'re excited to announce our new 1:1 mentorship program connecting junior developers with senior professionals across Africa.',
      category: 'News',
      author: 'Admin Team',
      authorRole: 'Upepo Network',
      date: '2025-11-10',
      readTime: 5,
      image: '📢',
      tags: ['mentorship', 'announcement', 'community'],
    },
    {
      id: 2,
      title: 'From Bootcamp to Cloud Engineer: Sarah\'s Journey',
      excerpt: 'How Sarah went from zero coding experience to landing a cloud engineering role at a Fortune 500 company in just 18 months.',
      category: 'Success',
      author: 'Sarah Omondi',
      authorRole: 'Cloud Engineer',
      date: '2025-11-08',
      readTime: 8,
      image: '🚀',
      tags: ['success story', 'cloud', 'career'],
    },
    {
      id: 3,
      title: 'Complete Guide to AWS Solutions Architect Certification',
      excerpt: 'Everything you need to know to pass the AWS SAA-C03 exam, including study resources, tips, and common pitfalls.',
      category: 'Tutorials',
      author: 'Mohamed El-Sayed',
      authorRole: 'AWS Certified',
      date: '2025-11-05',
      readTime: 12,
      image: '☁️',
      tags: ['AWS', 'certification', 'tutorial'],
    },
    {
      id: 4,
      title: 'Upepo Network Monthly Challenge: Kubernetes Edition',
      excerpt: 'Join our November challenge to build and deploy a microservices application on Kubernetes. Prizes and certificates await!',
      category: 'Events',
      author: 'Events Team',
      authorRole: 'Upepo Network',
      date: '2025-11-01',
      readTime: 6,
      image: '🏆',
      tags: ['challenge', 'kubernetes', 'devops'],
    },
    {
      id: 5,
      title: 'Building Secure CI/CD Pipelines with GitHub Actions',
      excerpt: 'Learn how to create automated, secure deployment pipelines using GitHub Actions, Docker, and best security practices.',
      category: 'Tutorials',
      author: 'Chioma Nwankwo',
      authorRole: 'DevOps Engineer',
      date: '2025-10-28',
      readTime: 15,
      image: '⚙️',
      tags: ['DevOps', 'CI/CD', 'security'],
    },
    {
      id: 6,
      title: 'Breaking Into Cybersecurity: A Beginner\'s Roadmap',
      excerpt: 'Your complete guide to starting a career in cybersecurity, from foundational skills to landing your first job.',
      category: 'Tutorials',
      author: 'Youssef Benani',
      authorRole: 'Security Researcher',
      date: '2025-10-25',
      readTime: 10,
      image: '🔐',
      tags: ['cybersecurity', 'career', 'beginners'],
    },
    {
      id: 7,
      title: 'Upepo Network Reaches 30,000 Members Milestone',
      excerpt: 'Celebrating our growing community and the incredible achievements of our members across 50+ countries.',
      category: 'News',
      author: 'Admin Team',
      authorRole: 'Upepo Network',
      date: '2025-10-20',
      readTime: 4,
      image: '🎉',
      tags: ['milestone', 'community', 'celebration'],
    },
    {
      id: 8,
      title: 'How I Landed 5 Job Offers in 3 Months',
      excerpt: 'Jean-Pierre shares his job search strategy, interview preparation techniques, and negotiation tips.',
      category: 'Success',
      author: 'Jean-Pierre Kamau',
      authorRole: 'Data Science Manager',
      date: '2025-10-15',
      readTime: 9,
      image: '💼',
      tags: ['job search', 'interviews', 'career'],
    },
    {
      id: 9,
      title: 'Introduction to Terraform: Infrastructure as Code',
      excerpt: 'Learn the basics of Terraform and how to manage your cloud infrastructure with code. Includes hands-on examples.',
      category: 'Tutorials',
      author: 'Zainab Abdullahi',
      authorRole: 'Cloud Architect',
      date: '2025-10-10',
      readTime: 14,
      image: '🏗️',
      tags: ['terraform', 'IaC', 'cloud'],
    },
  ];

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-accent-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t.blog.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {t.blog.subtitle}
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

      {/* Featured Post */}
      {selectedCategory === 'All' && filteredPosts.length > 0 && (
        <section className="py-12 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center p-12">
                  <div className="text-9xl">{filteredPosts[0].image}</div>
                </div>
                <div className="p-8 lg:p-12">
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="px-3 py-1 bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 rounded-full text-sm font-semibold">
                      Featured
                    </span>
                    <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-semibold">
                      {filteredPosts[0].category}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    {filteredPosts[0].title}
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                    {filteredPosts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {filteredPosts[0].author}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {filteredPosts[0].authorRole}
                      </p>
                    </div>
                    <div className="text-right text-sm text-gray-600 dark:text-gray-400">
                      <p>{formatDate(filteredPosts[0].date)}</p>
                      <p>{filteredPosts[0].readTime} {t.blog.readTime}</p>
                    </div>
                  </div>
                  <Link href={`/blog/${filteredPosts[0].id}`} className="btn-primary inline-block">
                    {t.blog.readMore} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-gray-600 dark:text-gray-400 text-center">
              Showing {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
              {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(selectedCategory === 'All' ? 1 : 0).map((post) => (
              <article
                key={post.id}
                className="card hover:scale-105 transition-all duration-300 group"
              >
                {/* Image */}
                <div className="bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900 dark:to-accent-900 rounded-lg p-8 mb-4 flex items-center justify-center">
                  <div className="text-7xl group-hover:scale-110 transition-transform">
                    {post.image}
                  </div>
                </div>

                {/* Category Badge */}
                <div className="mb-3">
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <div>
                    <p className="font-semibold">{post.author}</p>
                    <p className="text-xs">{post.authorRole}</p>
                  </div>
                  <div className="text-right">
                    <p>{formatDate(post.date)}</p>
                    <p>{post.readTime} {t.blog.readTime}</p>
                  </div>
                </div>

                {/* Read More Link */}
                <Link
                  href={`/blog/${post.id}`}
                  className="text-primary-600 dark:text-primary-400 font-semibold hover:underline flex items-center space-x-1"
                >
                  <span>{t.blog.readMore}</span>
                  <span>→</span>
                </Link>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                No posts found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Try selecting a different category
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-accent-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Never Miss an Update
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest tutorials, success stories, and community news.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-xl">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
