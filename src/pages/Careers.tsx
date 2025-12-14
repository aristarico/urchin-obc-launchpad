import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const jobListings = [
  {
    title: "Creative Technologist",
    department: "Innovation",
    location: "Nairobi / Hybrid",
    type: "Full-Time",
    description: "Prototype immersive experiences, design creative code, and bridge storytelling with emerging technology.",
  },
  {
    title: "Brand Experience Producer",
    department: "Media & Branding",
    location: "Remote",
    type: "Contract",
    description: "Lead cinematic campaigns, collaborate with studios, and deliver premium brand narratives for partners.",
  },
  {
    title: "Community Engagement Lead",
    department: "Community",
    location: "Nairobi",
    type: "Full-Time",
    description: "Activate community projects, coordinate volunteer programs, and amplify impact stories across East Africa.",
  },
  {
    title: "Tech Lab Operations Manager",
    department: "Tech",
    location: "Nairobi / On-site",
    type: "Full-Time",
    description: "Oversee the innovation lab, maintain collaborative workflows, and ensure our makerspace fuels experimentation.",
  },
  {
    title: "Content & Media Strategist",
    department: "Media",
    location: "Remote",
    type: "Part-Time",
    description: "Craft multiplatform media plans, mentor the creative team, and keep the URCHIN narrative bold and cohesive.",
  },
];

const benefitsGrid = [
  "Work with top creatives & innovators",
  "Opportunities for talent growth",
  "Community-driven culture",
  "Flexible, modern work environment",
  "Meaningful impact on society",
  "Access to mentorship & incubation",
];

const cultureHighlights = [
  "Creativity Lab Sessions",
  "Collaborative Media Production",
  "Innovation Sprints",
  "Community Build Days",
  "Tech & Research Labs",
  "Global Storytelling",
];

