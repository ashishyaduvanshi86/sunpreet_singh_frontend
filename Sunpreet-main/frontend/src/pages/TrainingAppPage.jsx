import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Smartphone, PlayCircle, BarChart3, Apple, Play } from 'lucide-react';

// App Store Links
const APP_STORE_URL = "https://apps.apple.com/app/trybe-training/id1447749298";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.trybe.training";

const TrainingAppPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "Is the app really free?",
      answer: "Yes! The Movement Freedom App is completely free to download and start using. You'll have access to free mobility programs and single sessions to get you moving better right away."
    },
    {
      question: "Do I need a lot of equipment?",
      answer: "No. Most programs require minimal to no equipment. Some advanced programs may use basic items like resistance bands or yoga blocks, but you can start with nothing but your body."
    },
    {
      question: "How is this different from YouTube videos?",
      answer: "The app provides structured progressions—not random drills. Each program builds on the previous session, tracks your progress, and guides you step-by-step toward your goals."
    },
    {
      question: "What if I'm a complete beginner?",
      answer: "Perfect! The app includes beginner-friendly programs that start from the basics. You don't need any prior experience with mobility or handstand training."
    },
    {
      question: "Can I use this alongside my regular training?",
      answer: "Absolutely. Many users integrate the mobility work as a warm-up or cool-down. The programs are designed to complement your existing routine."
    }
  ];

  const problems = [
    { title: "Random drills = random results", description: "Without structure, you're just hoping something sticks." },
    { title: "Too much at once", description: "Information overload without a clear path forward." },
    { title: "No feedback loop", description: "You don't know if you're doing it right or making progress." }
  ];

  const steps = [
    {
      number: "1",
      title: "CHOOSE YOUR PROGRAM",
      description: "Pick from mobility programs, handstand training, or single sessions based on your goals."
    },
    {
      number: "2",
      title: "FOLLOW THE PROGRESSIONS",
      description: "Each session builds on the last with clear video tutorials and cues for every movement."
    },
    {
      number: "3",
      title: "TRACK YOUR WINS IN THE APP",
      description: "Log your sessions, track your progress, and see how far you've come."
    }
  ];

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-[#0d2930]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0d2930] via-[#1a3d45] to-[#0d2930]"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Finally Move with Freedom
              </h1>
              <p className="text-xl text-white/80 mb-8">
                Download the free Movement Freedom App for step-by-step mobility and handstand training. Move pain-free and build lasting body control.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  App Store
                </a>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-gray-100 transition-all duration-300"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                  Google Play
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="bg-[#0c262d] rounded-3xl p-4 shadow-2xl max-w-sm mx-auto">
                <div className="bg-[#1a3d45] rounded-2xl p-6">
                  <h3 className="text-white font-bold mb-4">EXPLORE</h3>
                  <div className="space-y-3">
                    <div className="bg-[#0d2930] rounded-lg p-3 flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#bfa37c]/20 rounded-lg"></div>
                      <span className="text-white/80 text-sm">Free Stuff</span>
                    </div>
                    <div className="bg-[#0d2930] rounded-lg p-3 flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#bfa37c]/20 rounded-lg"></div>
                      <span className="text-white/80 text-sm">Mobility Programs</span>
                    </div>
                    <div className="bg-[#0d2930] rounded-lg p-3 flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#bfa37c]/20 rounded-lg"></div>
                      <span className="text-white/80 text-sm">Single Mobility Sessions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">
                Why You're Not Making the Progress You Want
              </h2>
              <div className="space-y-4 text-white/80 text-lg leading-relaxed">
                <p>
                  You've tried stretches you saw on YouTube. You've pieced together tips from social media. You've bought programs that promised fast results.
                </p>
                <p>
                  But despite all your effort, your mobility, handstand balance, or split depth isn't where you want it to be.
                </p>
                <p className="text-[#bfa37c] font-semibold">
                  Your body still feels stiff and restricted.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              {problems.map((problem, index) => (
                <div key={index} className="bg-[#0c262d] rounded-lg p-6 border border-white/10">
                  <h3 className="text-white font-bold mb-2">{problem.title}</h3>
                  <p className="text-white/60">{problem.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solution Intro */}
      <section className="relative py-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-[#0d2930]/80"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to stop wasting your time on random drills?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            The Movement Freedom App gives you the tools to build strength and mobility step by step.
          </p>
        </div>
      </section>

      {/* App Benefits */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-white/80 text-lg leading-relaxed">
                This is the method I've developed through years of rebuilding my own body and coaching hundreds of people just like you.
              </p>
              <p className="text-white/80 text-lg leading-relaxed">
                And it works for anyone—regardless of age, past injuries, or current ability level.
              </p>
              <p className="text-[#bfa37c] font-semibold text-xl">
                These are the exact drills and sequences I use myself and with my 1:1 clients!
              </p>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-1" />
                  <span>Detailed video breakdowns for every movement</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-1" />
                  <span>Progressive programs that build week over week</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-1" />
                  <span>Trusted by thousands of users worldwide</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0c262d] rounded-xl p-4">
                <div className="aspect-video bg-[#1a3d45] rounded-lg mb-3"></div>
                <p className="text-white/60 text-sm">iPhone App</p>
              </div>
              <div className="bg-[#0c262d] rounded-xl p-4">
                <div className="aspect-video bg-[#1a3d45] rounded-lg mb-3"></div>
                <p className="text-white/60 text-sm">iPad App</p>
              </div>
              <div className="col-span-2 bg-[#0c262d] rounded-xl p-4">
                <div className="aspect-video bg-[#1a3d45] rounded-lg mb-3"></div>
                <p className="text-white/60 text-sm">Web Access</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step System */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2930] text-center mb-12">
            The 3-Step Movement Freedom System
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#bfa37c] flex items-center justify-center text-[#0d2930] text-2xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-[#0d2930] mb-3">{step.title}</h3>
                <p className="text-[#3a4a4f]">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold text-sm tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                App Store
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#0d2930] text-white font-semibold text-sm tracking-wide rounded hover:bg-[#1a3d45] transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                Google Play
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
            What You Get Inside the App
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-[#0c262d] rounded-3xl p-6 max-w-sm mx-auto">
              <div className="bg-[#1a3d45] rounded-2xl p-4 mb-4">
                <div className="aspect-video bg-[#0d2930] rounded-lg flex items-center justify-center">
                  <PlayCircle className="w-12 h-12 text-[#bfa37c]" />
                </div>
                <p className="text-white font-semibold mt-3">Cat/Cow Exercise</p>
                <p className="text-white/60 text-sm">Follow along with clear instructions</p>
              </div>
              <div className="space-y-2">
                <div className="bg-[#0d2930] rounded-lg p-3">
                  <p className="text-white/80 text-sm">Straddle Press - Beginner (4 Weeks)</p>
                </div>
                <div className="bg-[#0d2930] rounded-lg p-3">
                  <p className="text-white/80 text-sm">Straddle Press - Sore Wrists (4 Weeks)</p>
                </div>
                <div className="bg-[#0d2930] rounded-lg p-3">
                  <p className="text-white/80 text-sm">Pike Press to Handstand (6 Weeks)</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Smartphone className="w-8 h-8 text-[#bfa37c] flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold mb-2">Mobility Programs</h3>
                  <p className="text-white/70">Full programs for hips, shoulders, spine, and more—each designed to progressively improve your range.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <PlayCircle className="w-8 h-8 text-[#bfa37c] flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold mb-2">Handstand Training</h3>
                  <p className="text-white/70">From wall drills to freestanding balance, build your handstand from the ground up.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <BarChart3 className="w-8 h-8 text-[#bfa37c] flex-shrink-0" />
                <div>
                  <h3 className="text-white font-bold mb-2">Progress Tracking</h3>
                  <p className="text-white/70">Log your sessions, track your wins, and see your improvement over time.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
            How Jordan Unlocked His Mobility
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-white/80 text-lg leading-relaxed">
                Jordan came to the app frustrated. Despite years of training, his forward fold was stuck, his hips were tight, and he felt like he was wasting time on random stretches.
              </p>
              <p className="text-white/80 text-lg leading-relaxed">
                After following the structured mobility program for just 8 weeks, he saw major gains in his forward fold, hip mobility, and overall body control.
              </p>
              <div className="bg-[#0c262d] rounded-lg p-6 border border-[#bfa37c]">
                <p className="text-white font-semibold mb-4">Jordan's Results:</p>
                <ul className="space-y-2 text-white/80">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                    <span>Major mobility gains in 8 weeks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                    <span>Improved forward fold depth</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-[#bfa37c] flex-shrink-0 mt-0.5" />
                    <span>Saved months of wasted time</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#0c262d] rounded-lg aspect-square"></div>
              <div className="bg-[#0c262d] rounded-lg aspect-square"></div>
              <div className="bg-[#0c262d] rounded-lg aspect-square"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Creator */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Meet the Creator: Zack Height
              </h2>
              <div className="space-y-4 text-white/80 text-lg leading-relaxed">
                <p>
                  For years, I pushed my body through intense CrossFit training. I chased PRs, competed, and ignored every warning sign my body gave me.
                </p>
                <p>
                  Until I couldn't anymore. Nerve pain, chronic tightness, and injuries that wouldn't heal forced me to completely rebuild how I approach training.
                </p>
                <p>
                  Through that process, I developed a system that blends strength, mobility, and skill—one that actually works for real bodies with real limitations.
                </p>
                <p className="text-[#bfa37c] font-semibold">
                  This app brings the same system that got me here to anyone who wants to move better.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80"
                alt="Zack training"
                className="rounded-lg w-full"
              />
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80"
                alt="Zack coaching"
                className="rounded-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2930] mb-8">
                Movement Freedom App FAQ
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-sm overflow-hidden"
                  >
                    <button
                      className="w-full px-6 py-4 flex items-center justify-between text-left"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <span className="font-semibold text-[#0d2930]">{faq.question}</span>
                      {openFaq === index ? (
                        <ChevronUp className="w-5 h-5 text-[#bfa37c]" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#bfa37c]" />
                      )}
                    </button>
                    {openFaq === index && (
                      <div className="px-6 pb-4 text-[#3a4a4f]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-[#0d2930] rounded-3xl p-4 max-w-xs">
                <div className="bg-[#0c262d] rounded-2xl p-6">
                  <div className="w-16 h-16 bg-[#bfa37c] rounded-xl mx-auto mb-4 flex items-center justify-center">
                    <Smartphone className="w-8 h-8 text-[#0d2930]" />
                  </div>
                  <p className="text-white text-center font-semibold">Movement Freedom App</p>
                  <p className="text-white/60 text-center text-sm mt-1">Available on iOS & Android</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to move better?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Stop piecing together random stretches. Get a real plan—for free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-5 bg-[#bfa37c] text-[#0d2930] font-bold text-lg tracking-wide rounded hover:bg-[#d4b88f] transition-all duration-300 transform hover:scale-105"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              App Store
            </a>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-5 bg-white text-[#0d2930] font-bold text-lg tracking-wide rounded hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              Google Play
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TrainingAppPage;
