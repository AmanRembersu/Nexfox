import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/Header";
import ProductCard from "@/components/shop/ProductCard";
import CategoryFilter from "@/components/shop/CategoryFilter";
import TechStackFilter from "@/components/shop/TechStackFilter";
import { useProducts } from "@/contexts/ProductContext";

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeTechStack, setActiveTechStack] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const { products } = useProducts();

  const handleTechChange = (tech: string) => {
    setActiveTechStack((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesTech = activeTechStack.length === 0 || 
      activeTechStack.some((tech) => product.techStack.includes(tech as any));
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.creator.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesTech && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-sand/50 to-transparent">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center animate-fade-up" style={{ opacity: 0 }}>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Premium <span className="text-primary">Website Templates</span>
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Production-ready templates for React, Next.js, Vue & more. Download source code instantly after purchase.
            </p>
            
            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                placeholder="Search templates..." 
                className="pl-12 pr-4 py-6 rounded-full bg-card border-border text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-border">
        <div className="container">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <CategoryFilter 
                activeCategory={activeCategory} 
                onCategoryChange={setActiveCategory} 
              />
              <div className="flex items-center gap-2">
                <Button variant="outline" className="rounded-full gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </Button>
                <select className="px-4 py-2 rounded-full bg-secondary border-0 text-sm">
                  <option>Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Most Popular</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Tech Stack:</span>
              <TechStackFilter activeTech={activeTechStack} onTechChange={handleTechChange} />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  image={product.image}
                  title={product.title}
                  creator={product.creator}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  category={product.category}
                  techStack={product.techStack}
                  rating={product.rating}
                  reviews={product.reviews}
                  previewUrl={product.previewUrl}
                  fileUrl={product.fileUrl}
                  demoVideoUrl={product.demoVideoUrl}
                  delay={index * 100}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No templates found matching your criteria.</p>
              <Button 
                variant="link" 
                className="text-primary mt-2"
                onClick={() => {
                  setActiveCategory("all");
                  setActiveTechStack([]);
                  setSearchQuery("");
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Templates" },
              { value: "15K+", label: "Downloads" },
              { value: "200+", label: "Developers" },
              { value: "4.9★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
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
              <span className="font-display text-lg font-semibold">CodeCraft</span>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">About</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 CodeCraft. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Shop;
