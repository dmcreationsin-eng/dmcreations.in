import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Menu, X, ChevronRight, ArrowRight, Phone, Mail, Globe, Instagram,
  TrendingUp, Palette, Monitor, Star, CheckCircle, ChevronDown,
  Megaphone, BarChart2, Search, Share2, PenTool, Layout, Code2,
  ShoppingCart, Zap, Award, Users, Briefcase, Clock
} from "lucide-react";

// ─── Utility ────────────────────────────────────────────────────────────────
const cn = (...classes: (string | boolean | undefined)[]) =>
  classes.filter(Boolean).join(" ");

// ─── Animated counter ────────────────────────────────────────────────────────
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const step = Math.ceil(target / 60);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── Section wrapper ─────────────────────────────────────────────────────────
function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("relative px-6 md:px-12 lg:px-20", className)}>
      {children}
    </section>
  );
}

// ─── Fade-in wrapper ──────────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Gold label ───────────────────────────────────────────────────────────────
function GoldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-mono text-primary mb-4">
      <span className="w-8 h-px bg-primary" />
      {children}
      <span className="w-8 h-px bg-primary" />
    </span>
  );
}

// ─── DM Logo mark ─────────────────────────────────────────────────────────────
function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" fill="#C9A84C" fillOpacity="0.12" rx="4" />
      <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle"
        fontFamily="Fraunces, serif" fontWeight="700" fontSize="18" fill="#C9A84C">
        DM
      </text>
    </svg>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
const navLinks = ["About", "Services", "Work", "Process", "Contact"];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "py-3 bg-[#071829]/95 backdrop-blur-md border-b border-border" : "py-5 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 group">
          <LogoMark size={40} />
          <div className="text-left">
            <div className="text-base font-bold tracking-wide text-foreground leading-none" style={{ fontFamily: "Fraunces, serif" }}>
              DM<span className="text-primary"> CREATIONS</span>
            </div>
            <div className="text-[10px] tracking-[0.18em] text-muted-foreground uppercase font-light mt-0.5">
              Creative Digital Solutions
            </div>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-sm tracking-wide text-muted-foreground hover:text-primary transition-colors duration-200 relative group"
            >
              {link}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            className="ml-2 px-5 py-2 text-sm font-medium border border-primary text-primary hover:bg-primary hover:text-[#071829] transition-all duration-300 tracking-wide"
          >
            Get Started
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground p-1">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#0D2440] border-t border-border px-6 py-6 flex flex-col gap-5"
        >
          {navLinks.map((link) => (
            <button key={link} onClick={() => scrollTo(link)}
              className="text-left text-base text-foreground hover:text-primary transition-colors">
              {link}
            </button>
          ))}
          <button onClick={() => scrollTo("Contact")}
            className="mt-2 px-5 py-3 text-sm font-medium bg-primary text-[#071829] tracking-wide">
            Get Started
          </button>
        </motion.div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#071829]" id="hero">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      {/* Geometric shapes */}
      <div className="absolute right-0 top-0 w-[55%] h-full opacity-20 pointer-events-none">
        <div className="absolute top-[10%] right-[-8%] w-[500px] h-[500px] border border-primary/30 rotate-45 transform" />
        <div className="absolute top-[20%] right-[5%] w-[380px] h-[380px] border border-primary/20 rotate-45 transform" />
        <div className="absolute top-[32%] right-[16%] w-[240px] h-[240px] bg-primary/5 rotate-45 transform" />
      </div>

      {/* Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-900/20 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <GoldLabel>Creative Digital Solutions</GoldLabel>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-6xl lg:text-7xl leading-[1.05] font-bold text-foreground mt-2 mb-6"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            We <span className="text-primary italic">Create.</span>
            <br />You{" "}
            <span className="relative inline-block">
              Grow.
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-xl font-light"
          >
            From brand identity to digital dominance — DM Creations crafts strategies and visuals that turn attention into loyalty and clicks into customers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <button
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              className="group flex items-center gap-3 px-8 py-4 bg-primary text-[#071829] font-semibold tracking-wide hover:bg-[#E8C97A] transition-all duration-300 text-sm"
            >
              Explore Services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-3 px-8 py-4 border border-border text-foreground font-medium tracking-wide hover:border-primary hover:text-primary transition-all duration-300 text-sm"
            >
              Let's Talk
            </button>
          </motion.div>

          {/* Mini stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.72 }}
            className="flex gap-10 mt-14 pt-10 border-t border-border"
          >
            {[
              { n: 120, s: "+", label: "Projects Done" },
              { n: 80, s: "+", label: "Happy Clients" },
              { n: 3, s: "+", label: "Years of Excellence" },
            ].map(({ n, s, label }) => (
              <div key={label}>
                <div className="text-3xl font-bold text-primary font-mono">
                  <Counter target={n} suffix={s} />
                </div>
                <div className="text-xs text-muted-foreground tracking-widest uppercase mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ChevronDown size={16} className="text-primary" />
        </motion.div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <Section id="about" className="py-24 lg:py-32 bg-[#071829]">
      {/* Diagonal separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: image collage */}
        <FadeIn>
          <div className="relative">
            <div className="aspect-[4/3] bg-secondary rounded-sm overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&auto=format"
                alt="DM Creations team collaboration"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#071829]/60 via-transparent to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-card border border-border px-6 py-5 shadow-2xl">
              <div className="text-3xl font-bold text-primary font-mono">3+</div>
              <div className="text-xs text-muted-foreground tracking-widest uppercase mt-1">Years Experience</div>
            </div>

            {/* Gold accent line */}
            <div className="absolute -left-4 top-8 w-1 h-24 bg-primary" />
          </div>
        </FadeIn>

        {/* Right: text */}
        <FadeIn delay={0.15}>
          <GoldLabel>About Us</GoldLabel>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mt-2 mb-6" style={{ fontFamily: "Fraunces, serif" }}>
            Crafting Brands That <span className="text-primary italic">Resonate</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-5 font-light">
            DM Creations is a full-service creative digital agency born from a passion for storytelling and a hunger for results. We blend strategic thinking with striking design to help businesses cut through the noise.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8 font-light">
            From high-converting websites and bold brand identities to data-driven marketing campaigns — we handle every pixel and every post with the same obsessive attention to detail.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {["Digital Marketing", "Graphic Design", "Web Design", "Brand Strategy"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                <CheckCircle size={14} className="text-primary shrink-0" />
                {item}
              </div>
            ))}
          </div>

          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="group inline-flex items-center gap-2 text-primary font-medium text-sm tracking-wide border-b border-primary/30 pb-0.5 hover:border-primary transition-colors"
          >
            Work With Us
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </FadeIn>
      </div>
    </Section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────
