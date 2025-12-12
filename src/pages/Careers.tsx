import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, Briefcase, MapPin, Clock, Globe, ArrowRight, Users, Flame } from "lucide-react";

type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";

interface Job {
  title: string;
  department: string;
  location: string;
  type: JobType;
  description: string;
}

const benefits = [
  {
    title: "Work with top creatives & innovators",
    description: "Collaborate with pioneering storytellers, technologists, and visionaries across our studios.",
    icon: Sparkles,
  },
  {
    title: "Opportunities for talent growth",
    description: "Structured mentorship, workshops, and labs to stretch your craft and sharpen your edge.",
    icon: Flame,
  },
  {
    title: "Community-driven culture",
    description: "Build with a collective that uplifts communities and champions meaningful collaboration.",
    icon: Users,
  },
  {
    title: "Flexible, modern work environment",
    description: "Hybrid-friendly teams, crafted workflows, and tools that respect focus and flow.",
    icon: Globe,
  },
  {
    title: "Meaningful impact on society",
    description: "Create experiences that empower youth, inspire creatives, and drive social transformation.",
    icon: Briefcase,
  },
  {
    title: "Access to mentorship & incubation",
    description: "Tap into venture labs, creative incubators, and seasoned guides across disciplines.",
    icon: Clock,
  },
];

const jobs: Job[] = [
  {
    title: "Lead Creative Producer",
    department: "Media & Content",
    location: "Nairobi",
    type: "Full-time",
    description: "Own cinematic storytelling across films, branded content, and campaign rollouts.",
  },
  {
    title: "Product Designer, Innovation Lab",
    department: "Product & Design",
    location: "Remote",
    type: "Full-time",
    description: "Shape multi-platform experiences for new digital products and cultural tech pilots.",
  },
  {
    title: "Community Programs Coordinator",
    department: "Community & Partnerships",
    location: "Nairobi",
    type: "Contract",
    description: "Design and deliver community activations, youth programs, and partner initiatives.",
  },
  {
    title: "Brand Strategist",
    department: "Brand & Communications",
    location: "Hybrid",
    type: "Part-time",
    description: "Craft positioning, narratives, and go-to-market playbooks for our studios and partners.",
  },
  {
    title: "Software Engineer, Creative Tools",
    department: "Technology",
    location: "Remote",
    type: "Full-time",
    description: "Build performant, creator-first applications that power media, music, and community stacks.",
  },
  {
    title: "Operations Associate",
    department: "Operations",
    location: "Nairobi",
    type: "Full-time",
    description: "Keep our hubs running smoothly with precision, care, and a maker-first mindset.",
  },
];

const detailedTemplate = {
  title: "Senior Creative Technologist",
  about:
    "You will pioneer cinematic, interactive experiences that merge design, code, and storytelling across our studios.",
  responsibilities: [
    "Prototype immersive experiences for media, music, and live community moments.",
    "Ship production-ready features with designers, producers, and engineers.",
    "Explore emerging tech (AI, realtime, spatial) and translate it into usable tools.",
    "Ensure accessibility, performance, and a cohesive brand tone in every release.",
  ],
  requirements: [
    "5+ years building interactive digital products or installations.",
    "Proficiency in modern JS frameworks plus creative coding tools.",
    "A portfolio showing shipped experiences with visual finesse.",
  ],
  preferred: ["Experience with realtime engines or WebGL", "Motion or sound design literacy", "Familiarity with design systems"],
  benefits: ["Health coverage & wellness support", "Learning stipends and conference access", "Hybrid flexibility and creative labs"],
};

const cultureCards = [
  {
    title: "Creative Labs",
    description: "Hands-on experimentation with film, audio, XR, and live storytelling.",
    image:
      "https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Community Impact",
    description: "Programs that mentor youth, uplift local creators, and mobilize volunteers.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Innovation Sprints",
    description: "Cross-functional teams shipping pilots for music tech, media, and platforms.",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Studios & Sets",
    description: "Cinematic spaces with warm lighting, matte textures, and precise craft.",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
  },
];

