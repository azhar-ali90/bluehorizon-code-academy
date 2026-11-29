import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Code2, Menu, X, Layout, Braces, Atom, Users, Award, Clock, Mail, MapPin, Phone, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Azhar Web Academy — Learn Web Development" },
      { name: "description", content: "Hands-on courses in HTML, CSS, JavaScript and React for aspiring web developers." },
      { property: "og:title", content: "Azhar Web Academy — Learn Web Development" },
      { property: "og:description", content: "Hands-on courses in HTML, CSS, JavaScript and React for aspiring web developers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const links = [
  { href: "#home", label: "Home" },
  { href: "#courses", label: "Courses" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const courses = [
  { icon: Layout, title: "HTML & CSS Foundations", text: "Build beautiful, accessible, responsive pages from scratch with modern layout techniques.", level: "Beginner", weeks: "6 weeks" },
  { icon: Braces, title: "JavaScript Essentials", text: "Master variables, functions, the DOM and async code to make your websites interactive.", level: "Intermediate", weeks: "8 weeks" },
  { icon: Atom, title: "React & Modern Frontend", text: "Create fast, component-based web apps with React, routing and real-world projects.", level: "Advanced", weeks: "10 weeks" },
];

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please write a message").max(1000),
});

function Index() {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const r = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      setSent(false);
      return;
    }
    setErrors({});
    setSent(true);
    form.reset();
  }

  const input = "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-hidden focus:border-primary focus:ring-3 focus:ring-primary/20";

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-50 border-b border-primary-foreground/10 bg-navy-deep/90 text-primary-foreground backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" className="flex items-center gap-2 text-lg font-bold">
            <Code2 className="h-6 w-6 text-sky" /> Azhar Web Academy
          </a>
          <ul className="hidden items-center gap-8 text-sm md:flex">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="text-primary-foreground/80 transition-colors hover:text-sky">{l.label}</a></li>
            ))}
          </ul>
          <a href="#contact" className="hidden rounded-lg bg-primary-foreground px-4 py-2 text-sm font-semibold text-navy md:inline-block">Enroll</a>
          <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        {open && (
          <ul className="space-y-1 border-t border-primary-foreground/10 px-5 py-3 md:hidden">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block py-2">{l.label}</a></li>
            ))}
          </ul>
        )}
      </header>

      <section id="home" className="bg-hero scroll-mt-20 text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:py-32">
          <div>
            <span className="inline-block rounded-full border border-sky/40 px-3 py-1 text-xs font-medium text-sky">New cohort starting soon</span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Learn to build the <span className="text-sky">web</span> of tomorrow.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-primary-foreground/75">
              Project-based web development courses that take you from your first line of HTML to shipping full React apps.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#courses" className="inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-6 py-3 font-semibold text-navy shadow-card transition-transform hover:-translate-y-0.5">
                Get Started <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#about" className="rounded-lg border border-primary-foreground/30 px-6 py-3 font-semibold transition-colors hover:bg-primary-foreground/10">Learn more</a>
            </div>
          </div>
          <div className="rounded-2xl border border-primary-foreground/10 bg-navy-deep/70 p-6 font-mono text-sm shadow-card">
            <div className="mb-4 flex gap-2"><span className="h-3 w-3 rounded-full bg-destructive" /><span className="h-3 w-3 rounded-full bg-chart-4" /><span className="h-3 w-3 rounded-full bg-chart-2" /></div>
            <pre className="overflow-x-auto leading-7 text-primary-foreground/85">{`function App() {
  return (
    <h1>Hello, Developer!</h1>
  );
}

// Your journey starts here 🚀`}</pre>
          </div>
        </div>
      </section>

      <section id="courses" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Courses</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Everything you need to go pro</h2>
            <p className="mt-4 text-muted-foreground">Three focused tracks, each packed with real projects and mentor feedback.</p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {courses.map((c) => (
              <article key={c.title} className="group rounded-2xl border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground"><c.icon className="h-6 w-6" /></div>
                <h3 className="mt-6 text-xl font-semibold">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                <div className="mt-6 flex justify-between border-t pt-4 text-xs font-medium text-muted-foreground">
                  <span>{c.level}</span><span>{c.weeks}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 bg-secondary py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">About us</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Teaching code the way it's used in the real world</h2>
            <p className="mt-5 text-muted-foreground">Azhar Web Academy was founded by working developers who believe the best way to learn is by building. Our courses combine short lessons, hands-on projects and friendly mentors so you gain skills employers actually want.</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[{ i: Users, n: "5,000+", t: "Students" }, { i: Award, n: "95%", t: "Satisfaction" }, { i: Clock, n: "24/7", t: "Access" }].map((s) => (
              <div key={s.t} className="rounded-2xl bg-card p-5 text-center shadow-card">
                <s.i className="mx-auto h-6 w-6 text-primary" />
                <div className="mt-3 text-2xl font-bold">{s.n}</div>
                <div className="text-xs text-muted-foreground">{s.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Contact us</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Have a question? Let's talk.</h2>
            <p className="mt-4 text-muted-foreground">Send us a message and our team will get back to you within one business day.</p>
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-center gap-3"><Mail className="h-5 w-5 text-primary" /> hello@azharweb.academy</li>
              <li className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary" /> +1 (555) 123-4567</li>
              <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" /> Online, worldwide</li>
            </ul>
          </div>
          <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border bg-card p-8 shadow-card">
            {(["name", "email"] as const).map((f) => (
              <div key={f}>
                <label htmlFor={f} className="mb-1 block text-sm font-medium capitalize">{f}</label>
                <input id={f} name={f} type={f === "email" ? "email" : "text"} maxLength={f === "name" ? 100 : 255} className={input} />
                {errors[f] && <p className="mt-1 text-xs text-destructive">{errors[f]}</p>}
              </div>
            ))}
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium">Message</label>
              <textarea id="message" name="message" rows={5} maxLength={1000} className={input} />
              {errors["message"] && <p className="mt-1 text-xs text-destructive">{errors["message"]}</p>}
            </div>
            <button type="submit" className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-colors hover:bg-navy">Send message</button>
            {sent && <p className="text-center text-sm text-primary">Thanks! Your message has been received.</p>}
          </form>
        </div>
      </section>

      <footer className="bg-navy-deep text-primary-foreground/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm md:flex-row">
          <a href="#home" className="flex items-center gap-2 font-bold text-primary-foreground"><Code2 className="h-5 w-5 text-sky" /> Azhar Web Academy</a>
          <ul className="flex gap-6">{links.map((l) => <li key={l.href}><a href={l.href} className="hover:text-sky">{l.label}</a></li>)}</ul>
          <div className="text-center md:text-right">
            <p>© {new Date().getFullYear()} Azhar Web Academy</p>
            <p className="mt-1 text-xs text-primary-foreground/50">Created by Azhar Ali</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
