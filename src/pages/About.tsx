import { Link } from "react-router-dom";
import { ArrowRight, Code, Users, Star, Package, Heart, Zap, Globe, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import { LucideIcon } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

interface Value {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface Milestone {
  year: string;
  event: string;
}

interface Stat {
  icon: LucideIcon;
  value: string;
  label: string;
}

const VALUES: Value[] = [
  { icon: Code, title: "Code Quality First", desc: "Every template is peer-reviewed, linted, and tested before it goes live. We'd rather ship less and ship right." },
  { icon: Zap, title: "Speed as a Feature", desc: "We believe developer time is precious. Our templates cut weeks off every project, by design." },
  { icon: Heart, title: "Community Driven", desc: "Feature requests, bug reports, template ideas — our roadmap is built by the people who use our work." },
  { icon: Globe, title: "Accessible by Default", desc: "WCAG-compliant markup, semantic HTML, and keyboard navigation are table stakes, not extras." },
  { icon: Shield, title: "No Hidden Costs", desc: "One-time purchase. Full source code. No subscriptions, no seat limits, no lock-in." },
  { icon: Users, title: "Built for Real Projects", desc: "Every template is based on a real-world use case, not a design exercise. Battle-tested from day one." },
];

const MILESTONES: Milestone[] = [
  { year: "2024", event: "Nexfox launched with 12 templates and 0 customers." },
  { year: "2025", event: "Crossed 100 downloads. Expanded to Vue and Next.js ecosystems." },
  { year: "2026", event: "YouTube channel hit 2K subscribers. 100+ templates milestone." },
];

const STATS: Stat[] = [
  { icon: Package, value: "100+", label: "Templates" },
  { icon: Users, value: "1,200+", label: "Developers" },
  { icon: Star, value: "4.3 / 5", label: "Avg Rating" },
  { icon: Globe, value: "10+", label: "Countries" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sand/50 to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-5 px-3 py-1 text-xs">Our Story</Badge>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight">
              We Build So You{" "}
              <span className="text-primary">Ship Faster</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
              Nexfox was born from frustration. Too many template marketplaces sold beautiful screenshots wrapping messy, unmaintainable code. We decided to do it differently — production-grade, developer-first, honest pricing.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/shop">
                <Button className="btn-primary rounded-full px-8 py-6 text-base gap-2">
                  Browse Templates <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" className="rounded-full px-8 py-6 text-base gap-2">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card/40 py-10">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label}>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="font-display font-bold text-3xl mb-1">{value}</div>
                <div className="text-muted-foreground text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-4 text-xs px-3 py-1">Our Mission</Badge>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 leading-tight">
                Raise the Bar for{" "}
                <span className="text-primary">Template Quality</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Every Nexfox template goes through a rigorous quality checklist before it's listed. We check for performance, accessibility, code consistency, documentation, and real-world deployability.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-5">
                We're not a platform that lets anyone upload anything. We're a curated library maintained by developers who ship production code every day. If we wouldn't use it ourselves, it doesn't ship.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our goal is simple: give you a codebase so solid that you spend your time building features — not debugging boilerplate.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-3xl scale-110" />
              <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Team working"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-white font-display font-semibold text-lg">"Code is read far more often than it is written."</p>
                  <p className="text-white/60 text-sm mt-1">— Our founding principle</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary/20 border-y border-border">
        <div className="container">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-4 text-xs px-3 py-1">What We Stand For</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Our Values</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              These aren't corporate buzzwords. They're the decisions we make every day.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <Card key={title} className="p-6 hover:border-primary/40 transition-colors">
                <CardContent className="p-0">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-4 text-xs px-3 py-1">Our Journey</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">How We Got Here</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-10">
              {MILESTONES.map(({ year, event }) => (
                <div key={year} className="flex gap-8 items-start">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shrink-0 relative z-10 shadow-lg">
                    <span className="text-primary-foreground font-display font-bold text-xs">{year}</span>
                  </div>
                  <div className="pt-4">
                    <p className="text-muted-foreground leading-relaxed">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

     

      {/* CTA */}
      <section className="py-20 bg-charcoal relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="container relative text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-primary">
            Ready to Ship Something Great?
          </h2>
          <p className="text-primary/70 mb-8 max-w-lg mx-auto">
            Browse our full template library and find your next project's foundation.
          </p>
          <Link to="/shop">
            <Button className="btn-primary rounded-full px-10 py-6 text-base gap-2">
              Browse Templates <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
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
              <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
              <Link to="/terms" className="hover:text-foreground transition-colors">Terms</Link>
              <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 Nexfox. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;