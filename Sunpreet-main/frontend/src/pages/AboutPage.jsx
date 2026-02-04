import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const AboutPage = () => {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Build a Body That Moves How You Want It To
            </h1>
            <p className="text-2xl text-[#bfa37c] font-semibold mb-8">
              For the Rest of Your Life
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300"
            >
              APPLY FOR COACHING
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0d2930] leading-tight">
                Most people train hard. Fewer train well.
              </h2>
            </div>
            <div className="space-y-6 text-[#3a4a4f] text-lg leading-relaxed">
              <p>
                You've worked hard. You've put in the hours. But something still doesn't feel right. Maybe you're dealing with nagging injuries. Maybe you've hit a plateau you can't seem to break through.
              </p>
              <p>
                Maybe you're starting to wonder if your body can still do the things you want it to—whether that's nailing a handstand, getting your splits, or just moving without stiffness and pain.
              </p>
              <p className="font-semibold text-[#0d2930]">
                I know because I've been there.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CrossFit Era Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2930]">
                For years, CrossFit was my world.
              </h2>
              <div className="space-y-4 text-[#3a4a4f] text-lg leading-relaxed">
                <p>
                  I trained hard—sometimes twice a day. I competed. I chased PRs and pushed through pain because I thought that's what progress looked like.
                </p>
                <p>
                  I could overhead squat 300 lbs. I could string together muscle-ups. On paper, I was fit.
                </p>
                <p>
                  But underneath, I was accumulating debt. Nerve pain in my arms. Chronic tightness. Injuries that wouldn't fully heal. By my early 30s, I started wondering if maybe my best training days were behind me.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80"
                alt="CrossFit training"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Realization Section */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80"
                alt="Movement freedom"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2930] leading-tight">
                That's when I realized: Moving better mattered more than lifting heavier.
              </h2>
              <div className="space-y-4 text-[#3a4a4f] text-lg leading-relaxed">
                <p>
                  I stopped treating strength, mobility, and skill as separate disciplines. Instead, I started blending them—intentionally—in a way that worked for my body.
                </p>
                <p>
                  Slowly, I rebuilt. I learned how to train hard and smart. I started doing things I never thought I could: handstands, muscle-ups, full splits—all without pain.
                </p>
              </div>
              <div className="pt-4">
                <p className="text-[#0d2930] font-semibold mb-4">Now, at 40:</p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#bfa37c]" />
                    <span className="text-[#3a4a4f]">My movement quality and body control are better than ever</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#bfa37c]" />
                    <span className="text-[#3a4a4f]">I can do everything I want without pain</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#bfa37c]" />
                    <span className="text-[#3a4a4f]">I can do stuff I couldn't do in my 20s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">
            Now, I help other motivated athletes find that same movement freedom.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/coaching"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300"
            >
              EXPLORE 1:1 COACHING
            </Link>
            <Link
              to="/training-app"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold text-sm tracking-wide rounded hover:bg-white/10 transition-all duration-300"
            >
              EXPLORE THE APP
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-gradient-to-br from-[#8b6f4a] to-[#bfa37c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">
            The Philosophy Behind Sunpreet Singh Coaching
          </h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6 text-white/90 text-lg leading-relaxed">
              <p>
                Training well is a process—not just reps and sets. After coaching 200+ athletes, here's what I've learned:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-1 flex-shrink-0" />
                  <span>There's no single "right" way to train</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-1 flex-shrink-0" />
                  <span>Strict, scientific programs work for very few people</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-1 flex-shrink-0" />
                  <span>You need structure AND adaptability</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-1 flex-shrink-0" />
                  <span>Confidence and intensity are earned through challenges</span>
                </li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
              <blockquote className="text-2xl text-white font-semibold italic mb-6">
                "My goal is not to force you into someone else's system. It's to give you the tools to build your own."
              </blockquote>
              <p className="text-white/80">
                When you understand why you're doing something, you're more engaged, more consistent, and you get better results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who I Work With */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80"
                alt="Training group"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-[#0d2930] mb-4">Who I Work With</h3>
                <p className="text-[#3a4a4f] text-lg leading-relaxed mb-4">
                  I've coached ultra runners, Olympic sailors, CrossFit athletes, martial artists, and everyday people who just want to feel good in their bodies. What they all have in common:
                </p>
                <ul className="space-y-2 text-[#3a4a4f]">
                  <li>• They want to unlock a new skill</li>
                  <li>• They're rehabbing from injury</li>
                  <li>• They want sustainable training that lasts</li>
                  <li>• They're frustrated with how things have been going</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#0d2930] mb-4">Why It Matters</h3>
                <p className="text-[#3a4a4f] text-lg leading-relaxed">
                  You don't have to choose between strength and flexibility. With the right approach, you can have both—plus longevity. That means:
                </p>
                <ul className="space-y-2 text-[#3a4a4f] mt-4">
                  <li>• Moving without hesitation or pain</li>
                  <li>• Learning new skills like handstands, muscle-ups, and more</li>
                  <li>• A body that does what you ask of it</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-[#0d2930]/90"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Move Better?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Stop training in ways that don't serve you. Start seeing the consistent progress you deserve. Let's work together.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-10 py-5 bg-[#bfa37c] text-[#0d2930] font-bold text-lg tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300 transform hover:scale-105"
          >
            APPLY FOR COACHING
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
