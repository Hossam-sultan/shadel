"use client"

import { useState } from "react"
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Check,
  ChevronDown,
  Factory,
  House,
  Leaf,
  Menu,
  PlugZap,
  Sun,
  Waves,
  X,
  Zap,
} from "lucide-react"

const systems = [
  {
    id: "hybrid",
    number: "01",
    title: "Hybrid Solar Systems",
    subtitle: "Power that adapts",
    description:
      "Combine solar generation, battery storage, and grid power in a flexible system designed around your energy needs.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=85",
    features: [
      "Solar + grid integration",
      "Optional battery backup",
      "Smart energy management",
    ],
  },
  {
    id: "ongrid",
    number: "02",
    title: "On-Grid Solar Systems",
    subtitle: "Make every ray count",
    description:
      "Generate clean electricity from sunlight with a grid-connected system designed for your facility and consumption profile.",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1400&q=85",
    features: [
      "Grid-connected generation",
      "Designed around energy demand",
      "Scalable system planning",
    ],
  },
  {
    id: "offgrid",
    number: "03",
    title: "Off-Grid Solar Systems",
    subtitle: "Energy, independent",
    description:
      "Bring solar power to remote locations with a system combining solar panels, battery storage, and power conversion.",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=85",
    features: [
      "Remote-site applications",
      "Battery energy storage",
      "Designed for your electrical loads",
    ],
  },
]

const applications = [
  {
    icon: Factory,
    number: "01",
    title: "Industrial Facilities",
    description:
      "Solar solutions designed around operational requirements and industrial energy demand.",
  },
  {
    icon: House,
    number: "02",
    title: "Commercial Buildings",
    description:
      "Explore solar generation for offices, commercial properties, and business facilities.",
  },
  {
    icon: BatteryCharging,
    number: "03",
    title: "Energy Storage",
    description:
      "Integrate battery storage where backup capability and energy management are priorities.",
  },
]

const faqs = [
  {
    question: "Which solar system is right for my project?",
    answer:
      "It depends on your electricity consumption, location, grid access, available installation area, and backup requirements. A project assessment helps determine the appropriate configuration.",
  },
  {
    question: "Can solar panels work with battery storage?",
    answer:
      "Yes. Battery storage can be incorporated into suitable hybrid or off-grid systems, depending on the required operating profile and project objectives.",
  },
  {
    question: "What information should I provide for a quotation?",
    answer:
      "If available, share your location, electricity bills, operating hours, installation area, and any equipment that requires backup power.",
  },
  {
    question: "Does SHADEL provide customized solutions?",
    answer:
      "The page is designed to introduce project-specific solar solutions. Contact SHADEL to discuss your requirements and confirm the services available for your project.",
  },
]

