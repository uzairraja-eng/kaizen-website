"use client";

import { FormEvent, useMemo, useState } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import {
  aboutCapabilities,
  contactDetails,
  landingSections,
  navItems,
  projects,
  serviceDetails,
  stats,
  strengths,
  testimonials,
} from "@/lib/site-data";

const fadeUp: Pick<
  HTMLMotionProps<"div">,
  "initial" | "whileInView" | "viewport" | "transition"
> = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-90px" },
  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
};

function SectionIntro({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  light?: boolean;
}) {
  return (
    <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
      <p
        className={`text-sm font-semibold uppercase tracking-[0.24em] ${light ? "text-cyanline" : "text-ocean"}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      <p
        className={`mt-5 text-base leading-8 sm:text-lg ${light ? "text-slate-300" : "text-slate-600"}`}
      >
        {description}
      </p>
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-midnight/85 backdrop-blur-2xl">
      <nav
        className="section-shell flex h-20 items-center justify-between"
        aria-label="Primary navigation"
      >
        <a
          href="/#home"
          className="flex items-center gap-3"
          aria-label="Kaixen home"
        >
          <span className="grid h-11 w-11 place-items-center rounded bg-gradient-to-br from-ocean to-cyanline text-lg font-black text-white shadow-glow">
            K
          </span>
          <span className="leading-tight">
            <span className="block text-base font-semibold text-white">
              Kaixen
            </span>
            <span className="block text-xs font-medium uppercase tracking-[0.22em] text-cyanline">
              Business Services
            </span>
          </span>
        </a>
        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-200 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="/#contact"
          className="hidden items-center gap-2 rounded border border-cyanline/40 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15 lg:inline-flex"
        >
          Contact Us <ArrowRight size={16} />
        </a>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded border border-white/15 text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-midnight px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2 text-base font-medium text-slate-100 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-midnight pt-20 text-white"
    >
      <img
        src="/images/kaizen-global-tech.svg"
        alt="Global enterprise technology operations center"
        className="absolute inset-0 h-full w-full object-cover opacity-75"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#07111f_0%,rgba(7,17,31,0.92)_38%,rgba(7,17,31,0.35)_100%)]" />
      <div className="absolute inset-0 dark-grid opacity-70" />
      <div className="section-shell relative flex min-h-[calc(100vh-5rem)] items-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Software, Tax Filing & Accounting Services
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            Kaixen helps businesses launch custom software, file taxes with
            confidence, and keep accounting records clear through one dependable
            service partner.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded bg-white px-6 py-4 text-sm font-bold text-midnight shadow-glow transition hover:-translate-y-0.5 hover:bg-cyan-50"
            >
              Contact Us <ArrowRight size={18} />
            </a>
            <a
              href="mailto:info@kaixenoutsourcing.com?subject=Free%20Consultation%20Request"
              className="inline-flex items-center justify-center gap-2 rounded border border-cyanline/50 bg-cyanline/10 px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cyanline/15"
            >
              Get Free Consultation <Mail size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div {...fadeUp}>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ocean">
            About Kaixen
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink text-balance sm:text-5xl">
            Business support built for software, tax, and accounting needs.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Kaixen helps individuals and businesses manage important work with
            clarity and confidence. Our team supports custom software
            development, tax filing, bookkeeping, reconciliations, reports, and
            practical business services that keep daily operations organized.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {aboutCapabilities.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-ocean" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div {...fadeUp} className="glass-panel rounded p-6 shadow-card">
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded bg-white p-6 shadow-sm">
                <p className="text-4xl font-semibold text-ocean">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded bg-midnight p-6 text-white">
            <contactDetails.launchIcon
              className="mb-5 text-cyanline"
              size={34}
            />
            <h3 className="text-xl font-semibold">
              Organized, service-focused, and built around your business.
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Every engagement is handled with clear communication, careful
              document handling, reliable delivery, and practical guidance from
              start to finish.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <>
      {landingSections.map((section, index) => {
        const Icon = section.icon;
        const isEven = index % 2 === 0;

        return (
          <section
            key={section.id}
            id={section.id}
            className={`section-padding ${isEven ? "bg-slate-50" : "bg-white"}`}
          >
            <div
              className={`section-shell grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] ${
                isEven ? "" : "lg:[&>*:first-child]:order-2"
              }`}
            >
              <motion.div {...fadeUp}>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ocean">
                  {section.eyebrow}
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink text-balance sm:text-5xl">
                  {section.title}
                </h2>
                <p className="mt-6 text-lg leading-8 text-slate-600">
                  {section.description}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  {section.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  href={section.href}
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded bg-ocean px-6 py-4 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  {section.linkLabel} <ArrowRight size={18} />
                </a>
              </motion.div>
              <motion.a
                {...fadeUp}
                href={section.href}
                className="group block rounded border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-ocean/40"
                aria-label={section.linkLabel}
              >
                <div className="flex items-center justify-between gap-6 border-b border-slate-200 pb-6">
                  <div className="grid h-16 w-16 place-items-center rounded bg-blue-50 text-ocean transition group-hover:bg-ocean group-hover:text-white">
                    <Icon size={31} />
                  </div>
                  <ArrowRight
                    size={26}
                    className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-ocean"
                  />
                </div>
                <div className="mt-7 grid gap-4">
                  {section.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-700"
                    >
                      <CheckCircle2 size={18} className="shrink-0 text-ocean" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="mt-7 text-sm font-bold text-ocean">
                  Click to open full details
                </p>
              </motion.a>
            </div>
          </section>
        );
      })}
    </>
  );
}

function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-midnight text-white">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Why Choose Us"
          title="Enterprise-grade delivery with responsive human support."
          description="Kaixen combines technical maturity, operational speed, and practical consulting for businesses that cannot afford fragile systems."
          light
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="rounded border border-white/10 bg-white/[0.06] p-5 transition hover:bg-white/[0.09]"
            >
              <item.icon className="text-cyanline" size={28} />
              <p className="mt-5 text-lg font-semibold">{item.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GlobalPresence() {
  const dots = [
    { label: "North America", x: "22%", y: "38%" },
    { label: "Greenland", x: "38%", y: "20%" },
    { label: "Europe", x: "51%", y: "36%" },
    { label: "Africa", x: "53%", y: "58%" },
    { label: "Middle East", x: "60%", y: "48%" },
    { label: "Asia Pacific", x: "74%", y: "48%" },
    { label: "South America", x: "34%", y: "67%" },
    { label: "Oceania", x: "82%", y: "72%" },
  ];
  return (
    <section className="section-padding bg-white">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div {...fadeUp}>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ocean">
            Global Presence
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink text-balance sm:text-5xl">
            Service support for clients across international regions.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            We support clients with remote-first software delivery, tax filing
            coordination, accounting records, reporting, and clear business
            communication across different operating regions.
          </p>
        </motion.div>
        <motion.div
          {...fadeUp}
          className="relative overflow-hidden rounded bg-midnight p-5 shadow-glow"
        >
          <div className="absolute inset-0 dark-grid opacity-60" />
          <svg
            viewBox="0 0 900 460"
            className="relative h-auto w-full"
            role="img"
            aria-label="Animated global service coverage map"
          >
            <path
              d="M115 138l95-38 95 28 58 72-82 50-118-18-64-44z"
              fill="#16345f"
              opacity=".92"
            />
            <path
              d="M286 92l46-74 85 38-34 72-73 16z"
              fill="#1d4f87"
              opacity=".8"
            />
            <path
              d="M382 152l95-28 104 45-31 80-99 34-79-45z"
              fill="#194775"
              opacity=".9"
            />
            <path
              d="M496 260l67-18 69 53-22 95-79 12-52-63z"
              fill="#14355f"
              opacity=".88"
            />
            <path
              d="M596 153l145-25 91 63-60 92-161-20-47-62z"
              fill="#1a4e84"
              opacity=".9"
            />
            <path
              d="M716 312l75 12 52 48-62 42-79-20z"
              fill="#1a4e84"
              opacity=".85"
            />
            <path
              d="M276 252l74 55-24 113-55-24-33-82z"
              fill="#16345f"
              opacity=".9"
            />
            <path
              d="M142 238c150-80 316-83 496-24 54 18 104 42 152 70"
              fill="none"
              stroke="#3ed8ff"
              strokeWidth="2"
              opacity=".45"
            />
            <path
              d="M235 332c141-51 280-42 417 30"
              fill="none"
              stroke="#0a5dff"
              strokeWidth="2"
              opacity=".55"
            />
            {dots.map((dot, index) => (
              <g
                key={dot.label}
                style={{
                  transformOrigin: `${dot.x} ${dot.y}`,
                  animationDelay: `${index * 0.25}s`,
                }}
                className="map-dot"
              >
                <circle
                  cx={dot.x}
                  cy={dot.y}
                  r="9"
                  fill="#3ed8ff"
                  opacity=".22"
                />
                <circle cx={dot.x} cy={dot.y} r="4" fill="#ffffff" />
              </g>
            ))}
          </svg>
        </motion.div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-padding bg-slate-50">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Portfolio"
          title="Service experience across software, tax, and accounting work."
          description="Representative service categories that reflect the practical outcomes Kaixen delivers for businesses and individual clients."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              {...fadeUp}
              className="rounded border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-semibold text-ocean">
                {project.category}
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-ink">
                {project.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {project.description}
              </p>
              <p className="mt-8 rounded bg-slate-100 px-4 py-3 text-sm font-bold text-midnight">
                {project.metrics}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];
  return (
    <section className="section-padding bg-white">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Testimonials"
          title="Trusted by teams that value clarity, speed, and reliability."
          description="Professional feedback from client scenarios across software, tax filing, and accounting support."
        />
        <motion.div
          {...fadeUp}
          className="mx-auto mt-12 max-w-4xl rounded bg-midnight p-8 text-white shadow-glow sm:p-10"
        >
          <p className="text-2xl font-medium leading-10 text-balance">
            &quot;{item.quote}&quot;
          </p>
          <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="mt-1 text-sm text-slate-300">{item.role}</p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() =>
                  setActive(
                    (active + testimonials.length - 1) % testimonials.length,
                  )
                }
                className="grid h-11 w-11 place-items-center rounded border border-white/15 text-white hover:bg-white/10"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => setActive((active + 1) % testimonials.length)}
                className="grid h-11 w-11 place-items-center rounded border border-white/15 text-white hover:bg-white/10"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");
    window.location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(`Website inquiry from ${name || "Kaixen website visitor"}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    setSent(true);
  };
  return (
    <section id="contact" className="section-padding bg-midnight text-white">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div {...fadeUp}>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyanline">
            Contact
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Start a conversation with Kaixen.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Share your software, tax filing, or accounting requirement and our
            team will respond with a practical next step.
          </p>
          <div className="mt-9 grid gap-4">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={contactDetails.whatsapp}
              className="flex items-center gap-4 rounded border border-white/10 bg-white/[0.06] p-5 hover:bg-white/[0.1]"
            >
              <MessageCircle className="text-cyanline" />
              <span>
                <span className="block font-semibold">WhatsApp</span>
                <span className="text-sm text-slate-300">
                  {contactDetails.phoneLabel}
                </span>
              </span>
            </a>
            <a
              href={`mailto:${contactDetails.email}`}
              className="flex items-center gap-4 rounded border border-white/10 bg-white/[0.06] p-5 hover:bg-white/[0.1]"
            >
              <Mail className="text-cyanline" />
              <span>
                <span className="block font-semibold">Company Email</span>
                <span className="text-sm text-slate-300">
                  {contactDetails.email}
                </span>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded border border-white/10 bg-white/[0.06] p-5">
              <MapPin className="text-cyanline" />
              <span>
                <span className="block font-semibold">Office Details</span>
                <span className="text-sm text-slate-300">
                  {contactDetails.office}
                </span>
              </span>
            </div>
          </div>
        </motion.div>
        <motion.form
          {...fadeUp}
          onSubmit={handleSubmit}
          className="rounded bg-white p-6 text-ink shadow-glow sm:p-8"
        >
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm font-semibold">
              Name
              <input
                name="name"
                required
                className="rounded border border-slate-200 px-4 py-3 outline-none transition focus:border-ocean focus:ring-4 focus:ring-blue-100"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Email
              <input
                name="email"
                type="email"
                required
                className="rounded border border-slate-200 px-4 py-3 outline-none transition focus:border-ocean focus:ring-4 focus:ring-blue-100"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Message
              <textarea
                name="message"
                required
                rows={6}
                className="resize-none rounded border border-slate-200 px-4 py-3 outline-none transition focus:border-ocean focus:ring-4 focus:ring-blue-100"
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded bg-ocean px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Send Message <Send size={17} />
          </button>
          {sent && (
            <p className="mt-4 text-sm font-medium text-ocean">
              Opening your email app with the message prepared.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);
  return (
    <footer className="bg-[#050b14] py-12 text-white">
      <div className="section-shell grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded bg-gradient-to-br from-ocean to-cyanline font-black">
              K
            </span>
            <span className="font-semibold">Kaixen</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
            Software development, tax filing, accounting, and practical business
            support for modern clients.
          </p>
        </div>
        <div>
          <p className="font-semibold">Quick Links</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-400">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold">Services</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-400">
            {landingSections.map((service) => (
              <a
                key={service.id}
                href={service.href}
                className="hover:text-white"
              >
                {service.eyebrow}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold">Social</p>
          <div className="mt-4 flex gap-3">
            {["in"].map((label) => (
              <a
                key={label}
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.linkedin.com/company/kaizan-outsourcing/"
                className="grid h-10 w-10 place-items-center rounded border border-white/10 text-sm font-bold text-slate-300 hover:bg-white/10"
                aria-label={`Kaixen ${label}`}
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="#"
            className="mt-6 inline-block text-sm text-slate-400 hover:text-white"
          >
            Privacy Policy
          </a>
        </div>
      </div>
      <div className="section-shell mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
        Copyright © {year} Kaixen. All rights reserved.
      </div>
    </footer>
  );
}

export default function KaizenWebsite() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <GlobalPresence />
        <Projects />
        {/* <Testimonials /> */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export function ServiceDetailPage({
  serviceKey,
}: {
  serviceKey: keyof typeof serviceDetails;
}) {
  const service = serviceDetails[serviceKey];
  const Icon = service.icon;

  return (
    <>
      <Navbar />
      <main className="bg-white">
        <section className="relative overflow-hidden bg-midnight pt-28 text-white sm:pt-32">
          <img
            src={service.heroImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#07111f_0%,rgba(7,17,31,0.94)_48%,rgba(7,17,31,0.45)_100%)]" />
          <div className="absolute inset-0 dark-grid opacity-60" />
          <div className="section-shell relative py-20 sm:py-24">
            <a
              href={`/#${serviceKey}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyanline hover:text-white"
            >
              <ArrowLeft size={17} /> Back to section
            </a>
            <div className="mt-8 grid max-w-5xl gap-7">
              <div className="grid h-16 w-16 place-items-center rounded bg-white text-ocean shadow-glow">
                <Icon size={32} />
              </div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyanline">
                {service.eyebrow}
              </p>
              <h1 className="max-w-4xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
                {service.title}
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
                {service.summary}
              </p>
              <a
                href="/#contact"
                className="inline-flex w-fit items-center justify-center gap-2 rounded bg-white px-6 py-4 text-sm font-bold text-midnight shadow-glow transition hover:-translate-y-0.5 hover:bg-cyan-50"
              >
                {service.cta} <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <motion.div {...fadeUp}>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ocean">
                Overview
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink text-balance sm:text-5xl">
                What this service includes
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                {service.overview}
              </p>
            </motion.div>
            <motion.div
              {...fadeUp}
              className="grid gap-4 sm:grid-cols-2"
            >
              {service.services.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded border border-slate-200 bg-slate-50 p-5 text-sm font-semibold leading-6 text-slate-700"
                >
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-ocean" />
                  {item}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="section-padding bg-slate-50">
          <div className="section-shell">
            <SectionIntro
              eyebrow="Process"
              title="Simple steps, clear communication, reliable delivery."
              description="Each engagement is handled with practical discovery, organized execution, and ongoing support after delivery."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {service.process.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="rounded border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <p className="grid h-11 w-11 place-items-center rounded bg-blue-50 text-sm font-black text-ocean">
                    {index + 1}
                  </p>
                  <h3 className="mt-5 text-xl font-semibold text-ink">
                    {step}
                  </h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-midnight py-16 text-white">
          <div className="section-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyanline">
                Ready
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Let&apos;s talk about your requirement.
              </h2>
            </div>
            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded bg-white px-6 py-4 text-sm font-bold text-midnight transition hover:-translate-y-0.5 hover:bg-cyan-50"
            >
              Contact Us <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