const services = [
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "ROI-focused campaigns across Google, Meta, and beyond. We turn ad spend into measurable growth through targeted strategy and relentless optimization.",
    items: ["Social Media Marketing", "Google Ads & SEO", "Email Campaigns", "Content Strategy"],
    color: "#C9A84C",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    desc: "Visual identities, brand systems, and marketing collateral that command attention and communicate your brand's true character.",
    items: ["Logo & Brand Identity", "Marketing Materials", "Social Media Graphics", "Print Design"],
    color: "#C9A84C",
  },
  {
    icon: Monitor,
    title: "Web Design & Development",
    desc: "Fast, responsive, and conversion-optimized websites and e-commerce stores built to perform beautifully on every device.",
    items: ["Custom Websites", "E-commerce Stores", "Landing Pages", "UI/UX Design"],
    color: "#C9A84C",
  },
];

function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <Section id="services" className="py-24 lg:py-32 bg-secondary">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <GoldLabel>What We Do</GoldLabel>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2" style={{ fontFamily: "Fraunces, serif" }}>
            Our <span className="text-primary italic">Services</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto font-light">
            A complete suite of creative and digital solutions to grow your brand from the ground up.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            const isActive = active === i;
            return (
              <FadeIn key={svc.title} delay={i * 0.1}>
                <div
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  className={cn(
                    "relative group border p-8 cursor-default transition-all duration-400 h-full flex flex-col",
                    isActive ? "border-primary bg-card" : "border-border bg-card/50 hover:bg-card"
                  )}
                >
                  {/* Top gold line reveal */}
                  <span className={cn(
                    "absolute top-0 left-0 h-0.5 bg-primary transition-all duration-500",
                    isActive ? "w-full" : "w-0"
                  )} />

                  <div className={cn(
                    "w-12 h-12 border flex items-center justify-center mb-6 transition-all duration-300",
                    isActive ? "border-primary bg-primary/10" : "border-border"
                  )}>
                    <Icon size={22} className={cn("transition-colors duration-300", isActive ? "text-primary" : "text-muted-foreground")} />
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-3" style={{ fontFamily: "Fraunces, serif" }}>
                    {svc.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 font-light flex-1">
                    {svc.desc}
                  </p>

                  <ul className="space-y-2">
                    {svc.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className={cn(
                    "mt-6 flex items-center gap-2 text-xs font-medium tracking-wide transition-all duration-300",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}>
                    Learn More <ArrowRight size={12} className={cn("transition-transform duration-200", isActive ? "translate-x-1" : "")} />
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────────
const stats = [
  { icon: Briefcase, n: 120, s: "+", label: "Projects Completed" },
  { icon: Users, n: 80, s: "+", label: "Happy Clients" },
  { icon: Award, n: 15, s: "+", label: "Industry Awards" },
  { icon: Clock, n: 3, s: "+", label: "Years of Excellence" },
];

function Stats() {
  return (
    <Section className="py-20 overflow-hidden" style={{ background: "linear-gradient(135deg, #0A1F36 0%, #071829 60%, #0D2440 100%)" }}>
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 relative">
        {stats.map(({ icon: Icon, n, s, label }, i) => (
          <FadeIn key={label} delay={i * 0.08}>
            <div className="text-center lg:border-r last:border-r-0 border-border px-4">
              <div className="flex justify-center mb-4">
                <div className="w-10 h-10 border border-primary/30 flex items-center justify-center">
                  <Icon size={18} className="text-primary" />
                </div>
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-primary font-mono mb-2">
                <Counter target={n} suffix={s} />
              </div>
              <div className="text-xs text-muted-foreground tracking-widest uppercase">{label}</div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

// ─── Portfolio / Work ─────────────────────────────────────────────────────────
const projects = [
  {
    category: "Digital Marketing",
    title: "Social Media Growth Campaign",
    desc: "300% follower growth in 90 days for a D2C lifestyle brand.",
    img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&h=400&fit=crop&auto=format",
    tag: "Marketing",
  },
  {
    category: "Web Design",
    title: "E-Commerce Flagship Store",
    desc: "Conversion-first Shopify build with custom UI achieving 4.2% CVR.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&auto=format",
    tag: "Web",
  },
  {
    category: "Graphic Design",
    title: "Brand Identity System",
    desc: "Complete visual identity for a luxury hospitality group.",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop&auto=format",
    tag: "Branding",
  },
  {
    category: "Digital Marketing",
    title: "Google Ads Scale-Up",
    desc: "12x ROAS achieved through granular audience segmentation.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&auto=format",
    tag: "Marketing",
  },
  {
    category: "Web Design",
    title: "Corporate Portfolio Site",
    desc: "Award-winning responsive site for a construction firm.",
    img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&h=400&fit=crop&auto=format",
    tag: "Web",
  },
  {
    category: "Graphic Design",
    title: "Product Packaging Design",
    desc: "Premium packaging for FMCG brand achieving 22% sales lift.",
    img: "https://images.unsplash.com/photo-1586336153858-b0d7e5a2e69b?w=600&h=400&fit=crop&auto=format",
    tag: "Branding",
  },
];

const filters = ["All", "Marketing", "Web", "Branding"];

function Work() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.tag === active);

  return (
    <Section id="work" className="py-24 lg:py-32 bg-[#071829]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <GoldLabel>Our Work</GoldLabel>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2" style={{ fontFamily: "Fraunces, serif" }}>
              Selected <span className="text-primary italic">Projects</span>
            </h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={cn(
                  "px-4 py-2 text-xs tracking-widest uppercase transition-all duration-200 border",
                  active === f
                    ? "bg-primary text-[#071829] border-primary font-semibold"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj, i) => (
            <FadeIn key={proj.title} delay={i * 0.07}>
              <div className="group relative overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-400 cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={proj.img}
                    alt={proj.title}
                    className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071829]/80 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="text-[10px] tracking-[0.2em] text-primary uppercase font-mono mb-2">{proj.category}</div>
                  <h3 className="text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors" style={{ fontFamily: "Fraunces, serif" }}>
                    {proj.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">{proj.desc}</p>
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight size={14} className="text-[#071829]" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Process ──────────────────────────────────────────────────────────────────
const steps = [
  { n: "01", title: "Discovery", desc: "We deep-dive into your brand, goals, audience, and competitive landscape to build a strategy rooted in insight." },
  { n: "02", title: "Strategy", desc: "From data and discovery we architect a roadmap — creative direction, channels, timelines, and KPIs aligned to your objectives." },
  { n: "03", title: "Creation", desc: "Our designers and developers craft your assets — every pixel, copy line, and interaction designed to perform and impress." },
  { n: "04", title: "Launch & Grow", desc: "We deploy, monitor, optimise, and iterate. Your growth is our ongoing commitment, not a one-time deliverable." },
];

function Process() {
  return (
    <Section id="process" className="py-24 lg:py-32 bg-secondary">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <GoldLabel>How We Work</GoldLabel>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2" style={{ fontFamily: "Fraunces, serif" }}>
            Our <span className="text-primary italic">Process</span>
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <FadeIn key={step.n} delay={i * 0.1}>
              <div className="relative group p-8 border border-border bg-card/40 hover:bg-card hover:border-primary/40 transition-all duration-400 h-full">
                <div className="text-5xl font-bold text-primary/15 font-mono mb-4 group-hover:text-primary/25 transition-colors">
                  {step.n}
                </div>
                <div className="w-8 h-px bg-primary mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-3" style={{ fontFamily: "Fraunces, serif" }}>
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">{step.desc}</p>

                {/* connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-primary/30" />
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────
const reasons = [
  { icon: Zap, title: "Fast Turnaround", desc: "We respect your timelines and deliver without compromising on quality." },
  { icon: BarChart2, title: "Results-Driven", desc: "Every creative decision is anchored to measurable business outcomes." },
  { icon: Star, title: "Premium Quality", desc: "Gold-standard work on every project, regardless of budget size." },
  { icon: Search, title: "Strategic Thinking", desc: "We don't just execute — we think, plan, and then build." },
  { icon: Share2, title: "Full-Service Agency", desc: "One partner for design, digital, web, and marketing. Less complexity, more cohesion." },
  { icon: CheckCircle, title: "Transparent Process", desc: "Clear communication, honest pricing, and regular progress updates." },
];

function WhyUs() {
  return (
    <Section className="py-24 lg:py-32 bg-[#071829]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <GoldLabel>Why DM Creations</GoldLabel>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6 leading-tight" style={{ fontFamily: "Fraunces, serif" }}>
              The Agency That <span className="text-primary italic">Goes Further</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed font-light mb-8">
              We're not here to just deliver files. We're here to build brands, grow businesses, and create the kind of digital presence that makes your competitors take notice.
            </p>
            <div className="relative aspect-video bg-secondary overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&h=400&fit=crop&auto=format"
                alt="DM Creations team at work"
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#071829]/50 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="text-xs text-primary tracking-widest uppercase font-mono">Our Studio</div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reasons.map((r) => {
                const Icon = r.icon;
                return (
                  <div key={r.title} className="group p-5 border border-border hover:border-primary/40 bg-card/30 hover:bg-card transition-all duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon size={16} className="text-primary" />
                      <h4 className="text-sm font-semibold text-foreground">{r.title}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-light">{r.desc}</p>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const testimonials = [
  {
    name: "Rahul Mehta",
    role: "Founder, StyleCraft India",
    text: "DM Creations transformed our social presence completely. In three months our Instagram went from 2K to 18K followers — all organic, all engaged.",
    stars: 5,
  },
  {
    name: "Priya Sharma",
    role: "CEO, NutriBloom",
    text: "The website they built for us loads in under 2 seconds and converts like crazy. Our online sales tripled within 60 days of launch.",
    stars: 5,
  },
  {
    name: "Aditya Joshi",
    role: "MD, Greenfield Realty",
    text: "Their brand identity work is exceptional — they captured exactly what we stood for and translated it into a visual system we're proud of.",
    stars: 5,
  },
];

function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <Section className="py-24 lg:py-32 bg-secondary overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <GoldLabel>Client Love</GoldLabel>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2" style={{ fontFamily: "Fraunces, serif" }}>
            What They <span className="text-primary italic">Say</span>
          </h2>
        </FadeIn>

        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="border border-border bg-card p-10 relative">
              <div className="absolute top-6 left-8 text-6xl text-primary/20 font-serif leading-none">"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[current].stars }).map((_, i) => (
                  <Star key={i} size={14} className="fill-primary text-primary" />
                ))}
              </div>

              <motion.p
                key={current}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-foreground text-lg leading-relaxed mb-8 font-light italic"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                "{testimonials[current].text}"
              </motion.p>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-foreground">{testimonials[current].name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{testimonials[current].role}</div>
                </div>
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={cn(
                        "w-6 h-1 transition-all duration-300",
                        i === current ? "bg-primary" : "bg-border hover:bg-primary/40"
                      )}
                    />
                  ))}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  const inputCls = "w-full bg-secondary border border-border text-foreground text-sm px-4 py-3 placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200 font-light";

  return (
    <Section id="contact" className="py-24 lg:py-32 bg-[#071829]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        {/* Left */}
        <FadeIn>
          <GoldLabel>Get In Touch</GoldLabel>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6" style={{ fontFamily: "Fraunces, serif" }}>
            Let's Build Something <span className="text-primary italic">Great</span>
          </h2>
          <p className="text-muted-foreground font-light leading-relaxed mb-10">
            Have a project in mind? Tell us about it and we'll get back to you within 24 hours with a tailored proposal.
          </p>

          <div className="space-y-5">
            {[
              { icon: Phone, label: "Phone", value: "97150 12063 | 63826 24692", href: "tel:+919715012063" },
              { icon: Mail, label: "Email", value: "dmcreations.info@gmail.com", href: "mailto:dmcreations.info@gmail.com" },
              { icon: Globe, label: "Website", value: "dmcreations.in", href: "https://dmcreations.in" },
              { icon: Instagram, label: "Instagram", value: "@dmcreations.in", href: "https://instagram.com/dmcreations.in" },
            ].map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 group">
                <div className="w-10 h-10 border border-border group-hover:border-primary flex items-center justify-center transition-colors duration-300 shrink-0">
                  <Icon size={16} className="text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                </div>
                <div>
                  <div className="text-[10px] text-muted-foreground tracking-widest uppercase font-mono">{label}</div>
                  <div className="text-sm text-foreground group-hover:text-primary transition-colors duration-200">{value}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Tagline */}
          <div className="mt-12 pt-10 border-t border-border">
            <div className="text-2xl font-bold text-primary italic" style={{ fontFamily: "Fraunces, serif" }}>
              "We create. You grow."
            </div>
          </div>
        </FadeIn>

        {/* Right: form */}
        <FadeIn delay={0.15}>
          <form onSubmit={submit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground tracking-widest uppercase font-mono block mb-2">Name *</label>
                <input className={inputCls} required placeholder="Your full name"
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-muted-foreground tracking-widest uppercase font-mono block mb-2">Email *</label>
                <input className={inputCls} type="email" required placeholder="your@email.com"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground tracking-widest uppercase font-mono block mb-2">Phone</label>
                <input className={inputCls} placeholder="+91 00000 00000"
                  value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-muted-foreground tracking-widest uppercase font-mono block mb-2">Service</label>
                <select className={inputCls} value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                  <option value="">Select a service</option>
                  <option>Digital Marketing</option>
                  <option>Graphic Design</option>
                  <option>Web Design</option>
                  <option>Full Package</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground tracking-widest uppercase font-mono block mb-2">Message *</label>
              <textarea className={cn(inputCls, "resize-none")} rows={5} required
                placeholder="Tell us about your project..."
                value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            </div>

            <button type="submit"
              className="w-full py-4 bg-primary text-[#071829] font-semibold tracking-wide text-sm hover:bg-[#E8C97A] transition-all duration-300 flex items-center justify-center gap-2">
              {sent ? (
                <><CheckCircle size={16} /> Message Sent! We'll be in touch.</>
              ) : (
                <><span>Send Message</span><ArrowRight size={16} /></>
              )}
            </button>
          </form>
        </FadeIn>
      </div>
    </Section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-[#040E1A] border-t border-border px-6 md:px-12 lg:px-20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <LogoMark size={40} />
              <div>
                <div className="text-base font-bold text-foreground" style={{ fontFamily: "Fraunces, serif" }}>
                  DM<span className="text-primary"> CREATIONS</span>
                </div>
                <div className="text-[10px] tracking-[0.18em] text-muted-foreground uppercase">Creative Digital Solutions</div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-xs">
              We are a full-service creative digital agency helping brands grow through strategy, design, and digital marketing.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { href: "https://instagram.com/dmcreations.in", icon: Instagram },
                { href: "mailto:dmcreations.info@gmail.com", icon: Mail },
                { href: "tel:+919715012063", icon: Phone },
              ].map(({ href, icon: Icon }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-200">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="text-xs tracking-widest uppercase text-primary font-mono mb-5">Services</div>
            <ul className="space-y-3">
              {["Digital Marketing", "Graphic Design", "Web Design", "Brand Strategy", "SEO & SEM"].map(s => (
                <li key={s} className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">{s}</li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-xs tracking-widest uppercase text-primary font-mono mb-5">Quick Links</div>
            <ul className="space-y-3">
              {[["about", "About Us"], ["services", "Services"], ["work", "Our Work"], ["process", "Process"], ["contact", "Contact"]].map(([id, label]) => (
                <li key={id}>
                  <button onClick={() => scrollTo(id)} className="text-sm text-muted-foreground hover:text-primary transition-colors">{label}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} DM Creations. All rights reserved.
          </div>
          <div className="text-xs text-muted-foreground italic" style={{ fontFamily: "Fraunces, serif" }}>
            We create. You grow.
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden" style={{ fontFamily: "Outfit, sans-serif" }}>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Stats />
      <Work />
      <Process />
      <WhyUs />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
