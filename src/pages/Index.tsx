import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/Header";
import PinCard from "@/components/gallery/PinCard";
import { galleryPins } from "@/data/mockData";

const Index = () => {
  const [visiblePins, setVisiblePins] = useState(12);

  const loadMore = () => {
    setVisiblePins((prev) => Math.min(prev + 8, galleryPins.length * 2));
  };

  // Double the pins for demo
  const allPins = [...galleryPins, ...galleryPins.map(p => ({ ...p, id: p.id + 100 }))];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sand/50 to-transparent" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center animate-fade-up" style={{ opacity: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Discover Premium Digital Content
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Find Your Next
              <span className="text-primary"> Creative</span> Inspiration
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Explore millions of curated images, purchase premium digital products, and find the perfect assets for your next project.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/shop">
                <Button className="btn-primary px-8 py-6 text-base gap-2">
                  Browse Shop
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button variant="outline" className="px-8 py-6 text-base rounded-full">
                Start Creating
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Pills */}
      <section className="py-6 border-y border-border bg-card/50">
        <div className="container">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide justify-center flex-wrap">
            {["All", "Nature", "Architecture", "Abstract", "Portrait", "Travel", "Food", "Fashion"].map((cat) => (
              <Button
                key={cat}
                variant={cat === "All" ? "default" : "secondary"}
                className={`rounded-full whitespace-nowrap ${cat === "All" ? 'bg-primary' : ''}`}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-12">
        <div className="container">
          <div className="masonry-grid">
            {allPins.slice(0, visiblePins).map((pin, index) => (
              <PinCard
                key={pin.id}
                image={pin.image}
                title={pin.title}
                author={pin.author}
                height={pin.height}
                isPremium={pin.isPremium}
                price={pin.price}
                delay={index * 50}
              />
            ))}
          </div>

          {/* Load More */}
          {visiblePins < allPins.length && (
            <div className="text-center mt-12">
              <Button
                onClick={loadMore}
                variant="outline"
                className="rounded-full px-8"
              >
                Load More
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-charcoal text-primary-foreground">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Ready to Sell Your Creations?
            </h2>
            <p className="text-primary-foreground/80 mb-8">
              Join thousands of creators selling digital products on Pincraft. Easy setup, instant payments.
            </p>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-base">
              Start Selling Today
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
                <span className="text-primary-foreground font-display font-bold">P</span>
              </div>
              <span className="font-display text-lg font-semibold">Pincraft</span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">About</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Pincraft. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