const internshipHighlights = [
  "Production assistant tracks inside film, audio, and content studios.",
  "Innovation fellowships building prototypes with our tech and product teams.",
  "Community & events residencies powering youth programs and cultural rollouts.",
];

const Careers = () => {
  const [filters, setFilters] = useState({
    location: "All",
    department: "All",
    type: "All",
  });

  const locations = useMemo(() => ["All", ...new Set(jobs.map((job) => job.location))], []);
  const departments = useMemo(() => ["All", ...new Set(jobs.map((job) => job.department))], []);
  const types: (JobType | "All")[] = useMemo(() => ["All", ...new Set(jobs.map((job) => job.type))], []);

  const filteredJobs = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (filters.location === "All" || job.location === filters.location) &&
          (filters.department === "All" || job.department === filters.department) &&
          (filters.type === "All" || job.type === filters.type)
      ),
    [filters]
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero / Page Header */}
      <section className="relative overflow-hidden pt-24 pb-24 md:pb-28">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-urchin-dark via-urchin-taupe/40 to-urchin-dark" />
          <div className="absolute inset-0 opacity-60 mix-blend-screen bg-[radial-gradient(circle_at_20%_20%,rgba(193,170,144,0.25),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(193,170,144,0.18),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(102,77,55,0.35),transparent_40%)]" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />
        </div>

        <div className="container relative mx-auto px-4 md:px-6 flex flex-col items-center text-center gap-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/70 px-4 py-2 text-xs uppercase tracking-[0.3em] text-foreground/70 backdrop-blur">
            <span className="inline-block h-2 w-2 rounded-full bg-accent shadow-[0_0_20px_rgba(193,170,144,0.4)]" />
            Careers & Opportunities
          </div>

          <div className="max-w-4xl space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
              Careers & Opportunities
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
              Join a community of innovators, creatives, and changemakers shaping the future.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-[0_10px_40px_rgba(193,170,144,0.35)] hover:shadow-[0_12px_48px_rgba(193,170,144,0.45)] transition-all duration-300 flex items-center gap-2">
              View Open Roles
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-6 py-3 rounded-full border border-border/50 bg-background/60 text-foreground/80 hover:text-accent transition-colors duration-300">
              Submit General Application
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-4xl pt-4">
            {[
              { label: "Studios & Labs", value: "Media, Tech, Community" },
              { label: "Work Modes", value: "Hybrid • Remote • On-site" },
              { label: "Regions", value: "Nairobi • Global Remote" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border/50 bg-background/60 px-5 py-4 text-left shadow-[0_0_30px_rgba(0,0,0,0.35)]"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-foreground/60">{item.label}</p>
                <p className="mt-2 text-sm font-semibold text-accent">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative py-16 md:py-20">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="max-w-4xl mx-auto rounded-2xl border border-border/40 bg-secondary/60 backdrop-blur shadow-[0_20px_80px_rgba(0,0,0,0.45)] p-6 md:p-8">
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
              URCHIN’OBC offers pathways across technology, creativity, community projects, media, branding, innovation, and
              administrative roles. We pair cinematic warmth with a builder’s discipline—crafting experiences, platforms,
              and programs that move culture forward.
            </p>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="relative py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
        <div className="container relative mx-auto px-4 md:px-6 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">Why work with us</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-accent">Cinematic craft, human warmth</h2>
            <p className="mt-4 text-foreground/70 max-w-2xl">
              We design every collaboration with intention—pairing premium aesthetics, deep mentorship, and the freedom to
              innovate boldly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="group relative overflow-hidden rounded-2xl border border-border/40 bg-secondary/60 p-6 shadow-[0_16px_60px_rgba(0,0,0,0.35)] hover:border-accent/40 transition-all duration-500"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 via-transparent to-accent/5" />
                <div className="relative flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-background/70 border border-border/50 shadow-[0_0_30px_rgba(193,170,144,0.25)]">
                    <benefit.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-accent">{benefit.title}</h3>
                    <p className="text-sm text-foreground/70 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="relative py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-urchin-taupe/20 via-background to-background" />
        <div className="container relative mx-auto px-4 md:px-6 space-y-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">Open positions</p>
              <h2 className="text-3xl md:text-4xl font-bold text-accent">Roles across studios & hubs</h2>
              <p className="text-foreground/70 max-w-2xl">
                Filter opportunities by where you want to work, your craft focus, or the engagement model that fits you.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full md:w-auto">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-foreground/50">Location</label>
                <select
                  className="rounded-lg border border-border/50 bg-background/70 px-3 py-2 text-sm text-foreground/80 focus:outline-none focus:ring-1 focus:ring-accent/60"
                  value={filters.location}
                  onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))}
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-foreground/50">Department</label>
                <select
                  className="rounded-lg border border-border/50 bg-background/70 px-3 py-2 text-sm text-foreground/80 focus:outline-none focus:ring-1 focus:ring-accent/60"
                  value={filters.department}
                  onChange={(e) => setFilters((prev) => ({ ...prev, department: e.target.value }))}
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-[0.2em] text-foreground/50">Type</label>
                <select
                  className="rounded-lg border border-border/50 bg-background/70 px-3 py-2 text-sm text-foreground/80 focus:outline-none focus:ring-1 focus:ring-accent/60"
                  value={filters.type}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      type: e.target.value as JobType | "All",
                    }))
                  }
                >
                  {types.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <div
                key={job.title}
                className="relative overflow-hidden rounded-2xl border border-border/50 bg-secondary/60 p-6 shadow-[0_16px_60px_rgba(0,0,0,0.35)] hover:border-accent/50 transition-all duration-500"
              >
                <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-70" />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-foreground/60">{job.department}</p>
                    <h3 className="mt-2 text-xl font-semibold text-accent">{job.title}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-foreground/60">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </div>
                </div>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{job.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-foreground/60">
                  <span className="inline-flex items-center gap-1 rounded-full border border-border/50 px-3 py-1 bg-background/50">
                    <Briefcase className="w-3.5 h-3.5" />
                    {job.type}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-border/50 px-3 py-1 bg-background/50">
                    <Globe className="w-3.5 h-3.5" />
                    {job.location === "Remote" ? "Global" : "Regional"}
                  </span>
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <button className="text-sm font-semibold text-accent hover:text-primary-foreground transition-colors">
                    View Details
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_rgba(193,170,144,0.35)] hover:shadow-[0_12px_36px_rgba(193,170,144,0.45)] transition-all">
                    Apply Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {filteredJobs.length === 0 && (
              <div className="col-span-full rounded-xl border border-border/40 bg-secondary/60 p-8 text-center text-foreground/60">
                No roles match your filters right now. Submit a general application and we will reach out.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Job Details Template */}
      <section className="relative py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-urchin-taupe/10 to-background" />
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="rounded-2xl border border-border/40 bg-secondary/60 p-6 md:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-foreground/60">Job detail template</p>
                <h3 className="text-2xl md:text-3xl font-semibold text-accent">{detailedTemplate.title}</h3>
              </div>
              <button className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_rgba(193,170,144,0.35)] hover:shadow-[0_12px_36px_rgba(193,170,144,0.45)] transition-all">
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-4 text-foreground/80 leading-relaxed">{detailedTemplate.about}</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground/60">Responsibilities</h4>
                <ul className="space-y-2 text-sm text-foreground/70">
                  {detailedTemplate.responsibilities.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground/60">Requirements</h4>
                <ul className="space-y-2 text-sm text-foreground/70">
                  {detailedTemplate.requirements.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground/60">Preferred skills</h4>
                <ul className="space-y-2 text-sm text-foreground/70">
                  {detailedTemplate.preferred.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground/60">Benefits</h4>
                <ul className="space-y-2 text-sm text-foreground/70">
                  {detailedTemplate.benefits.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Internships & Early Talent */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-background" />
        </div>
        <div className="container relative mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">Internships & Early talent</p>
            <h2 className="text-3xl md:text-4xl font-bold text-accent">Internships, volunteer tracks, youth programs</h2>
            <p className="text-foreground/75 leading-relaxed">
              Build inside live projects, studios, and labs with coaching from makers and mentors. We create pathways for
              emerging talent to experiment, learn, and ship work that matters.
            </p>
            <ul className="space-y-2 text-sm text-foreground/70">
              {internshipHighlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold shadow-[0_10px_30px_rgba(193,170,144,0.35)] hover:shadow-[0_12px_36px_rgba(193,170,144,0.45)] transition-all flex items-center gap-2">
                Apply for Internship
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-5 py-2.5 rounded-full border border-border/60 bg-background/60 text-foreground/80 hover:text-accent transition-colors">
                Explore Youth Tracks
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-primary/15 via-transparent to-accent/10 blur-3xl" />
            <div className="relative rounded-3xl border border-border/50 bg-secondary/70 backdrop-blur shadow-[0_20px_80px_rgba(0,0,0,0.55)] p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-background/70 border border-border/50 shadow-[0_0_30px_rgba(193,170,144,0.25)]">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-foreground/60">Cinematic pathways</p>
                  <h3 className="text-lg font-semibold text-accent">6-12 week immersive tracks</h3>
                </div>
              </div>
              <p className="text-sm text-foreground/70 leading-relaxed">
                Rotations across media sets, design sprints, and community activations with guided critiques and milestone
                showcases.
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm text-foreground/70">
                <div className="rounded-xl border border-border/40 bg-background/60 p-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">Mentors</p>
                  <p className="mt-1 font-semibold text-accent">Producers & Engineers</p>
                </div>
                <div className="rounded-xl border border-border/40 bg-background/60 p-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">Tracks</p>
                  <p className="mt-1 font-semibold text-accent">Content • Tech • Ops</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="relative py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-urchin-taupe/8 to-background" />
        <div className="container relative mx-auto px-4 md:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">Culture & experience</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-accent">How we build, create, and collaborate</h2>
              <p className="mt-3 text-foreground/70 max-w-2xl">
                Warm lighting, matte textures, and a craft-first culture. Every team blends discipline with cinematic flair.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-foreground/60">
              <div className="h-px w-16 bg-foreground/30" />
              Immersive. Human. Bold.
            </div>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-foreground/30">
            {cultureCards.map((card) => (
              <div
                key={card.title}
                className="min-w-[260px] md:min-w-[300px] rounded-2xl overflow-hidden border border-border/40 bg-secondary/70 shadow-[0_16px_60px_rgba(0,0,0,0.35)]"
              >
                <div className="relative h-44">
                  <img src={card.image} alt={card.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="text-lg font-semibold text-accent">{card.title}</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 md:py-24">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-urchin-taupe/20 via-urchin-dark to-urchin-taupe/15" />
          <div className="absolute inset-0 opacity-60 mix-blend-screen bg-[radial-gradient(circle_at_30%_40%,rgba(193,170,144,0.2),transparent_35%),radial-gradient(circle_at_80%_60%,rgba(193,170,144,0.18),transparent_35%)]" />
        </div>
        <div className="container relative mx-auto px-4 md:px-6">
          <div className="rounded-3xl border border-border/50 bg-secondary/70 backdrop-blur shadow-[0_24px_90px_rgba(0,0,0,0.55)] px-6 py-10 md:px-10 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-accent">Ready to build the future with URCHIN’OBC?</h2>
              <p className="text-foreground/75">
                Step into roles that blend cinematic craft, technology, and community impact. Tell us how you want to build.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-[0_10px_40px_rgba(193,170,144,0.35)] hover:shadow-[0_12px_48px_rgba(193,170,144,0.45)] transition-all flex items-center gap-2">
                View Open Roles
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-6 py-3 rounded-full border border-border/60 bg-background/70 text-foreground/80 hover:text-accent transition-colors">
                Submit General Application
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Careers;

