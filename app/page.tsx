"use client"

import type { ReactNode } from "react"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Code, Database, Download, Github, Linkedin, Mail, Menu, PenLine, SquareTerminal, X } from "lucide-react"

const CV_FILE = "/Lebenslauf_Fereshte-Shahi.pdf"
const LINKEDIN = "https://linkedin.com/in/fereshte-shahi/"
const GITHUB = "https://github.com/FereshteShahi"
const EMAIL = "fereshteshahi@outlook.com"

const navItems = [
  { href: "#about", label: "Über mich" },
  { href: "#experience", label: "Berufserfahrung" },
  { href: "#work", label: "Projekte" },
  { href: "#education", label: "Ausbildung" },
  { href: "#contact", label: "Kontakt" },
]

const languages = ["Deutsch · C1", "Englisch · B2", "Persisch · Muttersprache"]

const focusAreas = [
  { title: "StMUK-Prototypen", text: "Zwei Portal-Prototypen im Team" },
  { title: "Live-Kundenprojekte", text: "Zwei Websites für reale Kunden" },
]

const skills = [
  { icon: Code, title: "Frontend", text: "React, TypeScript, Next.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS" },
  {
    icon: Database,
    title: "Backend & APIs",
    text: "REST-APIs (Anbindung), PostgreSQL, Node.js, Express.js, SQL, NoSQL/MongoDB",
  },
  { icon: PenLine, title: "Design & UX/UI", text: "Webdesign, Figma, Prototyping" },
  {
    icon: SquareTerminal,
    title: "DevOps & Tools",
    text: "Git/GitHub, Docker, Kommandozeile, CI/CD-Pipeline, Cypress, Unit Testing (Jest), Scrum, Jira",
  },
]

type Entry = { date: string; title: string; place: string; points: string[]; tech?: string[] }

const experience: Entry[] = [
  {
    date: "08/2026 – 10/2026",
    title: "Software-Entwicklung",
    place: "Digitalschmiede Bayern (Vollzeit), München",
    points: [
      "Zwei Portal-Prototypen (Machbarkeitsnachweis) für das Bayerische Staatsministerium für Unterricht und Kultus (StMUK) zur Digitalisierung papierbasierter Prozesse.",
      "Full-Stack-Umsetzung: Benutzeroberfläche, Geschäftslogik und Datenmodell.",
      "Implementierung zentraler Funktionen der Prototypen: Authentifizierung, Formularvalidierung, Sitzungsverwaltung und automatische PDF-Erstellung.",
      "Iterative Entwicklung im Team mit Nutzerfeedback sowie technische Dokumentation.",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "KERN UX",
      "Node.js 22",
      "PostgreSQL 18",
      "Drizzle ORM",
      "Drizzle Kit",
      "Zod",
      "pdf-lib",
      "GitHub",
      "Figma",
    ],
  },
  {
    date: "06/2025 – 08/2025",
    title: "Frontend-Entwicklung",
    place: "Witjaw (Praktikum, Vollzeit), München",
    points: [
      "Mitarbeit im agilen Scrum-Team und Umsetzung von Figma-Designs in responsive Benutzeroberflächen.",
      "Interaktive Funktionalitäten mit React Flow sowie Integration und Verarbeitung von REST-APIs.",
      "Code Reviews und enge Zusammenarbeit mit anderen Entwicklern sowie UX/UI-Designern.",
    ],
    tech: ["React", "TypeScript", "React Flow", "AWS Amplify UI", "REST-APIs", "Figma"],
  },
  {
    date: "07/2023 – 05/2025",
    title: "Bürokraft",
    place: "Taxiunternehmen (Aushilfe), München",
    points: ["Organisatorische und allgemeine Büroaufgaben, Lohn- und Gehaltsabrechnung sowie Dokumentation."],
  },
]

