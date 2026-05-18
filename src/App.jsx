import React, { useEffect, useState } from 'react'
import {
  Github,
  Mail,
  ArrowUpRight,
  Menu,
  X,
  MapPin,
  GraduationCap,
  Brain,
  Sprout,
  BookOpen,
  Ear,
  Home as HomeIcon,
  Cpu,
  Database,
  LineChart,
  Microscope,
} from 'lucide-react'

import internImg from '../images/intern1.jpg'
import panAfricaImg from '../images/PanAfrica1.jpg'
import happyFarmImg from '../images/HappyFarm.jpg'
import summitImg from '../images/3iSummit1.jpg'
import profileImg from '../images/profile.jpg'

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(NAV.map((n) => n.id))

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-paper-100/80 border-b border-paper-300">
      <div className="container-prose flex items-center justify-between h-16">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-ink-900 text-paper-50 font-display text-base">D</span>
          <span className="text-sm font-medium text-ink-800 group-hover:text-ink-900">Daniel O. Otis</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`text-sm transition-colors ${
                active === item.id ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm px-4 py-2 rounded-full bg-ink-900 text-paper-50 hover:bg-ink-800 transition"
          >
            Get in touch
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 -mr-2 text-ink-800"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-paper-300 bg-paper-50">
          <div className="container-prose py-4 flex flex-col gap-3">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="text-sm text-ink-700 py-1"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative">
      <div className="container-prose pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-6">Portfolio — 2025</p>
            <h1 className="h-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05]">
              Hello, I'm <span className="italic">Daniel Owusu Otis.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-ink-600 max-w-2xl leading-relaxed">
              Computer Science Student · AI Researcher · Data Science Enthusiast
            </p>
            <p className="mt-8 max-w-2xl text-ink-700 leading-relaxed">
              I work at the intersection of the <span className="text-ink-900 font-medium">mathematical foundations of Data Science</span> and
              <span className="text-ink-900 font-medium"> Explainable AI</span>, building systems that are both rigorous and transparent. My
              interests span multimodal medical AI, low-resource language NLP, and the human side of intelligent systems.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-900 text-paper-50 text-sm hover:bg-ink-800 transition">
                View work <ArrowUpRight size={16} />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-paper-400 text-ink-800 text-sm hover:border-ink-700 transition">
                Contact <Mail size={16} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="relative aspect-[4/5] w-full max-w-sm mx-auto">
              <div className="absolute inset-0 rounded-2xl border border-paper-300 bg-paper-50 overflow-hidden">
                <img src={profileImg} alt="Daniel Owusu Otis" className="w-full h-full object-cover grayscale-[15%]" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-paper-50 border border-paper-300 rounded-xl px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2 text-xs text-ink-600">
                  <MapPin size={14} /> Kumasi, Ghana
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t border-paper-300 bg-paper-50">
      <div className="container-prose grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">01 — About</p>
          <h2 className="h-display text-3xl sm:text-4xl mt-3">A brief introduction.</h2>
        </div>
        <div className="lg:col-span-8 space-y-5 text-ink-700 leading-relaxed">
          <p>
            I'm a Computer Science student fascinated by what happens when rigorous mathematics meets messy, real-world data.
            My research orbit centers on <span className="text-ink-900 font-medium">Explainable AI</span> — systems whose
            decisions can be interrogated, audited, and trusted — and the <span className="text-ink-900 font-medium">mathematical
            foundations of Data Science</span> that make such trust possible.
          </p>
          <p>
            Currently I contribute to research on multimodal Parkinson's Disease detection and NLP for the Twi language at the
            Responsible AI Lab (RAIL). I also co-build HappyFarmer, a startup designing trust and supply-chain infrastructure
            for African agri-export.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            {[
              { icon: GraduationCap, label: 'Focus', value: 'Mathematical DS' },
              { icon: Brain, label: 'Research', value: 'Explainable AI' },
              { icon: Microscope, label: 'Lab', value: 'RAIL' },
            ].map((s, i) => (
              <div key={i} className="border border-paper-300 rounded-xl p-4 bg-paper-100">
                <s.icon size={18} className="text-ink-700" />
                <p className="eyebrow mt-3">{s.label}</p>
                <p className="text-sm text-ink-900 mt-1 font-medium">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({ img, eyebrow, title, body, meta, href }) {
  return (
    <article className="card group grid md:grid-cols-5">
      <div className="md:col-span-2 relative overflow-hidden bg-paper-200 aspect-[4/3] md:aspect-auto">
        <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover grayscale-[20%] group-hover:scale-[1.03] transition-transform duration-700" />
      </div>
      <div className="md:col-span-3 p-6 sm:p-8 flex flex-col">
        <p className="eyebrow">{eyebrow}</p>
        <h3 className="font-display text-2xl text-ink-900 mt-2">{title}</h3>
        <p className="text-ink-700 mt-3 leading-relaxed text-[15px]">{body}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {meta.map((m, i) => <span key={i} className="pill">{m}</span>)}
        </div>
        {href && (
          <a href={href} target="_blank" rel="noreferrer" className="link-underline mt-6 text-sm w-fit">
            View on GitHub <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  )
}

function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 border-t border-paper-300">
      <div className="container-prose">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="eyebrow">02 — Experience & Research</p>
            <h2 className="h-display text-3xl sm:text-4xl mt-3">Where I've been building.</h2>
          </div>
        </div>

        <div className="grid gap-6">
          <ExperienceCard
            img={internImg}
            eyebrow="Internship · 2024 — Present"
            title="Responsible AI Lab (RAIL)"
            body="Co-developing a multimodal Parkinson's Disease detection system that fuses speech, motor, and handwriting signals. Also contributing to NLP research for Twi — building corpora and modeling pipelines for a low-resource African language."
            meta={['Multimodal ML', 'Healthcare AI', 'NLP · Twi', 'PyTorch']}
            href="https://github.com/Shishi-43/Parkinson"
          />

          <div className="grid md:grid-cols-2 gap-6">
            <ExperienceCard
              img={panAfricaImg}
              eyebrow="Conference · 2025"
              title="4th Pan African AI & Smart Systems Conference"
              body="Participant at the continent's leading gathering on AI research, ethics, and applied systems across Africa."
              meta={['Participant', 'AI Research']}
            />
            <ExperienceCard
              img={summitImg}
              eyebrow="Summit · 2024"
              title="3i Africa Summit"
              body="Participant at the inaugural 3i Africa Summit — exploring innovation, investment, and inclusion at the frontier of digital finance and AI."
              meta={['Participant', 'Innovation']}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ icon: Icon, tag, title, body, stack, href, img }) {
  return (
    <article className="card group flex flex-col">
      {img && (
        <div className="aspect-[16/10] overflow-hidden bg-paper-200">
          <img src={img} alt={title} className="w-full h-full object-cover grayscale-[20%] group-hover:scale-[1.03] transition-transform duration-700" />
        </div>
      )}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs text-ink-500">
            <Icon size={14} /> {tag}
          </span>
          {href && (
            <a href={href} target="_blank" rel="noreferrer" className="text-ink-500 hover:text-ink-900 transition" aria-label="Open project">
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
        <h3 className="font-display text-xl text-ink-900 mt-3">{title}</h3>
        <p className="text-ink-700 mt-2 text-[14.5px] leading-relaxed flex-1">{body}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((s, i) => <span key={i} className="pill">{s}</span>)}
        </div>
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-paper-300 bg-paper-50">
      <div className="container-prose">
        <div className="mb-12">
          <p className="eyebrow">03 — Selected Projects</p>
          <h2 className="h-display text-3xl sm:text-4xl mt-3">Things I've built and researched.</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <ProjectCard
            img={happyFarmImg}
            icon={Sprout}
            tag="Startup"
            title="HappyFarmer"
            body="A platform aggregating farm produce from smallholder farmers for international export — focused on trust infrastructure, traceability, and supply-chain logistics that meet global buyer standards."
            stack={['Agri-tech', 'Supply Chain', 'Trust Systems']}
          />
          <ProjectCard
            icon={BookOpen}
            tag="Education · AI"
            title="StudyHubb"
            body="An AI-powered study assistant that organizes materials, generates quizzes, and surfaces concept gaps for learners. Built with a Flask backend and SQLite for lightweight persistence."
            stack={['Flask', 'SQLite', 'LLMs', 'Python']}
          />
          <ProjectCard
            icon={Ear}
            tag="Dataset · Audio"
            title="Local Hearing Aid"
            body="Context-aware audio dataset collection from Kejetia Market — capturing the acoustic texture of one of West Africa's largest markets to inform hearing-aid models tuned for local noise environments."
            stack={['Audio ML', 'Field Research', 'Signal Processing']}
          />
          <ProjectCard
            icon={HomeIcon}
            tag="HCI · Design"
            title="HCI Home Decor"
            body="An interface design study for a home-decor shopping experience, optimized around cognitive load and ergonomics — turning HCI principles into measurable usability outcomes."
            stack={['HCI', 'UX', 'React']}
            href="https://home-decor-amber.vercel.app/"
          />
        </div>
      </div>
    </section>
  )
}

function Skills() {
  const technical = [
    { icon: Cpu, label: 'Python' },
    { icon: Brain, label: 'Machine Learning' },
    { icon: LineChart, label: 'Data Analysis' },
    { icon: Database, label: 'SQL · SQLite' },
    { icon: Cpu, label: 'PyTorch' },
    { icon: Cpu, label: 'Flask' },
  ]
  const research = [
    'Explainable AI (XAI)',
    'Mathematical Foundations of DS',
    'Multimodal Learning',
    'Low-resource NLP (Twi)',
    'Healthcare AI',
    'Human-Computer Interaction',
    'Scientific Writing',
    'Experimental Design',
  ]

  return (
    <section id="skills" className="py-20 sm:py-28 border-t border-paper-300">
      <div className="container-prose grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">04 — Skills</p>
          <h2 className="h-display text-3xl sm:text-4xl mt-3">Toolkit & competencies.</h2>
          <p className="mt-4 text-ink-600 text-[15px] leading-relaxed">
            A balance between hands-on engineering and the deeper research competencies that shape why a model exists in the first place.
          </p>
        </div>

        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
          <div className="border border-paper-300 rounded-xl p-6 bg-paper-50">
            <p className="eyebrow">Technical</p>
            <ul className="mt-4 space-y-2">
              {technical.map((t, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-ink-800">
                  <t.icon size={15} className="text-ink-500" />
                  {t.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-paper-300 rounded-xl p-6 bg-paper-50">
            <p className="eyebrow">Research Competencies</p>
            <ul className="mt-4 space-y-2">
              {research.map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-ink-800">
                  <span className="mt-2 w-1 h-1 rounded-full bg-ink-700 flex-shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-paper-300 bg-paper-50">
      <div className="container-prose">
        <div className="max-w-3xl">
          <p className="eyebrow">05 — Contact</p>
          <h2 className="h-display text-4xl sm:text-5xl mt-3">
            Let's build something <span className="italic">thoughtful.</span>
          </h2>
          <p className="mt-5 text-ink-600 text-lg leading-relaxed">
            Open to research collaborations, internships, and conversations about AI, mathematics, and the systems that connect them.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="mailto:otisdaniel020@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink-900 text-paper-50 text-sm hover:bg-ink-800 transition"
            >
              <Mail size={16} /> otisdaniel020@gmail.com
            </a>
            <a
              href="https://github.com/Shishi-43?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-paper-400 text-ink-800 text-sm hover:border-ink-700 transition"
            >
              <Github size={16} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-paper-300 py-10">
      <div className="container-prose flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-500">
        <p>© {new Date().getFullYear()} Daniel Owusu Otis. All rights reserved.</p>
        <p>Designed & built with care · Shades of White</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-paper-100 text-ink-800 font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
