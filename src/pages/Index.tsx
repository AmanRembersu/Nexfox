import { Link } from "react-router-dom";
import { ArrowRight, Code, Play, Star, Download, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/layout/Header";
import { useProducts } from "@/contexts/ProductContext";

const Index = () => {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sand/50 to-transparent" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center animate-fade-up" style={{ opacity: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <Code className="w-4 h-4" />
              Production-Ready Code
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Premium <span className="text-primary">Website Templates</span> for Developers
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Launch faster with production-ready React, Next.js, and Vue templates. Clean code, modern design, instant download.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/shop">
                <Button className="btn-primary px-8 py-6 text-base gap-2">
                  Browse Templates
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a
                href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="px-8 py-6 text-base rounded-full gap-2">
                  <Play className="w-4 h-4" />
                  Watch Tutorial
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tutorial Video Section */}
      <section className="py-12 bg-card/50 border-y border-border">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <Badge variant="secondary" className="mb-4">
                <Play className="w-3 h-3 mr-1" />
                Video Tutorial
              </Badge>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
                Learn How to Use Nexfox Templates
              </h2>
              <p className="text-muted-foreground">
                Watch our comprehensive tutorial to get started with your new template in minutes
              </p>
            </div>
            <a
              href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-charcoal shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200"
                  alt="Nexfox Tutorial"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-primary-foreground ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal/90 to-transparent">
                  <h3 className="text-white font-semibold text-lg">Nexfox Tutorial: Getting Started</h3>
                  <p className="text-white/70 text-sm">Learn how to customize and deploy your template</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Why Choose Nexfox?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Premium templates designed for developers who value quality and speed
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="text-center p-6">
              <CardContent className="pt-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Code className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Clean Code</h3>
                <p className="text-sm text-muted-foreground">
                  Well-structured, documented code following best practices
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="pt-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Download className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Instant Download</h3>
                <p className="text-sm text-muted-foreground">
                  Get your source code ZIP instantly after purchase
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="pt-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Production Ready</h3>
                <p className="text-sm text-muted-foreground">
                  Deploy to production right away with minimal setup
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Templates */}
      <section className="py-16 bg-secondary/30">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                Featured Templates
              </h2>
              <p className="text-muted-foreground">
                Our most popular and highest-rated templates
              </p>
            </div>
            <Link to="/shop">
              <Button variant="outline" className="rounded-full gap-2">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link to="/shop" key={product.id}>
                <Card className="overflow-hidden group cursor-pointer card-hover">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex gap-1 mb-2">
                      {product.techStack.slice(0, 2).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs capitalize">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <h3 className="font-medium text-sm line-clamp-1 mb-1 group-hover:text-primary transition-colors">
                      {product.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-sm">{product.rating}</span>
                      </div>
                      <span className="font-bold text-primary">₹{product.price}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-charcoal text-primary">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              See Every Template in Action
            </h2>
            <p className="text-primary mb-8">
              Check out our YouTube playlist with detailed video demos of all available templates.
            </p>
             <Button variant="outline" className="px-8 py-6 text-base gap-2">
                  <Play className="w-4 h-4" />
                 <a href="https://www.youtube.com/playlist?list=PLA845Li4n3RgxkEZJsDjNuJ_eNJQXo6nc">Watch Playlist</a>
                </Button>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold">C</span>
              </div>
              <span className="font-display text-lg font-semibold">Nexfox</span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">About</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Nexfox. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