const projects = [
  {
    image: "/duygu-froehlich.jpg",
    alt: "Website der Psychologin Duygu Fröhlich",
    meta: "04/2025 – 07/2025 · Kundenprojekt",
    title: "Frontend-Entwicklung (duygu-froehlich.de)",
    text: "Konzeption, Gestaltung und Entwicklung einer Website für eine psychologische Beratungspraxis in München – vom Figma-Entwurf bis zum Livegang, inklusive EmailJS-Kontaktformular.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "EmailJS", "Figma"],
    website: "https://www.duygu-froehlich.de",
    repo: "https://github.com/FereshteShahi/psychologin-froehlich",
  },
  {
    image: "/lennart-erschler.jpg",
    alt: "Website des Künstlers Lennart Erschler",
    meta: "02/2025 – 03/2025 · Teamprojekt",
    title: "Frontend-Entwicklung (kunst-artlenn.com)",
    text: "Abschlussprojekt im Frontend-Bootcamp für einen realen Kunden aus dem Kunstbereich in München – Umsetzung des Headers und mehrerer Seiten.",
    tech: ["React", "JavaScript", "CSS", "Responsive Design", "Figma"],
    website: "https://www.kunst-artlenn.com/",
    repo: "https://github.com/FereshteShahi/Kunstprojekt-Lennart-Erschler",
  },
  {
    image: "/Reservations System.png",
    alt: "Symbolbild des Reservierungssystems",
    meta: "Webanwendung",
    title: "Reservierungssystem",
    text: "Website mit Registrierung und Login, auf der man Termine erstellen und löschen kann – mit automatischer E-Mail-Benachrichtigung an die Psychologin.",
    tech: ["Next.js", "PostgreSQL", "REST-APIs", "TypeScript", "Figma", "Tailwind CSS", "EmailJS"],
    repo: "https://github.com/FereshteShahi/Booking-System-Backend",
  },
]

const education: Entry[] = [
  {
    date: "09/2024 – 08/2025",
    title: "Full-Stack Development Weiterbildung",
    place: "ReDi School of Digital Integration, München",
    points: [
      "Intensives Vollzeit-Bootcamp mit JavaScript, TypeScript, React, Next.js, Node.js und SQL.",
      "Praxisnahe Full-Stack-Projekte mit Git, Docker, REST-APIs und agilen Methoden.",
      "Erfolgreicher Abschluss mit IHK-Zertifikat.",
    ],
  },
  {
    date: "12/2013 – 06/2016",
    title: "Software Engineering Studium",
    place: "Azad University, Iran",
    points: [
      "Schwerpunkte: Programmierung (C++, C#), Algorithmen und Software Engineering.",
      "Von der ZAB in Deutschland auf Berufsfachschulebene anerkannt.",
    ],
  },
]

type ShortEntry = { date: string; title: string; place: string }

const courses: ShortEntry[] = [
  { date: "01/2026 – 06/2026", title: "Englischkurs (B1–C1)", place: "Learning Digital" },
  { date: "09/2025 – 02/2026", title: "Weiterbildung und Jobcoaching", place: "DAA" },
  { date: "01/2019 – 07/2024", title: "Integrations- und Deutschkurse (B1–C1)", place: "Volkshochschule" },
]

const volunteering: ShortEntry[] = [
  { date: "10/2025 – 11/2026", title: "Condrobs e.V., Familienzentrum Ramersdorf", place: "Freiwillige Unterstützung" },
  { date: "02/2025", title: "BayCode 2025, Bayern", place: "Freiwillige Mitarbeit" },
]

const external = { target: "_blank", rel: "noopener noreferrer" }

function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`chip ${className}`}>{children}</span>
  )
}

