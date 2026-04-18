import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Users, Lightbulb, Heart, Building, Globe, GraduationCap,
  MapPin, Clock, Briefcase, ChevronDown, ChevronUp,
  Camera, Music, Code, Palette, Megaphone, Users2
} from "lucide-react";

// Hero Banner Section
const CareersHero = () => (
  <section className="relative bg-background pt-20 border-b border-border">
    <div className="relative h-[60vh] w-full lg:h-[70vh]">
      <img 
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop"
        alt="Careers at URCHIN'OBC" 
        className="w-full h-full object-cover"
      />
      {/* Solid dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />

      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl pt-10">
            <h2 className="text-xl font-bold text-accent tracking-widest uppercase mb-4 flex items-center gap-3">
              <span className="w-12 h-0.5 bg-accent"></span>
              Join Our Team
            </h2>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
              Careers & <span className="text-accent">Opportunities.</span>
            </h1>
            <p className="text-xl text-foreground/80 mb-10 max-w-2xl font-light border-l-4 border-primary pl-4">
              Join a community of innovators, creatives, and changemakers shaping the future.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Introduction Block
const Introduction = () => (
  <section className="py-24 bg-background relative border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto border-l-4 border-accent pl-8 py-4">
        <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-light">
          At URCHIN'OBC, we believe in the power of creativity, technology, and community. 
          Whether you're passionate about <span className="text-accent font-bold">tech innovation</span>, 
          <span className="text-accent font-bold"> creative arts</span>, 
          <span className="text-accent font-bold"> media production</span>, 
          <span className="text-accent font-bold"> branding</span>, or 
          <span className="text-accent font-bold"> community empowerment</span>—there's a place for you here. 
          We offer diverse opportunities across all our subsidiaries and departments.
        </p>
      </div>
    </div>
  </section>
);

// Why Work With Us Grid
const WhyWorkWithUs = () => {
  const benefits = [
    { icon: Users, title: "Work with Top Creatives & Innovators", description: "Collaborate with industry leaders and visionary talents across East Africa." },
    { icon: Lightbulb, title: "Opportunities for Talent Growth", description: "Continuous learning, workshops, and skill development programs." },
    { icon: Heart, title: "Community-Driven Culture", description: "Be part of meaningful projects that impact real communities." },
    { icon: Building, title: "Flexible, Modern Work Environment", description: "Remote-friendly policies and state-of-the-art creative spaces." },
    { icon: Globe, title: "Meaningful Impact on Society", description: "Your work directly contributes to empowering youth and innovation." },
    { icon: GraduationCap, title: "Access to Mentorship & Incubation", description: "Learn from experts and get support for your own ideas." },
  ];

  return (
    <section className="py-24 bg-secondary relative border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
            Why Join Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Why Work With URCHIN'OBC
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group p-8 bg-background border border-border hover:border-accent transition-colors"
            >
              <div className="w-14 h-14 bg-secondary border border-border flex items-center justify-center mb-6">
                <benefit.icon className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-xl font-bold text-accent mb-3">{benefit.title}</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Job Listings with Filter and Details
const jobListings = [
  {
    id: 1,
    title: "Creative Director",
    department: "Creative",
    location: "Nairobi",
    type: "Full-time",
    description: "Lead creative vision across all URCHIN'OBC projects and subsidiaries.",
    about: "We're looking for a visionary Creative Director to lead our creative team and shape the visual identity of our brands.",
    responsibilities: ["Lead creative strategy and vision", "Manage design and production teams", "Oversee brand consistency", "Mentor junior creatives"],
    requirements: ["5+ years in creative leadership", "Strong portfolio in branding/media", "Experience managing teams", "Knowledge of African creative markets"],
    skills: ["Adobe Creative Suite", "Motion graphics", "Brand strategy", "Team leadership"],
    benefits: ["Competitive salary", "Health insurance", "Flexible hours", "Professional development budget"],
  },
  {
    id: 2,
    title: "Software Developer",
    department: "Technology",
    location: "Remote",
    type: "Full-time",
    description: "Build innovative tech solutions for our innovation hub projects.",
    about: "Join our tech team to develop cutting-edge applications that solve real problems in East African communities.",
    responsibilities: ["Develop web and mobile applications", "Collaborate with product teams", "Write clean, maintainable code", "Participate in code reviews"],
    requirements: ["3+ years in software development", "Proficiency in React, Node.js, or Python", "Experience with databases", "Problem-solving mindset"],
    skills: ["React/Next.js", "Node.js", "PostgreSQL", "Git/GitHub"],
    benefits: ["Remote work", "Learning stipend", "Stock options", "Annual retreat"],
  },
  {
    id: 3,
    title: "Music Producer",
    department: "Music & Entertainment",
    location: "Nairobi",
    type: "Full-time",
    description: "Produce and develop artists at The Bream Records.",
    about: "The Bream Records is seeking a talented Music Producer to help shape the next generation of African music.",
    responsibilities: ["Produce tracks for signed artists", "Scout and develop new talent", "Manage studio sessions", "Collaborate with A&R team"],
    requirements: ["3+ years production experience", "Strong portfolio of released music", "Knowledge of African music genres", "Studio equipment proficiency"],
    skills: ["Ableton/Logic Pro", "Mixing & mastering", "Songwriting", "Artist development"],
    benefits: ["Studio access", "Royalty shares", "Industry networking", "Creative freedom"],
  },
  {
    id: 4,
    title: "Community Outreach Coordinator",
    department: "Community",
    location: "Nairobi",
    type: "Contract",
    description: "Coordinate community empowerment programs for Foundation URCHIN.",
    about: "Lead impactful community initiatives that empower youth and underserved communities across Kenya.",
    responsibilities: ["Plan and execute community programs", "Build partnerships with NGOs", "Manage volunteer teams", "Report on program impact"],
    requirements: ["2+ years in community development", "Strong communication skills", "Project management experience", "Passion for social impact"],
    skills: ["Project management", "Public speaking", "Stakeholder engagement", "Report writing"],
    benefits: ["Purpose-driven work", "Flexible schedule", "Travel opportunities", "Professional growth"],
  },
  {
    id: 5,
    title: "Social Media Manager",
    department: "Marketing",
    location: "Remote",
    type: "Part-time",
    description: "Manage social presence for South-West Hive clients.",
    about: "South-West Hive is looking for a creative Social Media Manager to elevate our clients' digital presence.",
    responsibilities: ["Create engaging content", "Manage multiple accounts", "Analyze performance metrics", "Stay current with trends"],
    requirements: ["2+ years social media experience", "Strong copywriting skills", "Understanding of analytics", "Creative mindset"],
    skills: ["Content creation", "Social analytics", "Canva/Adobe", "Copywriting"],
    benefits: ["Remote work", "Creative projects", "Flexible hours", "Performance bonuses"],
  },
];

const OpenPositions = () => {
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [expandedJob, setExpandedJob] = useState<number | null>(null);

  const departments = ["All", "Creative", "Technology", "Music & Entertainment", "Community", "Marketing"];
  const locations = ["All", "Nairobi", "Remote"];
  const types = ["All", "Full-time", "Part-time", "Contract"];

  const filteredJobs = jobListings.filter(job => {
    const deptMatch = selectedDepartment === "All" || job.department === selectedDepartment;
    const locMatch = selectedLocation === "All" || job.location === selectedLocation;
    const typeMatch = selectedType === "All" || job.type === selectedType;
    return deptMatch && locMatch && typeMatch;
  });

  return (
    <section className="py-24 bg-background relative border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
            Open Roles
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Current Opportunities
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-12 justify-center">
          <select 
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="px-6 py-4 bg-secondary border border-border text-foreground/80 font-bold focus:border-accent focus:outline-none appearance-none"
          >
            {departments.map(dept => <option key={dept} value={dept}>{dept === "All" ? "All Departments" : dept}</option>)}
          </select>
          <select 
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-6 py-4 bg-secondary border border-border text-foreground/80 font-bold focus:border-accent focus:outline-none appearance-none"
          >
            {locations.map(loc => <option key={loc} value={loc}>{loc === "All" ? "All Locations" : loc}</option>)}
          </select>
          <select 
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-6 py-4 bg-secondary border border-border text-foreground/80 font-bold focus:border-accent focus:outline-none appearance-none"
          >
            {types.map(type => <option key={type} value={type}>{type === "All" ? "All Types" : type}</option>)}
          </select>
        </div>

        {/* Job Cards */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {filteredJobs.map(job => (
            <div key={job.id} className="bg-secondary border border-border transition-colors duration-300 hover:border-accent">
              <div 
                className="p-8 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6"
                onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
              >
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-accent mb-4">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm font-bold text-foreground/70 uppercase tracking-widest mb-4">
                    <span className="flex items-center gap-2"><Briefcase className="w-4 h-4 text-accent" />{job.department}</span>
                    <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-accent" />{job.location}</span>
                    <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-accent" />{job.type}</span>
                  </div>
                  <p className="text-foreground/80 font-light">{job.description}</p>
                </div>
                <div className="shrink-0 flex items-center">
                  <Button variant="outline" className="border-border bg-background text-foreground hover:border-accent hover:text-accent rounded-none w-full md:w-auto py-6 px-6 font-bold">
                    {expandedJob === job.id ? "Hide Details" : "View Details"}
                    {expandedJob === job.id ? <ChevronUp className="w-5 h-5 ml-2" /> : <ChevronDown className="w-5 h-5 ml-2" />}
                  </Button>
                </div>
              </div>

              {/* Expanded Details */}
              {expandedJob === job.id && (
                <div className="px-8 pb-8 pt-6 border-t border-border bg-background/50 space-y-8">
                  <div>
                    <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-3">About the Role</h4>
                    <p className="text-foreground/80 leading-relaxed">{job.about}</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Responsibilities</h4>
                      <ul className="space-y-2">
                        {job.responsibilities.map((r, i) => (
                           <li key={i} className="flex items-start gap-3 text-foreground/80 text-sm">
                             <div className="w-1.5 h-1.5 rounded-none bg-accent shrink-0 mt-1.5" />
                             {r}
                           </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Requirements</h4>
                      <ul className="space-y-2">
                        {job.requirements.map((r, i) => (
                          <li key={i} className="flex items-start gap-3 text-foreground/80 text-sm">
                             <div className="w-1.5 h-1.5 rounded-none bg-accent shrink-0 mt-1.5" />
                             {r}
                           </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Preferred Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((s, i) => (
                        <span key={i} className="bg-primary/10 border border-primary text-foreground px-3 py-1 text-xs font-bold uppercase tracking-wider">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Benefits</h4>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {job.benefits.map((b, i) => (
                         <li key={i} className="flex items-start gap-3 text-foreground/80 text-sm font-medium">
                           <div className="w-1.5 h-1.5 rounded-none bg-accent shrink-0 mt-1.5" />
                           {b}
                         </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-border">
                     <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 py-6 font-bold w-full md:w-auto uppercase tracking-widest">
                       Apply Now
                     </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Internships Section
const Internships = () => (
  <section className="py-24 bg-secondary relative border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div>
            <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-accent"></span> Early Talent
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Internships & Youth Programs
            </h2>
          </div>
          <p className="text-foreground/80 leading-relaxed font-light text-lg">
            We believe in nurturing the next generation of African talent. Our internship and volunteer programs 
            offer hands-on experience in creative media, technology, community work, and business operations.
          </p>
          <div className="p-6 bg-background border border-border">
            <ul className="space-y-4">
              {["6-month structured internships", "Mentorship from industry professionals", "Real project experience", "Path to full-time employment"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground/80 font-medium text-sm">
                  <div className="w-2 h-2 rounded-none bg-accent shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 py-6 font-bold border border-primary">
            Apply for Internship
          </Button>
        </div>
        <div className="relative p-2 bg-background border border-border">
          <img 
            src="https://images.unsplash.com/photo-1529390079861-591f6a7a0c54?w=600&h=400&fit=crop"
            alt="Young professionals collaborating"
            className="relative object-cover opacity-90 transition-opacity w-full h-[400px]"
          />
          <div className="absolute -bottom-6 -left-6 bg-primary border-4 border-background p-6 text-center shadow-lg hidden md:block">
            <span className="block text-2xl font-bold text-primary-foreground">Future</span>
            <span className="block text-xs font-bold text-primary-foreground/80 mt-1 uppercase tracking-widest">Leaders</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Culture Section
const Culture = () => {
  const cultureItems = [
    { icon: Camera, title: "Media Production", image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=300&fit=crop" },
    { icon: Music, title: "Music & Recording", image: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=400&h=300&fit=crop" },
    { icon: Code, title: "Tech Innovation", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop" },
    { icon: Palette, title: "Creative Design", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=300&fit=crop" },
    { icon: Users2, title: "Community Work", image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=300&fit=crop" },
    { icon: Megaphone, title: "Branding & Marketing", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop" },
  ];

  return (
    <section className="py-24 bg-background relative border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
            Our Culture
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Life at URCHIN'OBC
          </h2>
          <p className="text-xl text-foreground/80 font-light mt-4 max-w-2xl mx-auto">
            Experience a workplace where creativity thrives, innovation is celebrated, and community impact drives everything we do.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {cultureItems.map((item, index) => (
            <div key={index} className="group relative overflow-hidden aspect-[4/3] border border-border bg-secondary">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 opacity-70 group-hover:opacity-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-background/40 group-hover:bg-transparent transition-colors" />
              <div className="absolute bottom-4 left-4 right-4 bg-background border border-border p-3">
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-accent" />
                  <span className="text-foreground font-bold uppercase tracking-wider text-xs md:text-sm">{item.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CareersCTA = () => (
  <section className="py-24 bg-secondary relative border-b border-border text-center">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto space-y-8 p-12 border-t-8 border-accent bg-background border-x border-b border-border">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
          Ready to build the future <br/>
          <span className="text-accent">with URCHIN'OBC?</span>
        </h2>
        <p className="text-xl text-foreground/80 font-light max-w-2xl mx-auto">
          Whether you're an experienced professional or just starting your journey, we have opportunities waiting for you.
        </p>

        <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-6 text-lg rounded-none border border-primary">
            View Open Roles
          </Button>
          <Button variant="outline" className="bg-secondary text-foreground hover:bg-accent/10 hover:text-accent border-border font-bold px-10 py-6 text-lg rounded-none">
             Submit General Application
          </Button>
        </div>
      </div>
    </div>
  </section>
);

// Main Careers Page
const Careers = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <CareersHero />
      <Introduction />
      <WhyWorkWithUs />
      <OpenPositions />
      <Internships />
      <Culture />
      <CareersCTA />
      <Footer />
    </div>
  );
};

export default Careers;
