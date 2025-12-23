import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, Lightbulb, Heart, Building, Globe, GraduationCap,
  MapPin, Clock, Briefcase, ChevronDown, ChevronUp, X,
  Camera, Music, Code, Palette, Megaphone, Users2
} from "lucide-react";

// Hero Banner Section
const CareersHero = () => (
  <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/50 to-background" />
    <div 
      className="absolute inset-0 opacity-20"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
    
    {/* Warm glow effects */}
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
    
    <div className="container relative z-10 px-4 md:px-6 text-center">
      <Badge className="mb-6 bg-primary/20 text-accent border-primary/30 px-4 py-2">
        Join Our Team
      </Badge>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent mb-6 leading-tight">
        Careers & Opportunities
      </h1>
      <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
        Join a community of innovators, creatives, and changemakers shaping the future.
      </p>
    </div>
  </section>
);

// Introduction Block
const Introduction = () => (
  <section className="py-16 md:py-20 relative">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />
    <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
    
    <div className="container relative z-10 px-4 md:px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
          At URCHIN'OBC, we believe in the power of creativity, technology, and community. 
          Whether you're passionate about <span className="text-accent font-medium">tech innovation</span>, 
          <span className="text-accent font-medium"> creative arts</span>, 
          <span className="text-accent font-medium"> media production</span>, 
          <span className="text-accent font-medium"> branding</span>, or 
          <span className="text-accent font-medium"> community empowerment</span>—there's a place for you here. 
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
    <section className="py-20 md:py-28 relative">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/20 text-accent border-primary/30">Why Join Us</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-accent">Why Work With URCHIN'OBC</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-secondary/30 border border-border/30 hover:border-primary/40 transition-all duration-500 hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)]"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/30 transition-colors">
                <benefit.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-accent mb-3">{benefit.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">{benefit.description}</p>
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
    <section className="py-20 md:py-28 relative bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/20 text-accent border-primary/30">Open Roles</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-accent">Current Opportunities</h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-10 justify-center">
          <select 
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="px-4 py-2 rounded-lg bg-secondary/50 border border-border/30 text-foreground/80 focus:border-primary/50 focus:outline-none"
          >
            {departments.map(dept => <option key={dept} value={dept}>{dept === "All" ? "All Departments" : dept}</option>)}
          </select>
          <select 
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-4 py-2 rounded-lg bg-secondary/50 border border-border/30 text-foreground/80 focus:border-primary/50 focus:outline-none"
          >
            {locations.map(loc => <option key={loc} value={loc}>{loc === "All" ? "All Locations" : loc}</option>)}
          </select>
          <select 
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 rounded-lg bg-secondary/50 border border-border/30 text-foreground/80 focus:border-primary/50 focus:outline-none"
          >
            {types.map(type => <option key={type} value={type}>{type === "All" ? "All Types" : type}</option>)}
          </select>
        </div>

        {/* Job Cards */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {filteredJobs.map(job => (
            <div key={job.id} className="rounded-2xl bg-secondary/30 border border-border/30 overflow-hidden transition-all duration-300 hover:border-primary/40">
              <div 
                className="p-6 cursor-pointer"
                onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-accent mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-foreground/60">
                      <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{job.department}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{job.type}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" className="border-primary/30 text-accent hover:bg-primary/20">
                      {expandedJob === job.id ? "Hide Details" : "View Details"}
                      {expandedJob === job.id ? <ChevronUp className="w-4 h-4 ml-2" /> : <ChevronDown className="w-4 h-4 ml-2" />}
                    </Button>
                  </div>
                </div>
                <p className="text-foreground/60 mt-3">{job.description}</p>
              </div>

              {/* Expanded Details */}
              {expandedJob === job.id && (
                <div className="px-6 pb-6 border-t border-border/20 pt-6 space-y-6 animate-fade-in">
                  <div>
                    <h4 className="text-accent font-semibold mb-2">About the Role</h4>
                    <p className="text-foreground/70">{job.about}</p>
                  </div>
                  <div>
                    <h4 className="text-accent font-semibold mb-2">Responsibilities</h4>
                    <ul className="list-disc list-inside text-foreground/70 space-y-1">
                      {job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-accent font-semibold mb-2">Requirements</h4>
                    <ul className="list-disc list-inside text-foreground/70 space-y-1">
                      {job.requirements.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-accent font-semibold mb-2">Preferred Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((s, i) => (
                        <Badge key={i} className="bg-primary/20 text-accent border-primary/30">{s}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-accent font-semibold mb-2">Benefits</h4>
                    <ul className="list-disc list-inside text-foreground/70 space-y-1">
                      {job.benefits.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                  <Button className="bg-primary hover:bg-primary/80 text-primary-foreground">
                    Apply Now
                  </Button>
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
  <section className="py-20 md:py-28 relative">
    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
    <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
    
    <div className="container relative z-10 px-4 md:px-6">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <Badge className="mb-4 bg-primary/20 text-accent border-primary/30">Early Talent</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-accent mb-6">Internships & Youth Programs</h2>
          <p className="text-foreground/70 mb-6 leading-relaxed">
            We believe in nurturing the next generation of African talent. Our internship and volunteer programs 
            offer hands-on experience in creative media, technology, community work, and business operations.
          </p>
          <ul className="space-y-3 mb-8">
            {["6-month structured internships", "Mentorship from industry professionals", "Real project experience", "Path to full-time employment"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-foreground/80">
                <div className="w-2 h-2 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
          <Button className="bg-primary hover:bg-primary/80 text-primary-foreground">
            Apply for Internship
          </Button>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10 rounded-3xl blur-2xl" />
          <img 
            src="https://images.unsplash.com/photo-1529390079861-591f6a7a0c54?w=600&h=400&fit=crop"
            alt="Young professionals collaborating"
            className="relative rounded-2xl shadow-2xl"
          />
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
    <section className="py-20 md:py-28 relative bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/20 text-accent border-primary/30">Our Culture</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-accent">Life at URCHIN'OBC</h2>
          <p className="text-foreground/60 mt-4 max-w-2xl mx-auto">
            Experience a workplace where creativity thrives, innovation is celebrated, and community impact drives everything we do.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {cultureItems.map((item, index) => (
            <div key={index} className="group relative rounded-2xl overflow-hidden aspect-[4/3]">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2">
                  <item.icon className="w-5 h-5 text-accent" />
                  <span className="text-accent font-medium">{item.title}</span>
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
  <section className="py-20 md:py-28 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/30" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl" />
    
    <div className="container relative z-10 px-4 md:px-6 text-center">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-accent mb-6">
        Ready to build the future with URCHIN'OBC?
      </h2>
      <p className="text-foreground/70 text-lg max-w-2xl mx-auto mb-10">
        Whether you're an experienced professional or just starting your journey, we have opportunities waiting for you.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button className="bg-primary hover:bg-primary/80 text-primary-foreground px-8 py-6 text-lg">
          View Open Roles
        </Button>
        <Button variant="outline" className="border-accent/30 text-accent hover:bg-accent/10 px-8 py-6 text-lg">
          Submit General Application
        </Button>
      </div>
    </div>
  </section>
);

// Main Careers Page
const Careers = () => {
  return (
    <div className="min-h-screen bg-background">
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
