import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Star, MessageCircle, Video, Calendar, Target } from 'lucide-react';

const CoachingPage = () => {
  const testimonials = [
    {
      name: "CHRIS",
      title: "Coaching Client",
      quote: "Zack has helped me achieve skills I never thought possible. He makes training engaging and sustainable."
    },
    {
      name: "JIM B.",
      age: 68,
      quote: "At my age, I needed someone who understood my body and its history. Zack's personalized approach has been life-changing."
    },
    {
      name: "MATT C.",
      age: 35,
      quote: "After years of CrossFit injuries, I finally found someone who could help me rebuild properly."
    }
  ];

  const checklistItems = [
    "You've hit a plateau and can't seem to break through",
    "Past trainers didn't understand your unique needs",
    "You want to learn advanced skills like handstands or muscle-ups",
    "You're worried about burning out or getting injured again",
    "DIY programs haven't given you the results you wanted",
    "You're dealing with ongoing pain or restrictions",
    "You feel like something's missing from your training"
  ];

  const outcomes = [
    "Moving pain-free in your daily life",
    "Building impressive handstands and balance skills",
    "Developing advanced movements like muscle-ups",
    "Overcoming years of tightness and restriction",
    "Learning to train sustainably for decades"
  ];

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Move the way you want, for as long as you want.
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Regain mobility, get out of pain, and build the skills you've always wanted.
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

      {/* Problem Section 1 */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-white/90 text-lg leading-relaxed">
                You've been training your whole life: CrossFit, lifting, sports. But now you're feeling beat up and sore more often than not.
              </p>
              <p className="text-white/90 text-lg leading-relaxed">
                Injuries linger. Your body doesn't bounce back like it used to. You hesitate before movements you used to do without thinking.
              </p>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-start gap-3">
                  <span className="text-[#bfa37c]">•</span>
                  You train like you're already injured
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#bfa37c]">•</span>
                  Trying to fix one thing creates new problems
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#bfa37c]">•</span>
                  You're not sure if it's getting better or worse
                </li>
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1576094168768-4078c686a1c5?w=600&q=80"
                alt="Athletic movement"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Transition Statement */}
      <section className="py-16 bg-[#f5f0e8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-2xl sm:text-3xl font-bold text-[#0d2930]">
            The way you trained at 20 wasn't sustainable. You just had the buffer to get away with it.
          </p>
        </div>
      </section>

      {/* Tried Everything Section */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2930] mb-12 text-center">
            You've tried everything to feel good in your body again. But nothing has worked the way you hoped.
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="text-4xl font-bold text-[#bfa37c] mb-4">1</div>
              <h3 className="text-xl font-bold text-[#0d2930] mb-4">You tried to fix it yourself.</h3>
              <p className="text-[#3a4a4f] leading-relaxed">
                Stretching, foam rolling, following online programs. But generic advice doesn't address your specific issues, and without feedback, you're just guessing.
              </p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="text-4xl font-bold text-[#bfa37c] mb-4">2</div>
              <h3 className="text-xl font-bold text-[#0d2930] mb-4">You hired a coach.</h3>
              <p className="text-[#3a4a4f] leading-relaxed">
                But they didn't understand your goals or your body's history. Traditional in-person models don't work when you value autonomy and need someone who sees the bigger picture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Gap */}
      <section className="py-16 bg-[#0d2930]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl sm:text-2xl text-white/90 leading-relaxed">
            Right now, you're stuck in the gap: <span className="text-[#bfa37c] font-semibold">too experienced for beginner programs</span>, but too frustrated with pain or plateaus to keep doing what you're doing.
          </p>
        </div>
      </section>

      {/* Coach's Story */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                How do I know? I've been there.
              </h2>
              <div className="space-y-4 text-white/80 text-lg leading-relaxed">
                <p>
                  For years, I trained like my body was invincible. CrossFit, heavy lifting, pushing through pain. Until I couldn't anymore.
                </p>
                <p>
                  Nerve pain, chronic tightness, injuries that wouldn't heal. Foam rolling and "mobility work" didn't help. Neither did pushing through it.
                </p>
                <p>
                  The breakthrough came when I started training with intentionality—focusing on movement quality, not just intensity. That changed everything.
                </p>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1609726866022-1ce719b4727b?w=600&q=80"
                alt="Coach journey"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Beliefs */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-white/80 text-lg leading-relaxed">
                I'm not here because I'm naturally talented. I'm here because I earned every result the hard way. And I coach because I know what it's like to feel stuck.
              </p>
              <p className="text-white font-semibold text-xl">Here's what I believe about training:</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4 text-white/90">
                <Check className="w-6 h-6 text-[#bfa37c] flex-shrink-0 mt-1" />
                <span className="text-lg">You don't need to move perfectly</span>
              </div>
              <div className="flex items-start gap-4 text-white/90">
                <Check className="w-6 h-6 text-[#bfa37c] flex-shrink-0 mt-1" />
                <span className="text-lg">You don't need to be flexible already</span>
              </div>
              <div className="flex items-start gap-4 text-white/90">
                <Check className="w-6 h-6 text-[#bfa37c] flex-shrink-0 mt-1" />
                <span className="text-lg">You just need to show up willing to work and open to doing things differently</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introducing Coaching */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2930] text-center mb-4">
            Introducing: Sunpreet Singh Coaching
          </h2>
          <p className="text-xl text-[#3a4a4f] text-center max-w-3xl mx-auto mb-12">
            Fully personalized strength and mobility coaching for recovering PR chasers who want to train for the next 30 years, not the next 30 days.
          </p>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-[#3a4a4f] text-lg leading-relaxed">
                This is 1-on-1 coaching directly from me—someone who's rebuilt his own body from the ground up. No templates. No cookie-cutter programs. Just a custom plan built around your movement, your goals, and your life.
              </p>
              <p className="text-[#3a4a4f] text-lg leading-relaxed">
                My style is methodical, steady, and pace-driven. I'm not here to push you into the ground. I'm here to build you up—so you can enjoy training and stay strong for decades.
              </p>
              <Link
                to="/coaching#apply"
                className="inline-flex items-center px-8 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300"
              >
                APPLY FOR COACHING
              </Link>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=600&q=80"
                alt="Coaching"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* This is For You If */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-[#0d2930] mb-6">This coaching is for you if:</h3>
              <div className="space-y-4">
                {checklistItems.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-1" />
                    <span className="text-[#3a4a4f]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80"
                alt="Advanced skills"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Promise Section */}
      <section className="py-20 bg-gradient-to-br from-[#8b6f4a] to-[#bfa37c]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            You're not just trying to "get back to where you were."
          </h2>
          <p className="text-2xl text-white/90">
            You want to move better than ever.
          </p>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-white/90 text-lg leading-relaxed">
                Most people come to me because they want to get out of pain, get more mobile, or acquire a new skill.
              </p>
              <p className="text-white/90 text-lg leading-relaxed">
                But they stay because they start to realize something even more powerful:
              </p>
              <p className="text-[#bfa37c] text-2xl font-bold">
                You can trust your body again.
              </p>
              <p className="text-white/80 text-lg leading-relaxed">
                That confidence—knowing your body will do what you ask of it—that's what changes everything.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80"
                alt="Trust your body"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What Coaching Provides */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2930] text-center mb-12">
            This coaching gives you a completely different level of support
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-lg text-center">
              <Target className="w-12 h-12 text-[#bfa37c] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#0d2930] mb-3">100% Custom Plan</h3>
              <p className="text-[#3a4a4f]">A program built specifically for your body, goals, and limitations—guaranteed to work.</p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-lg text-center">
              <MessageCircle className="w-12 h-12 text-[#bfa37c] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#0d2930] mb-3">Personalized Guidance</h3>
              <p className="text-[#3a4a4f]">Detailed feedback on your form, progress, and any questions you have along the way.</p>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-lg text-center">
              <Calendar className="w-12 h-12 text-[#bfa37c] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#0d2930] mb-3">Big Picture Partner</h3>
              <p className="text-[#3a4a4f]">Someone who sees the forest for the trees and guides you toward long-term success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <blockquote className="text-2xl text-white italic mb-6">
                "{testimonials[0].quote}"
              </blockquote>
              <p className="text-[#bfa37c] font-bold">{testimonials[0].name}</p>
              <p className="text-white/60 text-sm">{testimonials[0].title}</p>
              <Link
                to="/contact"
                className="inline-flex items-center mt-8 px-8 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300"
              >
                APPLY FOR COACHING
              </Link>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?w=600&q=80"
                alt="Rings training"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2930] text-center mb-12">
            What do we actually do?
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#bfa37c] flex items-center justify-center text-[#0d2930] font-bold flex-shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-[#0d2930] mb-2">Initial Zoom Call</h4>
                  <p className="text-[#3a4a4f]">We discuss your goals, history, and current situation to understand where you're starting from.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#bfa37c] flex items-center justify-center text-[#0d2930] font-bold flex-shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-[#0d2930] mb-2">Movement Assessment</h4>
                  <p className="text-[#3a4a4f]">I analyze your movement to identify Point A and map out the path to Point Z.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#bfa37c] flex items-center justify-center text-[#0d2930] font-bold flex-shrink-0">3</div>
                <div>
                  <h4 className="font-bold text-[#0d2930] mb-2">Custom 4-Week Plan</h4>
                  <p className="text-[#3a4a4f]">You receive your program through the TrueCoach app—complete with demo videos, cues, and space for feedback.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#bfa37c] flex items-center justify-center text-[#0d2930] font-bold flex-shrink-0">4</div>
                <div>
                  <h4 className="font-bold text-[#0d2930] mb-2">Ongoing Evolution</h4>
                  <p className="text-[#3a4a4f]">Your program evolves based on your progress and feedback. This is a collaboration, not a one-way street.</p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80"
                alt="TrueCoach app"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Coaching Section */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Can a Coach Really Teach You Through Video?
              </h2>
              <p className="text-white/80 text-lg leading-relaxed">
                Yes. And often it works better. Through video, I can pause, slow down, and analyze details that are impossible to catch in real-time.
              </p>
              <p className="text-white/80 text-lg leading-relaxed">
                You get precise, replayable cues—not just verbal instructions that fade from memory.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=600&q=80"
                alt="Video coaching"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* More Testimonials */}
      <section className="py-20 bg-gradient-to-br from-[#8b6f4a] to-[#bfa37c]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-2xl text-white italic mb-6">
            "Zack has a unique ability to put movement into words. His instructions are clear and actionable—something I've rarely found in other trainers."
          </blockquote>
          <p className="text-white font-bold">JAMES, AGE 45</p>
        </div>
      </section>

      {/* Results */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2930] text-center mb-12">
            What Clients Achieve Through Targeted, Intentional Training
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              {outcomes.map((outcome, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-[#bfa37c] flex-shrink-0 mt-1" />
                  <span className="text-[#3a4a4f] text-lg">{outcome}</span>
                </div>
              ))}
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80"
                alt="Client results"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="apply" className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-4">
            Ready to Train for the Next 30 Years?
          </h2>
          <p className="text-white/70 text-center mb-12 max-w-2xl mx-auto">
            This is for experienced individuals who want to move well for decades—not just days.
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-[#0c262d] rounded-lg p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">3 Month Plan</h3>
              <p className="text-4xl font-bold text-[#bfa37c] mb-6">$1,200</p>
              <ul className="space-y-3 text-white/80 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                  <span>Custom programming</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                  <span>Weekly check-ins</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                  <span>Program updates</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                  <span>Custom demo videos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                  <span>TrueCoach app access</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="block w-full text-center px-6 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold rounded hover:bg-[#d4b88f] transition-all duration-300"
              >
                APPLY NOW
              </Link>
            </div>
            <div className="bg-[#0c262d] rounded-lg p-8 border-2 border-[#bfa37c]">
              <div className="text-[#bfa37c] text-sm font-bold mb-2">BEST VALUE</div>
              <h3 className="text-2xl font-bold text-white mb-2">6 Month Plan</h3>
              <p className="text-4xl font-bold text-[#bfa37c] mb-6">$2,000</p>
              <ul className="space-y-3 text-white/80 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                  <span>Everything in 3-month plan</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                  <span>Face-to-face Zoom check-ins</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                  <span>Priority message response</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                  <span>$200 savings</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="block w-full text-center px-6 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold rounded hover:bg-[#d4b88f] transition-all duration-300"
              >
                APPLY NOW
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Your Results Are Guaranteed
              </h2>
              <p className="text-white/80 text-lg leading-relaxed">
                I know coaching is an investment. That's why I make this promise: If you complete 90% of your workouts for 3 months and don't see progress, I'll refund you.
              </p>
              <p className="text-white/80 text-lg leading-relaxed">
                The 90% completion isn't about perfection—it's about showing up and following the plan. If you do that and don't improve, you get your money back. Simple.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80"
                alt="Results guaranteed"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-[#8b6f4a] to-[#bfa37c]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            To get different results, you need a different approach.
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Don't waste more time guessing. Build the skills and confidence to move freely for decades.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-10 py-5 bg-[#0d2930] text-white font-bold text-lg tracking-wide rounded hover:bg-[#1a3d45] transition-all duration-300 transform hover:scale-105"
          >
            APPLY FOR COACHING
          </Link>
        </div>
      </section>
    </main>
  );
};

export default CoachingPage;