function EntryCard({ entry }: { entry: Entry }) {
  return (
    <article className="surface-card grid gap-5 p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10 md:p-8">
      <div>
        <p className="entry-date">{entry.date}</p>
        <h3 className="mt-1 text-xl font-bold text-ink">{entry.title}</h3>
        <p className="text-slate-600">{entry.place}</p>
      </div>
      <div>
        <ul className="list-disc space-y-2 pl-5">
          {entry.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {entry.tech && <p className="mt-4 font-mono text-sm text-tech">{entry.tech.join(" · ")}</p>}
      </div>
    </article>
  )
}

function ShortList({ title, items }: { title: string; items: ShortEntry[] }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-ink">{title}</h3>
      <ul className="mt-3 divide-y divide-slate-200">
        {items.map((item) => (
          <li key={item.title} className="flex flex-wrap justify-between gap-x-4 py-2">
            <span>
              <span className="font-bold text-ink">{item.title}</span>
              <span className="text-slate-600"> · {item.place}</span>
            </span>
            <span className="entry-date">{item.date}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  // Menü schließen bei Klick außerhalb oder mit Escape
  useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [menuOpen])

  return (
    <div id="home" className="min-h-screen bg-page text-[17px] leading-relaxed text-slate-800">
      <header ref={headerRef} className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="page-container flex h-20 items-center justify-between">
          <a href="#home" className="flex items-center gap-2 text-lg font-bold text-ink focus-ring">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" aria-hidden="true" />
            Fereshte Shahi
          </a>

          <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-ink hover:text-brand focus-ring">
                {item.label}
              </a>
            ))}
          </nav>

          <a href={CV_FILE} download className="btn btn-dark max-lg:hidden">
            <Download className="h-4 w-4" aria-hidden="true" />
            Lebenslauf
          </a>

          <button
            type="button"
            className="rounded-full p-2 text-ink lg:hidden focus-ring"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile Navigation"
            className="flex flex-col gap-1 border-t border-slate-200 px-5 py-4 lg:hidden"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="rounded-lg px-3 py-2 text-ink transition-colors hover:bg-sky-hero hover:text-brand-dark focus-ring" onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href={CV_FILE} download className="btn btn-dark mt-2">
              <Download className="h-4 w-4" aria-hidden="true" />
              Lebenslauf
            </a>
          </nav>
        )}
      </header>

      <main>
        <section className="bg-sky-hero">
          <div className="page-container grid items-center gap-12 py-12 md:grid-cols-[minmax(0,1fr)_340px] md:py-16">
            <div>
              <div className="flex flex-wrap gap-2">
                <Chip className="bg-white">Full-Stack-Entwicklerin · München</Chip>
                <Chip className="bg-white font-mono">React · TypeScript · Next.js</Chip>
              </div>
              <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-[56px]">
                Hallo, ich bin Fereshte.
              </h1>
              <p className="mt-5 max-w-xl text-lg">
                Ich entwickle Webanwendungen mit React, TypeScript und Next.js – vom Figma-Entwurf bis zum Livegang. Mit
                UX-Verständnis und gezieltem Einsatz von Claude Code.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#work" className="btn btn-dark">
                  Meine Projekte ansehen
                </a>
                <a href="#contact" className="btn btn-light">
                  Kontakt aufnehmen
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[340px] rounded-3xl bg-white p-5">
              <Image
                src="/Fereshte-Shahi.jpg"
                alt="Porträt von Fereshte Shahi"
                width={552}
                height={523}
                priority
                className="aspect-[15/14] w-full rounded-2xl object-cover brightness-105 saturate-[.95]"
              />
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <p className="leading-snug">
                  <span className="block font-bold text-ink">Fereshte Shahi</span>
                  <span className="text-[15px] text-brand-dark">Full-Stack-Entwicklerin</span>
                </p>
                <span className="flex items-center gap-2 rounded-full bg-sky-soft px-3 py-1 text-sm font-bold text-ink">
                  <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                  Verfügbar
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 py-7 md:py-8">
          <div className="page-container">
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="surface-card p-6 md:p-9 lg:col-span-2">
                <h2 className="section-heading">Über mich</h2>
                <p className="mt-4">
                  Junior Full-Stack-Entwicklerin mit Fokus auf React, TypeScript und Next.js. Praktische Erfahrung
                  bringe ich aus dem Digitalschmiede-Fellowship beim StMUK, einem Frontend-Praktikum und zwei live
                  geschalteten Kundenprojekten mit. Dabei verbinde ich UX-Verständnis mit einer sauberen, responsiven
                  Umsetzung von Figma-Designs.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-5">
                  <span className="mr-1 font-bold text-ink">Sprachen:</span>
                  {languages.map((language) => (
                    <Chip key={language}>{language}</Chip>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-sky-card p-6 md:p-8">
                <h2 className="section-heading">Schwerpunkte</h2>
                <div className="mt-4 space-y-3">
                  {focusAreas.map((area) => (
                    <div key={area.title} className="rounded-2xl bg-white px-5 py-4">
                      <h3 className="text-xl font-bold text-ink">{area.title}</h3>
                      <p className="text-base text-slate-600">{area.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map(({ icon: Icon, title, text }) => (
                <div key={title} className="surface-card p-6">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                    <Icon className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                    {title}
                  </h3>
                  <p className="mt-2 text-base text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-20 bg-sky-tint py-7 md:py-8">
          <div className="page-container">
            <h2 className="section-heading mb-4">Berufserfahrung</h2>
            <div className="space-y-4">
              {experience.map((entry) => (
                <EntryCard key={entry.title} entry={entry} />
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-20 py-7 md:py-8">
          <div className="page-container">
            <h2 className="section-heading mb-4">Projekte</h2>
            <div className="space-y-4">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="surface-card grid overflow-hidden md:grid-cols-[330px_minmax(0,1fr)]"
                >
                  <div className="relative aspect-[11/12] md:aspect-auto md:h-full md:min-h-[270px]">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(min-width: 768px) 330px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-6 md:p-8">
                    <p className="entry-date">{project.meta}</p>
                    <h3 className="mt-1 text-xl font-bold text-ink [overflow-wrap:anywhere]">{project.title}</h3>
                    <p className="mt-2">{project.text}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Chip key={tech} className="font-mono">
                          {tech}
                        </Chip>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-bold text-brand">
                      {project.website && (
                        <a
                          href={project.website}
                          {...external}
                          aria-label={`Webseite: ${project.title}`}
                          className="text-link"
                        >
                          Webseite
                        </a>
                      )}
                      <a
                        href={project.repo}
                        {...external}
                        aria-label={`GitHub Repository: ${project.title}`}
                        className="text-link"
                      >
                        GitHub Repository
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="scroll-mt-20 bg-sky-tint py-7 md:py-8">
          <div className="page-container">
            <h2 className="section-heading mb-4">Ausbildung</h2>
            <div className="space-y-4">
              {education.map((entry) => (
                <EntryCard key={entry.title} entry={entry} />
              ))}
            </div>
            <div className="surface-card mt-4 grid gap-8 p-6 md:grid-cols-2 md:gap-10 md:p-8">
              <ShortList title="Kurse" items={courses} />
              <ShortList title="Ehrenamt" items={volunteering} />
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 pb-12 pt-7 md:pt-8">
          <div className="page-container">
            <div className="flex flex-col gap-6 rounded-3xl bg-sky-hero p-7 md:p-12 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="section-heading">Kontakt</h2>
                <a href={`mailto:${EMAIL}`} className="mt-2 block hover:underline focus-ring">
                  {EMAIL}
                </a>
                <p>München, Deutschland</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={`mailto:${EMAIL}`} className="btn btn-dark">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  E-Mail schreiben
                </a>
                <a href={LINKEDIN} {...external} className="btn btn-light">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
                <a href={GITHUB} {...external} className="btn btn-light">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="pb-8 text-center text-[15px]">© {new Date().getFullYear()} Fereshte Shahi</footer>
    </div>
  )
}