const Careers = () => {
  const [filters, setFilters] = useState({ location: "All", department: "All", type: "All" });

  const filteredJobs = useMemo(() => {
    return jobListings.filter((job) => {
      const locationMatch = filters.location === "All" || job.location.includes(filters.location);
      const departmentMatch = filters.department === "All" || job.department === filters.department;
      const typeMatch = filters.type === "All" || job.type === filters.type;
      return locationMatch && departmentMatch && typeMatch;
    });
  }, [filters]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative min-h-[60vh] flex items-center justify-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/80 to-secondary/20" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1482192597420-4817fddf0d73?w=1920&h=1080&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/30 to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[110px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/15 rounded-full blur-[90px]" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center space-y-6">
          <p className="text-xs font-medium uppercase tracking-[0.4em] text-foreground/60">Careers</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-accent">
            Careers & Opportunities
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-foreground/80 leading-relaxed">
            Join a community of innovators, creatives, and changemakers shaping the future.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-accent/5 via-accent/10 to-accent/5 blur-3xl" />
            <p className="relative text-base md:text-lg text-foreground/70 leading-relaxed">
              URCHIN’OBC offers opportunities in tech, creativity, community projects, media, branding, innovation,
              and administrative roles. Become part of a premium creative collective that builds narratives across the
              African continent and beyond.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center gap-6 mb-10">
            <p className="text-sm uppercase tracking-[0.4em] text-foreground/60">Why Work With Us</p>
            <h2 className="text-3xl lg:text-4xl font-semibold text-foreground">A cinematic culture</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefitsGrid.map((benefit) => (
              <div
                key={benefit}
                className="relative border border-border/30 rounded-3xl bg-background/70 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition hover:-translate-y-1 hover:border-accent/60"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-transparent via-primary/15 to-transparent -z-10 blur-3xl" />
                <p className="text-lg font-semibold text-accent">{benefit}</p>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                  Crafted for innovators seeking premium collaboration, authentic impact, and cinematic craft.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6 space-y-10">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-4 items-center">
              {[
                { label: "Location", key: "location", options: ["All", "Nairobi", "Remote", "Hybrid"] },
                {
                  label: "Department",
                  key: "department",
                  options: ["All", "Innovation", "Media", "Community", "Tech", "Branding"],
                },
                { label: "Type", key: "type", options: ["All", "Full-Time", "Part-Time", "Contract"] },
              ].map((filter) => (
                <label key={filter.key} className="flex flex-col text-sm text-foreground/60">
                  <span className="uppercase tracking-[0.3em] text-xs mb-1">{filter.label}</span>
                  <select
                    value={filters[filter.key as "location" | "department" | "type"]}
                    onChange={(event) =>
                      setFilters((prev) => ({ ...prev, [filter.key]: event.target.value }))
                    }
                    className="bg-background/70 border border-border/40 rounded-lg px-3 py-2 text-sm text-foreground/80 focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    {filter.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <p className="text-sm text-foreground/50">Showing {filteredJobs.length} open roles</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <div
                key={job.title}
                className="rounded-3xl border border-border/20 bg-background/70 p-6 shadow-[0_30px_70px_rgba(0,0,0,0.5)] transition hover:shadow-[0_35px_90px_rgba(0,0,0,0.6)]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.4em] text-foreground/50">{job.location}</p>
                  <span className="text-xs text-accent/80 border border-accent/30 rounded-full px-3 py-1">
                    {job.type}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-foreground">{job.title}</h3>
                <p className="text-sm text-foreground/60 uppercase tracking-[0.3em] mb-3">{job.department}</p>
                <p className="text-sm text-foreground/70 leading-relaxed">{job.description}</p>
                <div className="mt-6">
                  <Button className="w-full bg-gradient-to-r from-primary to-accent text-sm font-semibold">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-secondary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.4em] text-foreground/60">Job Details</p>
              <h2 className="text-3xl font-semibold text-foreground">
                Deep Dive Template
              </h2>
              <div className="rounded-3xl border border-border/30 bg-background/80 p-6 shadow-[0_25px_55px_rgba(0,0,0,0.55)]">
                <div className="space-y-4 text-sm text-foreground/70 leading-relaxed">
                  <p className="text-foreground/80 font-semibold">About the Role</p>
                  <p>
                    You will work across the innovation lab, media studio, and community teams to bring ambitious projects to life with cinematic quality.
                  </p>
                  <p className="text-foreground/80 font-semibold">Responsibilities</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Lead multi-disciplinary teams to launch premium creative products.</li>
                    <li>Prototype systems that drive measurable impact for communities.</li>
                    <li>Curate mentorship moments for emerging talent.</li>
                  </ul>
                  <p className="text-foreground/80 font-semibold">Requirements</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>4+ years working at the intersection of creativity and technology.</li>
                    <li>Proven ability to ship high-quality experiences in fast-paced environments.</li>
                    <li>Entrepreneurial mindset with a collaborative spirit.</li>
                  </ul>
                  <p className="text-foreground/80 font-semibold">Preferred Skills</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Storytelling through video, spatial experiences, and interactive media.</li>
                    <li>Fluency in both creative and operational tools.</li>
                  </ul>
                  <p className="text-foreground/80 font-semibold">Benefits</p>
                  <p>Competitive packages, mentorship, access to labs, and a platform for your creative voice.</p>
                  <div className="pt-4">
                    <Button className="bg-accent hover:bg-accent/90 text-sm font-semibold rounded-xl">
                      Apply Now
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-primary/20 to-transparent p-6 shadow-[0_25px_55px_rgba(0,0,0,0.5)]">
              <div className="space-y-4 text-sm text-foreground/70">
                <p className="text-foreground/80 font-semibold">Internships & Early Talent</p>
                <p>
                  Explore internships, volunteer roles, and youth programs designed for future leaders. Get mentored by industry experts and contribute to real community initiatives.
                </p>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&h=700&fit=crop')] bg-cover bg-center" />
                <p className="text-xs uppercase tracking-[0.4em] text-foreground/50">Program Highlights</p>
                <ul className="list-disc list-inside space-y-2 text-foreground/70">
                  <li>Bespoke mentorship and incubation studios.</li>
                  <li>Hands-on workshops with creative technologists.</li>
                  <li>Pathways into long-term URCHIN leadership tracks.</li>
                </ul>
                <div>
                  <Button className="w-full bg-gradient-to-r from-primary to-accent text-sm font-semibold">
                    Apply for Internship
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-foreground/60">Culture</p>
              <h3 className="text-3xl font-semibold text-foreground">Employee Experience</h3>
            </div>
            <p className="text-sm text-foreground/50">Immersive, collaborative, genuine.</p>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {cultureHighlights.map((highlight) => (
              <div
                key={highlight}
                className="min-w-[220px] flex-1 rounded-3xl border border-border/20 bg-background/60 p-6 shadow-[0_20px_55px_rgba(0,0,0,0.4)]"
              >
                <div className="aspect-[3/2] rounded-2xl overflow-hidden bg-[url('https://images.unsplash.com/photo-1485221844361-37870a6a238d?w=700&h=500&fit=crop')] bg-cover bg-center" />
                <p className="mt-4 text-lg font-semibold text-accent">{highlight}</p>
                <p className="text-sm text-foreground/60 mt-2">
                  Cinematic lighting, warm color grades, and collaborative spirit in every storyboard and code sprint.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-br from-background via-secondary/20 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="rounded-[40px] border border-accent/30 bg-background/90 p-10 shadow-[0_45px_90px_rgba(0,0,0,0.7)]">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-foreground/60">Join the movement</p>
                <h2 className="text-4xl font-bold text-foreground leading-tight">
                  Ready to build the future with URCHIN’OBC?
                </h2>
                <p className="mt-4 text-lg text-foreground/70">
                  Our teams craft innovation across media, tech, and community to spark the next wave of African brilliance.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="flex-1 bg-gradient-to-r from-primary to-accent text-sm font-semibold">
                  View Open Roles
                </Button>
                <Button className="flex-1 text-sm font-semibold border border-border/50 rounded-xl">
                  Submit General Application
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Careers;