export default function SolarPage() {
  const [activeSystem, setActiveSystem] = useState("hybrid")
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [mobileMenu, setMobileMenu] = useState(false)

  const selectedSystem =
    systems.find((system) => system.id === activeSystem) ?? systems[0]

  return (
    <main className="overflow-hidden bg-[#fafaf8] font-sans text-[#191d1c]">
      {/* HERO */}
      <section
        id="top"
        className="relative isolate min-h-[720px] overflow-hidden bg-[#141a1b] px-6 text-white sm:px-10 lg:px-[8%]"
      >
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff12 1px, transparent 1px), linear-gradient(90deg, #ffffff12 1px, transparent 1px)",
            backgroundSize: "68px 68px",
          }}
        />
        {/* 
        <header className="relative z-20 flex h-[82px] items-center justify-between border-b border-white/10">
          <a
            href="/"
            className="flex items-center gap-3"
            aria-label="SHADEL home"
          >
            <span className="grid h-10 w-10 place-items-center border border-white/40 font-bold text-2xl">
              S<span className="text-red-500">.</span>
            </span>
            <span className="text-lg font-extrabold tracking-[0.14em]">
              SHADEL
              <span className="mt-1 block text-[8px] font-medium tracking-[0.2em] text-white/50">
                ENGINEERED FOR TOMORROW
              </span>
            </span>
          </a>

          <button
            className="md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>

          <nav
            className={`${
              mobileMenu ? "absolute left-0 right-0 top-[81px] flex" : "hidden"
            } z-30 flex-col border border-white/10 bg-[#141a1b] p-5 text-sm text-white/75 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
          >
            <a
              className="py-3 hover:text-white md:py-0"
              href="#solutions"
              onClick={() => setMobileMenu(false)}
            >
              Solutions
            </a>
            <a
              className="py-3 hover:text-white md:py-0"
              href="#systems"
              onClick={() => setMobileMenu(false)}
            >
              System Types
            </a>
            <a
              className="py-3 hover:text-white md:py-0"
              href="#applications"
              onClick={() => setMobileMenu(false)}
            >
              Applications
            </a>
            <a
              className="mt-2 flex items-center justify-between gap-3 border border-white/30 px-4 py-3 text-white transition hover:bg-white hover:text-black md:mt-0"
              href="#contact"
              onClick={() => setMobileMenu(false)}
            >
              Discuss a Project <ArrowUpRight size={16} />
            </a>
          </nav>
        </header> */}

        <div className="grid items-center gap-12 py-14 md:min-h-[590px] md:grid-cols-2 md:py-16">
          <div className="relative z-10">
            <div className="mb-7 flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] text-white/65">
              <span className="h-[2px] w-7 bg-red-500" />
              RENEWABLE ENERGY BY SHADEL
            </div>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.04] tracking-[-0.06em] sm:text-6xl lg:text-[76px]">
              Powering a
              <br />
              <span className="text-[#e9bd59]">brighter</span> future.
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-white/90">
              Intelligent solar PV solutions for businesses, industries, and
              ambitious projects.
            </p>

            <p className="mt-3 max-w-lg text-sm leading-7 text-white/55">
              Discover a smarter approach to energy with solar systems designed
              around your site, your operations, and your future requirements.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center gap-5 bg-red-600 px-5 text-sm font-semibold transition hover:-translate-y-1 hover:bg-red-700"
              >
                Discuss Your Project <ArrowRight size={17} />
              </a>
              <a
                href="#solutions"
                className="inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-white"
              >
                Explore Solutions <ArrowDownRight size={17} />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-3 text-[9px] tracking-[0.16em] text-white/50">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              BUILT AROUND YOUR ENERGY NEEDS
            </div>
          </div>

          <div className="relative pb-8 pl-2 sm:pl-5">
            <div className="pointer-events-none absolute -right-3 -top-7 h-32 w-32 rounded-full border border-[#e9bd59]/50 sm:-right-5 sm:h-40 sm:w-40" />

            <div className="relative h-[340px] overflow-hidden sm:h-[440px]">
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1500&q=90"
                alt="Solar panels installed under a clear sky"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />
              <div className="absolute inset-4 border border-white/25" />
              <div className="absolute right-8 top-8 text-[9px] tracking-[0.2em]">
                PV / 001
              </div>
              <div className="absolute bottom-9 left-8 flex items-center gap-3">
                <Sun className="text-[#e9bd59]" size={23} />
                <p className="text-sm leading-6 text-white/80">
                  Clean energy.
                  <br />
                  <strong className="text-lg text-white">
                    Clear direction.
                  </strong>
                </p>
              </div>
            </div>

            <div className="absolute -bottom-1 left-0 flex w-[88%] items-center gap-4 bg-[#f7f7f2] p-4 text-[#191d1c] shadow-2xl sm:-left-4 sm:w-[78%] sm:p-5">
              <div className="grid h-11 w-11 shrink-0 place-items-center bg-[#f0e7d0] text-[#947329]">
                <Zap size={21} />
              </div>
              <div>
                <p className="text-[8px] tracking-[0.15em] text-gray-500">
                  THE NEXT ENERGY CHOICE
                </p>
                <p className="mt-1 text-sm font-bold">Made for your site.</p>
              </div>
              <ArrowUpRight className="ml-auto text-red-600" />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pb-5 text-[8px] tracking-[0.17em] text-white/45">
          <span>ENGINEERED AROUND PERFORMANCE</span>
          <span className="h-px w-12 bg-red-500" />
          <span>SHADEL · SOLAR SOLUTIONS</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        id="solutions"
        className="px-6 py-20 sm:px-10 sm:py-24 lg:px-[9%] lg:py-28"
      >
        <div className="mb-7 flex items-center gap-3 text-[10px] font-bold tracking-[0.18em] text-gray-500">
          <span className="text-red-600">01</span> / THE OPPORTUNITY
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-16">
          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.055em] sm:text-5xl lg:text-6xl">
            Energy should
            <br />
            work <span className="text-red-600">smarter.</span>
          </h2>
          <div>
            <p className="text-xl leading-8 text-[#292e2d]">
              A solar solution is more than panels on a roof. It is a system
              designed around how you use energy — today and tomorrow.
            </p>
            <p className="mt-4 text-sm leading-7 text-gray-500">
              SHADEL introduces a project-focused approach to solar PV,
              connecting system components with your operational needs, site
              conditions, and long-term goals.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 border-b border-gray-300 pb-2 text-sm font-semibold transition hover:gap-4"
            >
              Start a conversation{" "}
              <ArrowUpRight size={16} className="text-red-600" />
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 border-y border-gray-200 md:grid-cols-4">
          {[
            {
              icon: Sun,
              title: "Solar Generation",
              text: "Capture daylight energy",
            },
            {
              icon: BatteryCharging,
              title: "Storage Options",
              text: "Store energy when needed",
            },
            {
              icon: PlugZap,
              title: "System Integration",
              text: "Components designed to work together",
            },
            {
              icon: Leaf,
              title: "Long-Term Thinking",
              text: "Plan for future demand",
            },
          ].map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className={`flex gap-3 border-gray-200 px-3 py-6 sm:px-5 ${
                  index % 2 === 0 ? "border-r md:border-r" : "md:border-r"
                } ${index >= 2 ? "border-t md:border-t-0" : ""} ${
                  index === 3 ? "md:border-r-0" : ""
                }`}
              >
                <Icon className="mt-1 shrink-0 text-red-600" size={21} />
                <div>
                  <p className="text-xs font-bold">{item.title}</p>
                  <p className="mt-2 text-[10px] leading-5 text-gray-500">
                    {item.text}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* SYSTEM SELECTOR */}
      <section
        id="systems"
        className="bg-[#f0f1ed] px-6 py-20 sm:px-10 sm:py-24 lg:px-[9%]"
      >
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.18em] text-gray-500">
              <span className="text-red-600">02</span> / FIND YOUR FIT
            </div>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.055em] sm:text-5xl">
              Three ways to
              <br />
              <span className="text-red-600">harness the sun.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-gray-500">
            Every site is different. Explore the main system types and discover
            the approach that may suit your project.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
          <div>
            <div role="tablist" aria-label="Solar system types">
              {systems.map((system) => (
                <button
                  key={system.id}
                  role="tab"
                  aria-selected={activeSystem === system.id}
                  onClick={() => setActiveSystem(system.id)}
                  className={`flex w-full items-center gap-4 border-t border-[#d4d7d2] px-3 py-6 text-left transition last:border-b ${
                    activeSystem === system.id
                      ? "bg-[#fafaf8] pl-5 text-[#191d1c]"
                      : "text-gray-500 hover:bg-white/60"
                  }`}
                >
                  <span className="self-start pt-1 text-[10px] text-red-600">
                    {system.number}
                  </span>
                  <span className="flex-1">
                    <strong className="block text-sm sm:text-base">
                      {system.title}
                    </strong>
                    <span className="mt-2 block text-xs text-gray-500">
                      {system.subtitle}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={19}
                    className={
                      activeSystem === system.id ? "text-red-600" : "opacity-0"
                    }
                  />
                </button>
              ))}
            </div>
            <p className="mt-6 flex items-start gap-2 text-xs leading-6 text-gray-500">
              <span className="text-red-600">✳</span>
              Not sure which system you need? Start with your energy
              requirements.
            </p>
          </div>

          <article className="bg-[#fafaf8]">
            <div className="relative h-[240px] overflow-hidden sm:h-[320px]">
              <img
                key={selectedSystem.image}
                src={selectedSystem.image}
                alt={selectedSystem.title}
                className="h-full w-full object-cover transition duration-500"
              />
              <span className="absolute left-5 top-5 bg-white px-3 py-2 text-[9px] tracking-[0.15em]">
                SYSTEM {selectedSystem.number}
              </span>
              <span className="absolute right-5 top-5 bg-[#171d1e] px-3 py-2 text-[9px] tracking-[0.15em] text-white">
                SHADEL / PV
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 text-[9px] tracking-[0.15em] text-gray-500">
                <span className="h-[2px] w-6 bg-red-600" />
                SOLAR PV SOLUTIONS
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                {selectedSystem.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-500">
                {selectedSystem.description}
              </p>
              <ul className="mb-6 mt-5 flex flex-wrap gap-x-5 gap-y-3">
                {selectedSystem.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-xs text-gray-600"
                  >
                    <Check size={15} className="text-red-600" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border-b border-gray-300 pb-2 text-sm font-semibold hover:gap-4"
              >
                Explore this system{" "}
                <ArrowUpRight size={16} className="text-red-600" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative overflow-hidden bg-[#171d1e] px-6 py-20 text-white sm:px-10 sm:py-24 lg:px-[9%]">
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full border border-white/10 shadow-[0_0_0_60px_rgba(255,255,255,0.02),0_0_0_120px_rgba(255,255,255,0.015)]" />

        <div className="relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.18em] text-white/50">
              <span className="text-red-500">03</span> / DESIGNED AROUND YOU
            </div>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.055em] sm:text-5xl">
              One goal.
              <br />
              <span className="text-[#e9bd59]">A system that fits.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
              From generation and power conversion to optional storage and
              electrical loads, every component has a role in the overall system
              design.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex min-h-12 items-center gap-4 bg-[#f4f2ea] px-5 text-sm font-semibold text-[#191d1c] transition hover:-translate-y-1"
            >
              Plan Your Solar Project <ArrowRight size={17} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-3">
            {[
              {
                icon: Sun,
                number: "01",
                title: "Generate",
                sub: "Solar PV panels",
              },
              {
                icon: Waves,
                number: "02",
                title: "Convert",
                sub: "Inverter & controls",
              },
              {
                icon: BatteryCharging,
                number: "03",
                title: "Manage",
                sub: "Optional storage",
              },
              {
                icon: Zap,
                number: "04",
                title: "Power",
                sub: "Electrical loads",
              },
            ].map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.number} className="relative text-center">
                  <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full border border-white/25 bg-white/[0.03] text-[#e9bd59]">
                    <Icon size={25} />
                  </div>
                  <p className="text-[10px] text-red-500">{step.number}</p>
                  <h3 className="mt-2 text-sm font-bold">{step.title}</h3>
                  <p className="mt-2 text-[10px] leading-5 text-white/50">
                    {step.sub}
                  </p>
                  {index < 3 && (
                    <ArrowRight
                      size={17}
                      className="absolute -right-3 top-6 hidden text-white/35 sm:block"
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>
        <p className="relative mt-10 text-[10px] leading-5 text-white/40">
          Illustrative workflow only. Final system architecture depends on site
          conditions and project requirements.
        </p>
      </section>

      {/* APPLICATIONS */}
      <section
        id="applications"
        className="px-6 py-20 sm:px-10 sm:py-24 lg:px-[9%]"
      >
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.18em] text-gray-500">
              <span className="text-red-600">04</span> / WHERE IT WORKS
            </div>
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.055em] sm:text-5xl">
              Built for real-world
              <br />
              <span className="text-red-600">energy demands.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-gray-500">
            Start with a clear understanding of your site, energy demand, and
            operating requirements.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {applications.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.number}
                className="group relative min-h-[235px] border border-gray-200 p-6 transition duration-300 hover:-translate-y-1 hover:border-gray-400"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.15em] text-gray-400">
                    {item.number}
                  </span>
                  <Icon className="text-red-600" size={23} />
                </div>
                <h3 className="mt-10 text-xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-7 text-gray-500">
                  {item.description}
                </p>
                <a
                  href="#contact"
                  className="absolute bottom-5 right-5 grid h-9 w-9 place-items-center border border-gray-200 text-red-600 transition group-hover:bg-red-600 group-hover:text-white"
                  aria-label={`Ask about ${item.title}`}
                >
                  <ArrowUpRight size={17} />
                </a>
              </article>
            )
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="grid gap-10 bg-[#f0f1ed] px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:px-[9%]">
        <div>
          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.18em] text-gray-500">
            <span className="text-red-600">05</span> / GOOD TO KNOW
          </div>
          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.055em] sm:text-5xl">
            Start with the
            <br />
            <span className="text-red-600">right questions.</span>
          </h2>
        </div>

        <div className="border-t border-gray-300">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="border-b border-gray-300">
              <button
                className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-bold"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                aria-expanded={openFaq === index}
              >
                {faq.question}
                <ChevronDown
                  size={19}
                  className={`shrink-0 text-red-600 transition-transform ${
                    openFaq === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openFaq === index && (
                <p className="max-w-2xl pb-5 pr-5 text-sm leading-7 text-gray-500">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section
        id="contact"
        className="relative grid gap-10 overflow-hidden bg-[#151b1c] px-6 py-20 text-white sm:px-10 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-[9%]"
      >
        <div className="pointer-events-none absolute -right-24 -top-64 h-[450px] w-[450px] rounded-full bg-red-600/[0.08] blur-3xl" />

        <div className="relative">
          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.18em] text-white/50">
            <span className="text-red-500">06</span> / LET’S BUILD WHAT’S NEXT
          </div>
          <h2 className="text-5xl font-semibold leading-[1.1] tracking-[-0.055em] sm:text-6xl">
            Your energy
            <br />
            story starts <span className="text-[#e9bd59]">here.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/60">
            Tell us a little about your project and take the next step toward a
            solar solution designed around your requirements.
          </p>
        </div>

        <div className="relative bg-[#f8f8f4] p-7 text-[#191d1c] sm:p-9">
          <p className="text-[9px] font-bold tracking-[0.17em] text-gray-500">
            HAVE A PROJECT IN MIND?
          </p>
          <h3 className="mt-4 text-3xl font-semibold tracking-tight">
            Let’s talk solar.
          </h3>
          <p className="mt-3 text-sm leading-7 text-gray-500">
            Share your requirements and explore the possibilities with SHADEL.
          </p>
          <a
            href="mailto:info@shadel.net"
            className="mt-6 inline-flex min-h-12 items-center gap-5 bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Contact SHADEL <ArrowUpRight size={17} />
          </a>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-5 text-[9px] tracking-[0.12em] text-gray-500">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              PROJECT ENQUIRIES
            </span>
            <span>SHADEL / SOLAR PV</span>
          </div>
        </div>
      </section>

      {/* PAGE FOOTER */}
      {/* <footer className="flex flex-wrap items-center justify-between gap-5 bg-[#101516] px-6 py-6 text-xs text-white/55 sm:px-10 lg:px-[9%]">
        <a href="/" className="flex items-center gap-3 text-white">
          <span className="grid h-9 w-9 place-items-center border border-white/30 text-xl font-bold">
            S<span className="text-red-500">.</span>
          </span>
          <span className="font-extrabold tracking-[0.15em]">
            SHADEL
            <span className="mt-1 block text-[7px] font-normal tracking-[0.15em] text-white/45">
              ENGINEERED FOR TOMORROW
            </span>
          </span>
        </a>
        <span>Solar PV Solutions</span>
        <a
          href="#top"
          className="text-[9px] tracking-[0.15em] hover:text-white"
        >
          BACK TO TOP ↑
        </a>
      </footer> */}
    </main>
  )
}
