'use client';

import { useLanguage } from '@/lib/language-context';
import { useState } from 'react';

export default function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    interests: [] as string[],
    experienceLevel: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        interests: [],
        experienceLevel: '',
      });
      setSubmitSuccess(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleInterestToggle = (interest: string) => {
    setFormData({
      ...formData,
      interests: formData.interests.includes(interest)
        ? formData.interests.filter(i => i !== interest)
        : [...formData.interests, interest],
    });
  };

  const interests = [
    { id: 'cloud', label: 'Cloud Computing', icon: '☁️' },
    { id: 'devops', label: 'DevOps', icon: '⚙️' },
    { id: 'security', label: 'Cybersecurity', icon: '🔐' },
    { id: 'data', label: 'Data Science', icon: '📊' },
    { id: 'web', label: 'Web Development', icon: '🌐' },
    { id: 'mobile', label: 'Mobile Development', icon: '📱' },
    { id: 'ai', label: 'AI/ML', icon: '🤖' },
    { id: 'blockchain', label: 'Blockchain', icon: '⛓️' },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-accent-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t.contact.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                {t.nav.joinUs}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Fill out the form below and we'll get back to you within 24 hours. Let's build something amazing together!
              </p>

              {submitSuccess && (
                <div className="bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-200 px-6 py-4 rounded-lg mb-6 animate-slide-down">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">✅</span>
                    <span className="font-semibold">Message sent successfully! We'll be in touch soon.</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {t.contact.name} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-all"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {t.contact.email} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Experience Level */}
                <div>
                  <label htmlFor="experienceLevel" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Experience Level *
                  </label>
                  <select
                    id="experienceLevel"
                    name="experienceLevel"
                    required
                    value={formData.experienceLevel}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-all"
                  >
                    <option value="">Select your level</option>
                    <option value="beginner">Beginner - Just starting out</option>
                    <option value="intermediate">Intermediate - 1-3 years experience</option>
                    <option value="advanced">Advanced - 3-5 years experience</option>
                    <option value="expert">Expert - 5+ years experience</option>
                  </select>
                </div>

                {/* Interests */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Areas of Interest
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {interests.map((interest) => (
                      <button
                        key={interest.id}
                        type="button"
                        onClick={() => handleInterestToggle(interest.id)}
                        className={`flex items-center space-x-2 px-4 py-3 rounded-lg border-2 transition-all ${
                          formData.interests.includes(interest.id)
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                            : 'border-gray-300 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700'
                        }`}
                      >
                        <span className="text-xl">{interest.icon}</span>
                        <span className="text-sm font-medium">{interest.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {t.contact.subject} *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-all"
                    placeholder="How can we help you?"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {t.contact.message} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-all resize-none"
                    placeholder="Tell us more about yourself and what you're looking for..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full btn-primary py-4 text-lg ${
                    isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center space-x-2">
                      <span className="animate-spin">⏳</span>
                      <span>Sending...</span>
                    </span>
                  ) : (
                    t.contact.send + ' →'
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info & Social */}
            <div>
              <div className="card mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  {t.contact.or}
                </h3>
                
                <div className="space-y-4 mb-8">
                  <a
                    href="mailto:hello@upeponetwork.com"
                    className="flex items-center space-x-3 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <span className="text-2xl">📧</span>
                    <span className="font-medium">hello@upeponetwork.com</span>
                  </a>
                  
                  <a
                    href="tel:+254712345678"
                    className="flex items-center space-x-3 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <span className="text-2xl">📱</span>
                    <span className="font-medium">+254 712 345 678</span>
                  </a>
                  
                  <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                    <span className="text-2xl">📍</span>
                    <span className="font-medium">Nairobi, Kenya</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    {t.contact.followUs}
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <a href="#" className="flex items-center space-x-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors">
                      <span className="text-2xl">💬</span>
                      <span className="font-medium">Discord</span>
                    </a>
                    <a href="#" className="flex items-center space-x-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors">
                      <span className="text-2xl">💼</span>
                      <span className="font-medium">LinkedIn</span>
                    </a>
                    <a href="#" className="flex items-center space-x-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors">
                      <span className="text-2xl">🐦</span>
                      <span className="font-medium">Twitter</span>
                    </a>
                    <a href="#" className="flex items-center space-x-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors">
                      <span className="text-2xl">💻</span>
                      <span className="font-medium">GitHub</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="card bg-gradient-to-br from-primary-600 to-accent-500 text-white">
                <h3 className="text-2xl font-bold mb-6">Join Our Growing Community</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-4xl font-bold mb-1">30K+</div>
                    <div className="text-white/80">Members</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-1">500+</div>
                    <div className="text-white/80">Mentors</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-1">50+</div>
                    <div className="text-white/80">Countries</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-1">24/7</div>
                    <div className="text-white/80">Active</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Everything you need to know about joining Upepo Network</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                question: 'Is Upepo Network free to join?',
                answer: 'Yes! Upepo Network is completely free. We believe in accessible tech education and community for everyone.',
              },
              {
                question: 'Do I need experience to join?',
                answer: 'Not at all! We welcome everyone from complete beginners to senior professionals. Our community is built on learning together.',
              },
              {
                question: 'Which platforms should I join?',
                answer: 'You can join any or all of our platforms - Discord, Slack, WhatsApp, Telegram, and LinkedIn. Each has its own vibe and purpose.',
              },
              {
                question: 'How can I become a mentor?',
                answer: 'Fill out the contact form expressing your interest in mentoring. We\'ll review your profile and get back to you with next steps.',
              },
              {
                question: 'Are there in-person events?',
                answer: 'Yes! We have local chapters in multiple African cities hosting regular meetups, workshops, and bootcamps.',
              },
              {
                question: 'Can I host an event or workshop?',
                answer: 'Absolutely! We encourage community members to share their expertise. Reach out through the contact form with your event idea.',
              },
            ].map((faq, index) => (
              <div key={index} className="card">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
