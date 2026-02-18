import { Link } from "react-router-dom";
import { ArrowRight, Code, Play, Star, Download, Zap, ChevronLeft, ChevronRight, CheckCircle, Users, Package, TrendingUp, Globe, Layers, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import { useProducts } from "@/contexts/ProductContext";
import { useState, useEffect, useCallback } from "react";

// ── Hero Carousel Data ──────────────────────────────────────────────────────
const HERO_SLIDES = [
  {
    tag: "Bestseller",
    title: "Landing Page",
    subtitle: "React + Tailwind",
    description: "Fully responsive landing page with dark mode, charts. Start your campaign in days.",
    image: "/images/project_13.png",
    badge: "React",
    price: "₹99",
  },
  {
    tag: "Old Drop",
    title: "Emailer",
    subtitle: "Pure JavaScript",
    description: "This is Emailer , Mostly used for applying jobs that automatically applies for the jobs and sends emails and takes the data from a json file .",
    image: "/images/project_7.png",
    badge: "Next.js",
    price: "₹99",
  },
  {
    tag: "Portfolio Pro",
    title: "Developer Portfolio",
    subtitle: "React + tailwind",
    description: "A sleek, modern portfolio template designed for developers to showcase their projects, skills, and experience with a clean, responsive design.",
    image: "./images/project_14.png",
    badge: "React",
    price: "₹99",
  },
  {
    tag: "new drop",
    title: "Food delivery Application",
    subtitle: "React + android code + apk + ios code ( with different templates each )",
    description: "Complete food delivery application with user and restaurant interfaces.",
    image: "./images/project_9.png",
    badge: "React",
    price: "₹999",
  },
];

const STATS = [
  { icon: Package, value: "100+", label: "Premium Templates" },
  { icon: Users, value: "1200+", label: "Developers Served" },
  { icon: Star, value: "4.3★", label: "Average Rating" },
  { icon: Download, value: "500+", label: "Downloads" },
];

const TESTIMONIALS = [
  {
    name: "Aryan Mehta",
    role: "Full-Stack Developer",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
    review: "Saved me 3 weeks of work. The code quality is insane — clean, documented, and production-ready from day one.",
    rating: 5,
    template: "SaaS Dashboard",
  },
  {
    name: "Priya Nair",
    role: "Freelance Designer & Dev",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
    review: "I used the e-commerce template for a client project. They loved it. I've already bought 3 more templates!",
    rating: 5,
    template: "E-Commerce Storefront",
  },
  {
    name: "Rahul Verma",
    role: "Startup Founder",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    review: "We launched our MVP in 2 days using the SaaS template. Investors were impressed by how polished everything looked.",
    rating: 5,
    template: "SaaS Dashboard",
  },
];



// ── Hero Carousel Component ─────────────────────────────────────────────────
const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((index) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning]);

  const next = () => goTo((current + 1) % HERO_SLIDES.length);
  const prev = () => goTo((current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [current]);

  const slide = HERO_SLIDES[current];

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-background">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          key={current}
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover"
          style={{
            opacity: isTransitioning ? 0 : 0.12,
            transition: "opacity 0.6s ease",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Decorative grid */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container relative z-10 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <div
              key={`tag-${current}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6"
              style={{ animation: "fadeSlideUp 0.5s ease both" }}
            >
              {slide.tag}
            </div>

            <h1
              key={`title-${current}`}
              className="font-display text-5xl md:text-7xl font-bold mb-4 leading-[1.05]"
              style={{ animation: "fadeSlideUp 0.5s ease 0.1s both" }}
            >
              Premium{" "}
              <span className="text-primary relative">
                Website
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none" style={{ height: "8px" }}>
                  <path d="M0 6 Q50 0 100 6 Q150 0 200 6" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5" />
                </svg>
              </span>
              <br />Templates
            </h1>

            <p
              key={`desc-${current}`}
              className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed"
              style={{ animation: "fadeSlideUp 0.5s ease 0.2s both" }}
            >
              {slide.description}
            </p>

            <div
              className="flex flex-wrap gap-4 mb-10"
              style={{ animation: "fadeSlideUp 0.5s ease 0.3s both" }}
            >
              <Link to="/shop">
                <Button className="btn-primary px-8 py-6 text-base gap-2 rounded-full">
                  Browse All Templates
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a
                href="https://www.youtube.com/playlist?list=PLA845Li4n3RgxkEZJsDjNuJ_eNJQXo6nc"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="px-8 py-6 text-base rounded-full gap-2">
                  <Play className="w-4 h-4" />
                  Watch Demos
                </Button>
              </a>
            </div>

            {/* Trust badges */}
            <div
              className="flex flex-wrap gap-5 text-sm text-muted-foreground"
              style={{ animation: "fadeSlideUp 0.5s ease 0.4s both" }}
            >
              {["Instant ZIP Download", "Clean & Documented Code", "Lifetime Updates"].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Template Preview Card */}
          <div className="relative hidden lg:block">
            {/* Floating glow */}
            <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-3xl scale-110" />

            <div
              key={`card-${current}`}
              className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-2xl"
              style={{ animation: "scaleIn 0.5s ease both" }}
            >
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 mx-4 bg-background/60 rounded-md px-3 py-1 text-xs text-muted-foreground font-mono">
                  nexfox.io/templates/{slide.title.toLowerCase().replace(/\s+/g, "-")}
                </div>
              </div>

              <div className="relative aspect-[16/10]">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                {/* Overlay info bar */}
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-end justify-between">
                    <div>
                      <Badge className="mb-2 bg-primary text-primary-foreground text-xs">{slide.badge}</Badge>
                      <h3 className="text-white font-display font-bold text-xl">{slide.title}</h3>
                      <p className="text-white/60 text-sm">{slide.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-white/60 text-xs mb-1">Starting at</div>
                      <div className="text-primary font-display font-bold text-2xl">{slide.price}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat chips */}
            <div className="absolute -top-4 -right-4 bg-card border border-border rounded-xl px-4 py-2.5 shadow-lg flex items-center gap-2 text-sm">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="font-bold">4.3</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl px-4 py-2.5 shadow-lg flex items-center gap-2 text-sm">
              <Download className="w-4 h-4 text-primary" />
              <span className="font-bold">Instant Download</span>
            </div>
          </div>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center gap-4 mt-12">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 h-2.5 bg-primary"
                    : "w-2.5 h-2.5 bg-border hover:bg-muted-foreground"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <span className="text-sm text-muted-foreground ml-2">
            {current + 1} / {HERO_SLIDES.length}
          </span>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95) translateY(16px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  );
};

// ── Main Page ───────────────────────────────────────────────────────────────
const Index = () => {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* ── Hero with Carousel ── */}
      <HeroCarousel />

      {/* ── Stats Bar ── */}
      <section className="border-y border-border bg-card/40 backdrop-blur-sm py-8">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-display font-bold text-xl">{value}</div>
                  <div className="text-muted-foreground text-sm">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What We Sell — Value Prop ── */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image collage */}
            <div className="relative h-[480px] hidden lg:block">
              <div className="absolute top-0 left-0 w-[58%] h-[55%] rounded-2xl overflow-hidden border border-border shadow-xl">
                <img src="./images/project_6.png" alt="Dashboard" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 left-0 w-[46%] h-[48%] rounded-2xl overflow-hidden border border-border shadow-xl">
                <img src="./images/project_8.png" alt="E-commerce" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-[12%] right-0 w-[40%] h-[88%] rounded-2xl overflow-hidden border border-border shadow-xl">
                <img src="./images/project_9_ios.png" alt="Portfolio" className="w-full h-full object-cover" />
              </div>
              {/* Floating badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center shadow-2xl z-10">
                <Layers className="w-7 h-7" />
              </div>
            </div>

            {/* Text */}
            <div>
              <Badge variant="secondary" className="mb-4 text-xs px-3 py-1">What We Offer</Badge>
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 leading-tight">
                Buy Ready-Made,{" "}
                <span className="text-primary">Ship in Days</span>
                <br />Not Months
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Every Nexfox template is a complete, production-ready codebase — not a static mockup. You get the full source code, assets, and documentation to deploy immediately.
              </p>

              <div className="space-y-5 mb-10">
                {[
                  { icon: Code, title: "Full Source Code", desc: "Every file, every component, commented and structured." },
                  { icon: Shield, title: "Best Practices Guaranteed", desc: "Accessibility, SEO, performance — baked in by default." },
                  { icon: Globe, title: "Deploy Anywhere", desc: "Vercel, Netlify, AWS, or your own server. Zero lock-in." },
                  { icon: TrendingUp, title: "Regular Updates", desc: "Templates evolve with the ecosystem. Your license, forever." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4.5 h-4.5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{title}</h4>
                      <p className="text-sm text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/shop">
                <Button className="btn-primary rounded-full px-8 py-6 text-base gap-2">
                  Explore the Store
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

   

      {/* ── Featured Templates ── */}
      <section className="py-20">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <Badge variant="secondary" className="mb-3 text-xs px-3 py-1">Hand-Picked</Badge>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
                Featured Templates
              </h2>
              <p className="text-muted-foreground">
                Our most popular and highest-rated templates this month
              </p>
            </div>
            <Link to="/shop">
              <Button variant="outline" className="rounded-full gap-2 hidden md:flex">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link to="/shop" key={product.id}>
                <Card className="overflow-hidden group cursor-pointer card-hover h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-card/90 text-foreground text-xs backdrop-blur-sm border border-border/50">
                        {product.techStack?.[0]}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4 flex-1 flex flex-col">
                    <div className="flex gap-1 mb-2">
                      {product.techStack?.slice(0, 2).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs capitalize">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <h3 className="font-medium text-sm line-clamp-1 mb-1 group-hover:text-primary transition-colors flex-1">
                      {product.title}
                    </h3>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-medium">{product.rating}</span>
                      </div>
                      <span className="font-bold text-primary font-display">₹{product.price}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link to="/shop">
              <Button variant="outline" className="rounded-full gap-2">
                View All Templates <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-20 bg-card/30 border-y border-border">
        <div className="container">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-4 text-xs px-3 py-1">Simple Process</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              From Purchase to Production
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Three steps stand between you and a fully deployed website
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-[calc(16.6%+24px)] right-[calc(16.6%+24px)] h-px bg-gradient-to-r from-primary/30 via-primary to-primary/30" />

            {[
              {
                step: "01",
                icon: Package,
                title: "Pick a Template",
                desc: "Browse our marketplace and find the perfect starting point for your project.",
              },
              {
                step: "02",
                icon: Download,
                title: "Instant Download",
                desc: "Complete checkout and get your ZIP file with all source code immediately.",
              },
              {
                step: "03",
                icon: Zap,
                title: "Ship to Production",
                desc: "Customize, brand, and deploy. Your site goes live in hours, not weeks.",
              },
            ].map(({ step, icon: Icon, title, desc }) => (
              <div key={step} className="flex flex-col items-center text-center relative">
                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mb-5 shadow-lg relative z-10">
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="text-xs font-mono text-primary/60 mb-2 tracking-widest">{step}</div>
                <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4 text-xs px-3 py-1">Loved by Developers</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              What Builders Are Saying
            </h2>
            <p className="text-muted-foreground">Real feedback from real developers who shipped with Nexfox</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, avatar, review, rating, template }) => (
              <Card key={name} className="p-6 flex flex-col gap-4 hover:border-primary/40 transition-colors">
                <div className="flex gap-1">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{review}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-sm">{name}</div>
                    <div className="text-xs text-muted-foreground">{role}</div>
                  </div>
                  <Badge variant="secondary" className="ml-auto text-xs">{template}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── YouTube Tutorial Section ── */}
      <section className="py-16 bg-secondary/20 border-y border-border">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <Badge variant="secondary" className="mb-4 text-xs px-3 py-1">
                <Play className="w-3 h-3 mr-1" />
                Video Tutorial
              </Badge>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                Watch Before You Buy
              </h2>
              <p className="text-muted-foreground">
                See exactly what you're getting — live demos, code walkthroughs, and deployment guides
              </p>
            </div>
            <a
              href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-charcoal shadow-2xl border border-border">
                <img
                  src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200"
                  alt="Nexfox Tutorial"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-10 h-10 text-primary-foreground ml-1.5" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal/90 to-transparent">
                  <h3 className="text-white font-display font-semibold text-lg mb-1">
                    Nexfox Tutorial: Getting Started in 10 Minutes
                  </h3>
                  <p className="text-white/60 text-sm">
                    Download → Customize → Deploy. The complete workflow from scratch.
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="py-24 bg-charcoal relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="container relative">
          <div className="max-w-2xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/20 text-primary border-primary/30">
               Full Video Library
            </Badge>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-5 text-primary leading-tight">
              See Every Template
              <br />In Action
            </h2>
            <p className="text-primary/70 mb-10 text-lg max-w-lg mx-auto">
              Our YouTube playlist features live demos, code tours, and deployment guides for every template we sell.
            </p>
            <a
              href="https://www.youtube.com/playlist?list=PLA845Li4n3RgxkEZJsDjNuJ_eNJQXo6nc"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="btn-primary px-10 py-6 text-base gap-2 rounded-full">
                <Play className="w-5 h-5" />
                Watch Full Playlist
              </Button>
            </a>
            <div className="mt-8 flex justify-center gap-8 text-sm text-primary/50">
              <span>50+ Videos</span>
              <span>50–60 sec each</span>
              <span> Always Free</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-12 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold">N</span>
              </div>
              <span className="font-display text-lg font-semibold">Nexfox</span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="/about" className="hover:text-foreground transition-colors">About</a>
              <a href="/terms" className="hover:text-foreground transition-colors">Terms</a>
              <a href="/privacy" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="/contact" className="hover:text-foreground transition-colors">Contact</a>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 Nexfox. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;