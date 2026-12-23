import { Link } from 'react-router-dom';
import {
  ArrowRight, Clock, Layers, Users, CheckSquare, MessageCircle, BarChart2,
  ShieldCheck, Zap, Globe, BedDouble, Coffee, Calendar, MapPin, Smartphone,
  Tablet, Laptop, Upload, ChevronRight, Check,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const HERO_IMG = 'https://images.pexels.com/photos/40268424/pexels-photo-40268424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const RELAX_IMG = 'https://images.pexels.com/photos/11291049/pexels-photo-11291049.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const WORK_IMG = 'https://images.pexels.com/photos/5481234/pexels-photo-5481234.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const TEAM_IMG = 'https://images.pexels.com/photos/4353574/pexels-photo-4353574.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const CAFE_IMG = 'https://images.pexels.com/photos/31039340/pexels-photo-31039340.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const RESORT_IMG = 'https://images.pexels.com/photos/8414420/pexels-photo-8414420.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const BEACH_SUNSET_IMG = 'https://images.pexels.com/photos/11398739/pexels-photo-11398739.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

function OrangeLine() {
  return <div className="mt-5 mb-6 w-10 h-1 rounded-full bg-gradient-to-r from-[#FF5C1A] to-[#FFCB01]" />;
}

export default function Home() {
  return (
    <>
      <Seo
        title="MinchiHQ | Business. Refreshed."
        description="A different way to manage your business in Sri Lanka — without adding to your workload. Your business headquarters, in your pocket."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'MinchiHQ | Business. Refreshed.',
            '/',
            'A different way to manage your business in Sri Lanka — without adding to your workload. Your business headquarters, in your pocket.'
          ),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="Tropical beachfront resort at sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-24 lg:py-32">
          <div className="max-w-xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-500">Your Business. Digital Headquarters.</span>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.0] tracking-tighter text-navy-800">
                You built<br />a business.
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tighter gradient-brand-text">
                You shouldn't<br />have to carry<br />it all.
              </h2>
            </Reveal>
            <OrangeLine />
            <Reveal delay={3}>
              <p className="text-base font-semibold text-navy-800">Your Business. Digital Headquarters.</p>
              <p className="mt-2 text-navy-500 text-base leading-relaxed max-w-sm">
                A different way to manage your business in Sri Lanka — without adding to your workload.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/how-it-works"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-200 bg-white/80 px-7 py-4 text-sm font-semibold text-navy-800 backdrop-blur transition-all duration-300 hover:bg-white hover:gap-3"
                >
                  How It Works
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={4}>
              <p className="mt-8 text-xs font-bold tracking-[0.2em] uppercase text-navy-400">Business. Refreshed.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== REMEMBER WHY YOU STARTED ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Reveal>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl gradient-brand mb-4">
                  <img src="/Minchi_Logo.png" alt="" className="h-6 w-6 object-contain brightness-0 invert" aria-hidden />
                </div>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tighter text-navy-800">
                  Remember<br />why you started.
                </h2>
              </Reveal>
              <OrangeLine />
              <Reveal delay={2}>
                <p className="text-navy-700 font-medium mb-3">Perhaps you wanted to build something of your own.</p>
                <p className="text-navy-500 text-sm leading-relaxed mb-4">
                  Perhaps you wanted to create a better life for your family, invest in a place you love, build something meaningful, or create opportunities for others.
                </p>
                <p className="text-navy-500 text-sm leading-relaxed mb-4">You imagined the possibilities.</p>
                <p className="text-navy-500 text-sm leading-relaxed mb-6">
                  But somewhere along the way, the business began asking for more and more of your time.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <ul className="space-y-3 mb-8">
                  {[
                    { icon: Clock, label: 'More decisions.' },
                    { icon: Layers, label: 'More responsibilities.' },
                    { icon: MessageCircle, label: 'More questions.' },
                    { icon: CheckSquare, label: 'More things to check.' },
                  ].map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-3 text-navy-700 font-medium">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-navy-100 bg-navy-50">
                        <Icon className="h-4 w-4 text-navy-600" />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={4}>
                <div className="border-l-4 border-[#FF5C1A] pl-5 py-1">
                  <p className="font-display text-lg font-bold text-navy-800 leading-snug">
                    A successful business should create possibilities for your life,{' '}
                    <span className="gradient-brand-text">not consume all of it.</span>
                  </p>
                </div>
              </Reveal>
            </div>
            <Reveal delay={2} className="relative">
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-[0_32px_80px_-20px_rgba(21,22,42,0.25)]">
                <img src={RELAX_IMG} alt="Person relaxing in a hammock at the beach" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-800/40 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-brand-yellow opacity-10 blur-2xl" aria-hidden />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== THE REALITY OF BUSINESS OWNERSHIP ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal className="relative order-2 lg:order-1">
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/3] shadow-[0_32px_80px_-20px_rgba(21,22,42,0.2)]">
                <img src={WORK_IMG} alt="Business owner working on laptop by pool" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-800/30 to-transparent" />
              </div>
            </Reveal>
            <div className="order-1 lg:order-2">
              <Reveal>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl gradient-brand mb-4">
                  <img src="/Minchi_Logo.png" alt="" className="h-6 w-6 object-contain brightness-0 invert" aria-hidden />
                </div>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tighter text-navy-800">
                  The reality of<br />business ownership.
                </h2>
              </Reveal>
              <OrangeLine />
              <Reveal delay={2}>
                <p className="text-navy-700 font-medium mb-2">For many business owners and managers, the working day rarely ends.</p>
                <p className="text-navy-500 text-sm leading-relaxed mb-6">
                  The business keeps you connected — even when you're away, at home, or on holiday.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <ul className="space-y-3 mb-8">
                  {[
                    { icon: Users, label: 'People to manage.' },
                    { icon: Globe, label: 'Operations to oversee.' },
                    { icon: Layers, label: 'Suppliers to coordinate.' },
                    { icon: BarChart2, label: 'Numbers to understand.' },
                    { icon: CheckSquare, label: 'And always, more decisions to make.' },
                  ].map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-3 text-navy-700 text-sm font-medium">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-navy-100 bg-white">
                        <Icon className="h-4 w-4 text-navy-600" />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={4}>
                <div className="border-l-4 border-[#FF5C1A] pl-5 py-1">
                  <p className="font-display text-lg font-bold text-navy-800 leading-snug">
                    Owning a business shouldn't mean being{' '}
                    <span className="gradient-brand-text">permanently available to it.</span>
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== THE SOLUTION ===== */}
      <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-yellow opacity-[0.07] blur-3xl" aria-hidden />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The Solution</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tighter text-navy-800">
                  Your business<br />headquarters,{' '}
                  <span className="gradient-brand-text">in your pocket.</span>
                </h2>
              </Reveal>
              <OrangeLine />
              <Reveal delay={2}>
                <p className="text-navy-500 text-base leading-relaxed mb-8 max-w-md">
                  MinchiHQ brings your business information, documents and daily operations into one simple place, so you can stay informed, in control and supported — wherever you are.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="grid sm:grid-cols-3 gap-4 mb-8">
                  {[
                    { icon: Upload, title: 'Capture / Upload', desc: 'Send your business records in seconds.' },
                    { icon: BarChart2, title: 'Check Insights', desc: 'Understand your business at a glance.' },
                    { icon: MessageCircle, title: 'Ask Minchi', desc: 'Get answers, clarity and next steps with AI.' },
                  ].map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="text-center p-5 rounded-2xl border border-navy-100 bg-navy-50/40 hover:bg-white hover:shadow-[0_16px_40px_-16px_rgba(21,22,42,0.12)] transition-all duration-300">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl gradient-brand mb-3 mx-auto">
                        <Icon className="h-5 w-5 text-white" />
                      </span>
                      <p className="font-semibold text-navy-800 text-sm">{title}</p>
                      <p className="text-xs text-navy-500 mt-1 leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={4}>
                <div className="rounded-2xl bg-navy-800 px-6 py-5 flex items-center gap-4">
                  <img src="/Minchi_Logo.png" alt="MinchiHQ" className="h-8 w-8 object-contain" />
                  <div>
                    <p className="font-semibold text-white text-sm">MinchiHQ</p>
                    <p className="text-navy-300 text-xs">A simpler, more connected way to run your business. <span className="gradient-brand-text font-semibold">Business. Refreshed.</span></p>
                  </div>
                </div>
              </Reveal>
            </div>
            <Reveal delay={2} className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -top-8 -right-8 h-48 w-48 rounded-full gradient-brand opacity-20 blur-3xl" aria-hidden />
                <img
                  src="/MinchiHQ_Ask_Minchi_App_Interface_50.png"
                  alt="MinchiHQ app interface on mobile"
                  className="relative w-64 lg:w-72 drop-shadow-[0_32px_48px_rgba(21,22,42,0.3)]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== USE ON ANY DEVICE ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-14">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Work Your Way</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tighter text-navy-800">
                Use MinchiHQ on the device{' '}
                <span className="gradient-brand-text">that works for you.</span>
              </h2>
            </Reveal>
            <OrangeLine />
            <Reveal delay={2}>
              <p className="text-navy-500 text-base leading-relaxed">
                A seamless experience across mobile, tablet and laptop — so you and your team can stay connected, anytime, anywhere.
              </p>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Smartphone, title: 'Mobile', desc: 'Stay close to your business, on the go.' },
              { icon: Tablet, title: 'Tablet', desc: 'A clear, comfortable workspace for your team.' },
              { icon: Laptop, title: 'Laptop', desc: 'A wider view for deeper analysis and management.' },
            ].map(({ icon: Icon, title, desc }) => (
              <Reveal key={title}>
                <div className="rounded-3xl bg-white border border-navy-100 p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-navy-100 mx-auto mb-4">
                    <Icon className="h-6 w-6 text-navy-800" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-navy-800">{title}</h3>
                  <p className="mt-2 text-sm text-navy-500 leading-relaxed">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="rounded-2xl bg-navy-800 px-8 py-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl gradient-brand shrink-0">
                  <Laptop className="h-5 w-5 text-white" />
                </span>
                <div>
                  <p className="font-bold text-white">One experience. Across all your devices.</p>
                  <p className="text-navy-300 text-sm gradient-brand-text font-medium">Flexible. Simple. Built for your business.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== MORE TIME FOR WHAT MATTERS ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The Outcome</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-4 font-display text-5xl lg:text-6xl font-bold leading-[1.0] tracking-tighter text-navy-800">
                  More time<br />for what<br /><span className="gradient-brand-text">matters.</span>
                </h2>
              </Reveal>
              <OrangeLine />
              <Reveal delay={2}>
                <p className="text-navy-500 text-base leading-relaxed mb-8 max-w-md">
                  Get your business organised, keep it under control and create space for the things that matter most in your life.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Clock, label: 'Save time and reduce daily effort.' },
                    { icon: BarChart2, label: 'Have a clearer view of your business.' },
                    { icon: Layers, label: 'Keep your records and documents organised.' },
                    { icon: Users, label: 'Help your team work more efficiently.' },
                    { icon: ShieldCheck, label: 'Stay compliant and ready for what\'s next.' },
                    { icon: Zap, label: 'Make smarter decisions with AI support.' },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-start gap-3 p-4 rounded-2xl bg-navy-50/60 border border-navy-100">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg gradient-brand mt-0.5">
                        <Icon className="h-4 w-4 text-white" />
                      </span>
                      <p className="text-sm text-navy-700 leading-snug font-medium">{label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal delay={2} className="relative">
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-[0_32px_80px_-20px_rgba(21,22,42,0.25)]">
                <img src={BEACH_SUNSET_IMG} alt="Person relaxing with more free time" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-800/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-2xl bg-white/90 backdrop-blur px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img src="/Minchi_Logo.png" alt="" className="h-7 w-7 object-contain" />
                      <div>
                        <p className="font-bold text-navy-800 text-sm">MinchiHQ</p>
                        <p className="text-xs gradient-brand-text font-semibold">Business. Refreshed.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== THE ECOSYSTEM ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 right-0 h-96 w-96 rounded-full gradient-brand opacity-10 blur-3xl translate-x-1/2 -translate-y-1/2" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">The Ecosystem</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tighter text-white">
                  More than software.{' '}
                  <span className="gradient-brand-text">A complete business ecosystem.</span>
                </h2>
              </Reveal>
              <OrangeLine />
              <Reveal delay={2}>
                <p className="text-navy-300 text-base leading-relaxed mb-10 max-w-md">
                  The apps, people and intelligence that work together to keep your business organised, compliant and growing.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { icon: Layers, title: 'Capture & Collect', desc: 'Bring in your business records and documents.' },
                    { icon: MessageCircle, title: 'Ask Minchi', desc: 'Get answers, analysis and recommendations instantly.' },
                    { icon: CheckSquare, title: 'Organise & Manage', desc: 'Keep your information in one place.' },
                    { icon: Users, title: 'Expert Support', desc: 'A dedicated team to keep things running for you.' },
                    { icon: BarChart2, title: 'Understand & Insights', desc: 'Get a clear view of your business anytime.' },
                    { icon: ShieldCheck, title: 'Compliant & Ready', desc: 'Be prepared for tax, regulatory and audit requirements.' },
                  ].map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl gradient-brand">
                        <Icon className="h-4 w-4 text-white" />
                      </span>
                      <div>
                        <p className="font-semibold text-white text-sm">{title}</p>
                        <p className="text-navy-400 text-xs mt-0.5 leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <div>
              <Reveal delay={2} className="relative rounded-[2.5rem] overflow-hidden aspect-square shadow-[0_32px_80px_-20px_rgba(0,0,0,0.5)] mb-6">
                <img src={CAFE_IMG} alt="Hospitality business at night" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-800/60 to-transparent" />
              </Reveal>
              <Reveal delay={3}>
                <div className="rounded-2xl bg-white/10 border border-white/20 px-6 py-5 flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl gradient-brand shrink-0">
                    <Laptop className="h-5 w-5 text-white" />
                  </span>
                  <div>
                    <p className="font-bold text-white">Your business headquarters.</p>
                    <p className="gradient-brand-text font-semibold text-sm">Apps. People. Intelligence.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="relative py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-14">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">How It Works</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tighter text-navy-800">
                A simple flow<br /><span className="gradient-brand-text">for your business.</span>
              </h2>
            </Reveal>
            <OrangeLine />
            <Reveal delay={2}>
              <p className="text-navy-500 text-base leading-relaxed">
                Bring in your business records, let MinchiHQ organise and understand them, and get the outcomes you need.
              </p>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-14">
            {[
              {
                step: '1',
                icon: Upload,
                title: 'Bring In',
                desc: 'Capture, upload or receive your business records and documents.',
                color: 'from-[#FF5C1A] to-[#FF8C5A]',
              },
              {
                step: '2',
                icon: Layers,
                title: 'Organise',
                desc: 'We keep your information structured, matched and ready.',
                color: 'from-[#FF8C5A] to-[#FFCB01]',
              },
              {
                step: '3',
                icon: BarChart2,
                title: 'Get Outcomes',
                desc: 'Check your accounts, explore insights and Ask Minchi.',
                color: 'from-[#FFCB01] to-[#FF5C1A]',
              },
            ].map(({ step, icon: Icon, title, desc, color }) => (
              <Reveal key={title}>
                <div className="relative rounded-3xl bg-white border border-navy-100 p-8 text-center shadow-sm hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1 transition-all duration-300">
                  <span className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${color} mb-4 mx-auto`}>
                    <Icon className="h-7 w-7 text-white" />
                  </span>
                  <div className="absolute top-6 left-6 w-7 h-7 rounded-full bg-navy-800 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{step}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-800">{title}</h3>
                  <p className="mt-2 text-sm text-navy-500 leading-relaxed">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="rounded-3xl bg-navy-50/60 border border-navy-100 p-8 lg:p-10">
              <div className="grid lg:grid-cols-3 gap-6 items-center">
                <div className="lg:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400 mb-3">Supported by people and technology.</p>
                  <h3 className="font-display text-2xl font-bold text-navy-800 mb-3">
                    A dedicated team, smart automation and Minchi AI work together to keep your business running smoothly.
                  </h3>
                  <div className="flex flex-wrap gap-4 mt-4">
                    {[
                      { label: 'People', sub: '(Operations)' },
                      { label: 'Technology', sub: '(Apps & Automation)' },
                      { label: 'Minchi AI', sub: '(Insights & Guidance)' },
                    ].map(({ label, sub }) => (
                      <div key={label} className="flex items-center gap-2 rounded-full border border-navy-100 bg-white px-4 py-2 text-sm font-semibold text-navy-800">
                        <span className="h-2 w-2 rounded-full gradient-brand" />
                        {label} <span className="text-navy-400 font-normal">{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-center lg:text-right">
                  <Link
                    to="/how-it-works"
                    className="group inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                  >
                    See the full flow
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== DESIGNED FOR HOSPITALITY ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Who It's For</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tighter text-navy-800">
                  Designed for hospitality & tourism{' '}
                  <span className="gradient-brand-text">businesses.</span>
                </h2>
              </Reveal>
              <OrangeLine />
              <Reveal delay={2}>
                <p className="text-navy-500 text-base leading-relaxed mb-8 max-w-md">
                  Built around the real needs of restaurants, cafés, hotels and other hospitality businesses across Sri Lanka's South Coast and beyond.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {[
                    { icon: Coffee, label: 'Restaurants & Cafés' },
                    { icon: BedDouble, label: 'Hotels & Villas' },
                    { icon: BedDouble, label: 'Hostels & Stays' },
                    { icon: Calendar, label: 'Events & Experiences' },
                    { icon: Globe, label: 'Multi-location Operations' },
                    { icon: MapPin, label: 'Resorts & Boutique Properties' },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-3 rounded-2xl border border-navy-100 bg-white px-4 py-3 hover:border-navy-200 hover:shadow-sm transition-all duration-200">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg gradient-brand">
                        <Icon className="h-4 w-4 text-white" />
                      </span>
                      <span className="text-sm font-medium text-navy-700">{label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={4}>
                <div className="border-l-4 border-[#FF5C1A] pl-5 py-1">
                  <p className="font-display text-base font-bold text-navy-800">
                    A practical way to manage, understand and grow your{' '}
                    <span className="gradient-brand-text">hospitality business.</span>
                  </p>
                </div>
              </Reveal>
            </div>
            <Reveal delay={2} className="relative">
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/3] shadow-[0_32px_80px_-20px_rgba(21,22,42,0.2)]">
                <img src={RESORT_IMG} alt="Aerial view of tropical resort" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-800/40 to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== THE PEOPLE WHO KEEP IT RUNNING ===== */}
      <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal className="relative order-2 lg:order-1">
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/3] shadow-[0_32px_80px_-20px_rgba(21,22,42,0.2)]">
                <img src={TEAM_IMG} alt="Hospitality team working together" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-800/30 to-transparent" />
              </div>
            </Reveal>
            <div className="order-1 lg:order-2">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The People Behind Your Business</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tighter text-navy-800">
                  The people who{' '}
                  <span className="gradient-brand-text">keep it running.</span>
                </h2>
              </Reveal>
              <OrangeLine />
              <Reveal delay={2}>
                <p className="text-navy-700 font-semibold mb-3">Behind every successful hospitality business are people making it happen.</p>
                <p className="text-navy-500 text-sm leading-relaxed mb-6">
                  Managers, supervisors, accountants, receptionists and operational teams handle guests, solve problems, coordinate staff, manage suppliers and keep the business moving.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    { icon: Users, label: 'Serving guests.' },
                    { icon: CheckSquare, label: 'Running daily operations.' },
                    { icon: Globe, label: 'Working with suppliers.' },
                    { icon: Layers, label: 'Keeping everything on track.' },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-3 p-3 rounded-xl border border-navy-100 bg-navy-50/40">
                      <Icon className="h-4 w-4 text-brand-orange shrink-0" />
                      <span className="text-sm font-medium text-navy-700">{label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={4}>
                <div className="rounded-2xl bg-navy-50 border border-navy-100 px-5 py-4 flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl gradient-brand">
                    <Users className="h-4 w-4 text-white" />
                  </span>
                  <div>
                    <p className="font-bold text-navy-800 text-sm">They need support, too.</p>
                    <p className="text-navy-500 text-xs mt-1 leading-relaxed">A better information setup gives them more time to focus on what they do best — looking after your business and your guests.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== KEY BENEFITS ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-14">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Key Benefits</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tighter text-navy-800">
                More than better records.{' '}
                <span className="gradient-brand-text">A stronger business.</span>
              </h2>
            </Reveal>
            <OrangeLine />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: 'Save Time', desc: 'No extra data entry or system overload for your team.' },
              { icon: BarChart2, title: 'Stay in Control', desc: 'Know your numbers, cash flow and business position anytime.' },
              { icon: ShieldCheck, title: 'Be Compliant', desc: 'Keep your tax, EPF/ETF and other requirements in order.' },
              { icon: Zap, title: 'Make Better Decisions', desc: 'Get clear, timely insights and AI-powered answers from Ask Minchi.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl gradient-brand mb-5">
                    <Icon className="h-6 w-6 text-white" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-navy-800">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={2}>
            <div className="mt-10 rounded-3xl bg-navy-800 p-8 lg:p-10 flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1">
                <p className="text-navy-300 text-sm font-medium mb-2">The outcome?</p>
                <h3 className="font-display text-3xl font-bold text-white leading-snug">
                  A more organised, profitable and{' '}
                  <span className="gradient-brand-text">future-ready business.</span>
                </h3>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/overview"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
                >
                  Explore Solutions
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== TESTIMONIAL / REAL IMPACT ===== */}
      <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Real Impact</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tighter text-navy-800">
                  From daily operations to a clearer, stronger{' '}
                  <span className="gradient-brand-text">business.</span>
                </h2>
              </Reveal>
              <OrangeLine />
              <Reveal delay={2}>
                <p className="text-navy-500 text-base leading-relaxed mb-8">
                  Hospitality businesses are using MinchiHQ to get their information organised, save time and make better decisions.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="rounded-3xl bg-navy-50/60 border border-navy-100 p-8 mb-6">
                  <p className="text-4xl gradient-brand-text font-display font-bold mb-4">"</p>
                  <p className="text-navy-700 text-lg font-medium leading-relaxed italic mb-6">
                    "MinchiHQ gave us clarity and control without changing the way we run our business."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-1 rounded-full gradient-brand" />
                    <div>
                      <p className="font-bold text-navy-800 text-sm">Café & Restaurant Owner</p>
                      <p className="text-navy-400 text-xs">Ahangama, Sri Lanka</p>
                    </div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={4}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { icon: BarChart2, label: 'Clearer Business Insight' },
                    { icon: Clock, label: 'More Time Back' },
                    { icon: Layers, label: 'Better Cost Control' },
                    { icon: ShieldCheck, label: 'Greater Readiness' },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="text-center p-3 rounded-2xl bg-navy-50/60 border border-navy-100">
                      <Icon className="h-5 w-5 text-brand-orange mx-auto mb-2" />
                      <p className="text-xs font-semibold text-navy-700 leading-snug">{label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal delay={2} className="relative">
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[3/4] shadow-[0_32px_80px_-20px_rgba(21,22,42,0.2)]">
                <img src="https://images.pexels.com/photos/36577748/pexels-photo-36577748.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Happy hospitality business owner" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-800/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-2xl bg-white/90 backdrop-blur px-5 py-4">
                    <p className="text-xs font-semibold text-navy-500 uppercase tracking-wide mb-1">The right information creates</p>
                    <p className="font-bold text-navy-800">real <span className="gradient-brand-text">possibilities.</span></p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={BEACH_SUNSET_IMG} alt="" className="w-full h-full object-cover" aria-hidden />
          <div className="absolute inset-0 bg-navy-800/80" />
          <div className="absolute inset-0 grid-bg-navy opacity-30" />
        </div>
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 mb-6">
              <img src="/Minchi_Logo.png" alt="MinchiHQ" className="h-10 w-10 object-contain" />
            </div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-4xl lg:text-6xl font-bold tracking-tighter text-white leading-[1.0] mb-4">
              Greater clarity today,<br />a stronger business{' '}
              <span className="gradient-brand-text">tomorrow.</span>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="text-navy-300 text-lg max-w-xl mx-auto mb-10">
              More control, less effort and a business that's ready for today's requirements and tomorrow's growth.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.6)]"
              >
                Let's Refresh
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/how-it-works"
                className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/10"
              >
                How It Works
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={4}>
            <p className="text-xs font-bold tracking-[0.25em] uppercase text-white/60">
              minchihq.com &nbsp;|&nbsp; hi@minchihq.com &nbsp;|&nbsp; +94 777 640 246
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
