import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/Header";

const collections = [
  {
    id: 1,
    title: "Nature Escapes",
    description: "Breathtaking landscapes and natural wonders",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800",
    items: 234,
  },
  {
    id: 2,
    title: "Urban Architecture",
    description: "Modern cityscapes and architectural marvels",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800",
    items: 156,
  },
  {
    id: 3,
    title: "Abstract Art",
    description: "Contemporary abstract digital artworks",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800",
    items: 89,
  },
  {
    id: 4,
    title: "Business Essentials",
    description: "Templates and resources for professionals",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
    items: 312,
  },
  {
    id: 5,
    title: "Mindfulness & Wellness",
    description: "Audio guides and meditation resources",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800",
    items: 67,
  },
  {
    id: 6,
    title: "Creative Writing",
    description: "E-books and writing guides",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800",
    items: 145,
  },
];

const Collections = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-sand/50 to-transparent">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center animate-fade-up" style={{ opacity: 0 }}>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Curated <span className="text-primary">Collections</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Hand-picked collections of the best digital content, organized by theme and style.
            </p>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection, index) => (
              <div
                key={collection.id}
                className="group relative rounded-2xl overflow-hidden bg-card shadow-card card-hover animate-fade-up cursor-pointer"
                style={{ animationDelay: `${index * 100}ms`, opacity: 0 }}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="font-display text-2xl font-bold mb-2">
                      {collection.title}
                    </h3>
                    <p className="text-white/80 text-sm mb-3">
                      {collection.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white/70">
                        {collection.items} items
                      </span>
                      <Button 
                        size="sm" 
                        className="rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm gap-1"
                      >
                        Explore
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-card border-y border-border">
        <div className="container">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-display text-3xl font-bold mb-4">
              Stay Inspired
            </h2>
            <p className="text-muted-foreground mb-6">
              Get weekly curated collections and exclusive deals delivered to your inbox.
            </p>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="rounded-full px-6 bg-primary">
                Subscribe
              </Button>
            </div>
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

export default Collections;
