import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "5 Mobility Drills You Should Do Every Day",
      excerpt: "Simple movements that take just 10 minutes but can transform how you feel in your body.",
      date: "January 15, 2025",
      readTime: "5 min read",
      category: "Mobility",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80"
    },
    {
      id: 2,
      title: "Why Your Handstand Isn't Progressing",
      excerpt: "The three most common mistakes that keep you stuck at the wall—and how to fix them.",
      date: "January 10, 2025",
      readTime: "7 min read",
      category: "Skills",
      image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80"
    },
    {
      id: 3,
      title: "Training After 40: What Actually Works",
      excerpt: "How to adapt your training as you age without sacrificing strength or skills.",
      date: "January 5, 2025",
      readTime: "8 min read",
      category: "Training",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80"
    },
    {
      id: 4,
      title: "The Case for Slow Training",
      excerpt: "Why slowing down your reps might be the key to breaking through plateaus.",
      date: "December 28, 2024",
      readTime: "6 min read",
      category: "Training",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80"
    },
    {
      id: 5,
      title: "Hip Mobility: A Complete Guide",
      excerpt: "Everything you need to know about unlocking tight hips and improving your squat.",
      date: "December 20, 2024",
      readTime: "10 min read",
      category: "Mobility",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=600&q=80"
    },
    {
      id: 6,
      title: "Building Your First Muscle Up",
      excerpt: "A step-by-step progression from pull-ups to your first muscle up.",
      date: "December 15, 2024",
      readTime: "9 min read",
      category: "Skills",
      image: "https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?w=600&q=80"
    }
  ];

  const categories = ["All", "Mobility", "Skills", "Training"];

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Blog
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Insights on mobility, strength, and moving better for life.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-[#f5f0e8] border-b border-[#0d2930]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  category === 'All'
                    ? 'bg-[#0d2930] text-white'
                    : 'bg-white text-[#0d2930] hover:bg-[#0d2930] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="px-3 py-1 bg-[#bfa37c]/20 text-[#8b6f4a] text-xs font-semibold rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#0d2930] mb-3 group-hover:text-[#bfa37c] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-[#3a4a4f] mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-[#3a4a4f]/70">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#0d2930] text-[#0d2930] font-semibold rounded-lg hover:bg-[#0d2930] hover:text-white transition-all duration-300">
              Load More Posts
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Get Movement Tips In Your Inbox
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Join 5,000+ people who receive weekly tips on mobility, strength, and moving better.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg outline-none focus:ring-2 focus:ring-[#bfa37c]"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold rounded-lg hover:bg-[#d4b88f] transition-all duration-300"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default BlogPage;
