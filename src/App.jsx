import {
  ArrowDown,
  ArrowUp,
  BatteryCharging,
  Clock,
  Factory,
  Home,
  Mail,
  MapPin,
} from 'lucide-react';
import Logo from './components/Logo';
import Countdown from './components/Countdown';
import NotifyForm from './components/NotifyForm';
import QueryForm from './components/QueryForm';

const PILLARS = [
  {
    number: '01',
    title: 'Residential Solar',
    description:
      'Custom rooftop arrays engineered around your roof geometry, local sunlight, and household consumption—built cleanly to blend with your home.',
    icon: Home,
  },
  {
    number: '02',
    title: 'Commercial & Agricultural',
    description:
      'Dependable rooftop and ground-mount solar infrastructure that lowers long-term operating expenses with transparent payback modeling.',
    icon: Factory,
  },
  {
    number: '03',
    title: 'Battery Storage & Backup',
    description:
      'Smart inverters and lithium battery reserves that store daytime generation and keep critical circuits running seamlessly after dark.',
    icon: BatteryCharging,
  },
];

export default function App() {
  return (
    <div id="top" className="min-h-[100dvh] w-full flex flex-col bg-[#F7F6F1] text-[#14211B] overflow-x-clip">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#query"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#0F3F2E] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#F7F6F1]"
      >
        Skip to query form
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#DCD8CE]/80 bg-[#F7F6F1]/90 backdrop-blur-md">
        <div className="page-container flex h-16 items-center justify-between gap-3">
          <a
            href="#top"
            className="min-w-0 shrink rounded-md focus-visible:outline-offset-4"
            aria-label="Green Bridge Energy Home"
          >
            <Logo variant="dark" />
          </a>

          <nav aria-label="Primary navigation" className="flex shrink-0 items-center gap-3 sm:gap-6">
            <a
              href="#focus"
              className="hidden sm:inline-block whitespace-nowrap text-sm font-medium text-[#4A5A52] transition-colors duration-150 hover:text-[#14211B]"
            >
              What’s Coming
            </a>
            <a
              href="#query"
              className="inline-flex h-9 shrink-0 whitespace-nowrap items-center justify-center rounded-lg border border-[#0F3F2E] bg-transparent px-3 sm:px-4 text-xs sm:text-sm font-medium text-[#0F3F2E] transition-all duration-150 hover:bg-[#0F3F2E] hover:text-[#F7F6F1]"
            >
              <span className="min-[390px]:hidden">Ask Query</span>
              <span className="hidden min-[390px]:inline">Have a Query?</span>
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full">
        {/* Hero */}
        <section className="pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="page-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-8 min-w-0">
                {/* Status eyebrow */}
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#DCD8CE] bg-white px-3.5 py-1.5 text-xs font-medium tracking-[0.04em] text-[#4A5A52]">
                  <span className="relative flex size-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D98A1C] opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-[#D98A1C]" />
                  </span>
                  <span className="truncate">Coming Soon · Solar Energy</span>
                </div>

                <h1 className="mt-6 font-display text-[clamp(2.25rem,6.6vw,5.25rem)] leading-[1.04] tracking-[-0.02em] text-[#14211B] break-words">
                  Clean solar power,{' '}
                  <span className="italic text-[#0F3F2E]">built to bridge</span>{' '}
                  what’s next.
                </h1>

                <p className="mt-5 sm:mt-6 max-w-xl text-[15px] sm:text-lg leading-relaxed text-[#4A5A52] break-words">
                  Green Bridge Energy is building our new digital home for
                  residential, commercial, and battery solar projects. While we
                  get ready to launch, our team is open for early queries and
                  site consultations.
                </p>

                <div className="mt-7 sm:mt-8">
                  <NotifyForm />
                </div>

                <div className="mt-5 sm:mt-6">
                  <a
                    href="#query"
                    className="inline text-sm font-medium leading-relaxed text-[#0F3F2E] underline decoration-[#0F3F2E]/35 underline-offset-4 transition-colors duration-150 hover:text-[#0A2D20] hover:decoration-[#0F3F2E]"
                  >
                    Have a question about solar? Jump to the query{' '}
                    <span className="whitespace-nowrap">
                      form
                      <ArrowDown className="ml-1 inline-block size-3.5 align-[-2px]" strokeWidth={1.75} />
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 lg:flex lg:justify-end min-w-0">
                <Countdown />
              </div>
            </div>

            {/* Editorial hero photography frame */}
            <figure className="mt-10 sm:mt-16">
              <div className="overflow-hidden rounded-2xl border border-[#DCD8CE] bg-[#EFECE4] aspect-[16/9]">
                <img
                  src="/images/solar-array-wide.jpg"
                  alt="Rows of matte dark solar panels angled across a sunlit green meadow at golden hour, representing Green Bridge Energy's clean power installations."
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs text-[#5C6B63]">
                <span>
                  Solar systems designed for decades of steady, quiet generation.
                </span>
                <span className="font-medium text-[#4A5A52]">
                  Residential · Commercial · Storage
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* What's Coming Band */}
        <section
          id="focus"
          className="border-y border-[#DCD8CE] bg-[#EFECE4]/65 py-14 sm:py-20 lg:py-24 scroll-mt-16"
        >
          <div className="page-container">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 sm:gap-6 pb-8 sm:pb-10 border-b border-[#DCD8CE]">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E5306]">
                  What’s Coming
                </p>
                <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3rem)] leading-[1.06] tracking-[-0.015em] text-[#14211B] break-words">
                  Practical energy, honestly engineered.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#4A5A52]">
                Our upcoming site will bring transparent system sizing, financing
                clarity, and direct engineer support under one roof.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCD8CE]">
              {PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.number}
                    className={`py-8 md:py-10 ${
                      index === 0
                        ? 'md:pr-8'
                        : index === 1
                        ? 'md:px-8'
                        : 'md:pl-8'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="inline-flex size-10 items-center justify-center rounded-lg border border-[#DCD8CE] bg-white text-[#0F3F2E]">
                        <Icon className="size-5" strokeWidth={1.5} />
                      </span>
                      <span className="font-mono text-xs font-medium text-[#5C6B63] tabular-nums">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#14211B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#4A5A52]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Query Form Section */}
        <section id="query" className="py-14 sm:py-20 lg:py-28 scroll-mt-16">
          <div className="page-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-start">
              {/* Left editorial context + portrait photo */}
              <div className="lg:col-span-5 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E5306]">
                  Have a Query?
                </p>
                <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3rem)] leading-[1.06] tracking-[-0.015em] text-[#14211B] break-words">
                  Speak with our team before launch.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#4A5A52]">
                  Planning a rooftop installation, exploring commercial solar,
                  or interested in partnering with Green Bridge Energy? Send us
                  your question below and a member of our team will follow up
                  directly.
                </p>

                <dl className="mt-7 space-y-3.5 text-sm border-t border-[#DCD8CE] pt-6">
                  <div className="flex items-center gap-3 text-[#4A5A52]">
                    <Mail className="size-4 shrink-0 text-[#0F3F2E]" strokeWidth={1.75} />
                    <dt className="sr-only">Email</dt>
                    <dd>
                      <a
                        href="mailto:hello@greenbridgeenergy.com"
                        className="font-medium text-[#14211B] hover:text-[#0F3F2E] transition-colors break-all"
                      >
                        hello@greenbridgeenergy.com
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-center gap-3 text-[#4A5A52]">
                    <Clock className="size-4 shrink-0 text-[#0F3F2E]" strokeWidth={1.75} />
                    <dt className="sr-only">Response Time</dt>
                    <dd>Replies within 1 business day · Mon–Fri</dd>
                  </div>
                  <div className="flex items-center gap-3 text-[#4A5A52]">
                    <MapPin className="size-4 shrink-0 text-[#0F3F2E]" strokeWidth={1.75} />
                    <dt className="sr-only">Coverage</dt>
                    <dd>Residential, commercial &amp; agricultural sites</dd>
                  </div>
                </dl>

                <div className="mt-8 hidden lg:block overflow-hidden rounded-2xl border border-[#DCD8CE] bg-[#EFECE4] aspect-[4/5]">
                  <img
                    src="/images/hero-residential.jpg"
                    alt="Flush-mounted matte black rooftop solar panels installed on a modern limestone and cedar home in warm afternoon light."
                    className="h-full w-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Right query form card */}
              <div className="lg:col-span-7">
                <QueryForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0F3F2E] text-[#F7F6F1]">
        <div className="page-container pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] sm:pt-14 sm:pb-14">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 pb-8 border-b border-white/15">
            <div>
              <Logo variant="light" />
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#C8D7D0]">
                Bridging homes, businesses, and communities to clean, dependable
                solar energy.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#DCE7E1]">
              <a
                href="#focus"
                className="transition-colors hover:text-white"
              >
                What’s Coming
              </a>
              <a
                href="#query"
                className="transition-colors hover:text-white"
              >
                Send a Query
              </a>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <span>Back to top</span>
                <ArrowUp className="size-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#B6C9BF]">
            <p>© 2026 Green Bridge Energy. All rights reserved.</p>
            <p>Full website launching soon.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
