import { useState } from "react";
import { Heart, ShoppingCart, ExternalLink, Layout, Briefcase, ShoppingBag, LayoutDashboard, FileText, Rocket, Youtube } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { TemplateCategory, TechStack } from "@/contexts/ProductContext";

interface ProductCardProps {
  id: number;
  image: string;
  title: string;
  creator: string;
  price: number;
  originalPrice?: number;
  category: TemplateCategory;
  techStack: TechStack[];
  rating?: number;
  reviews?: number;
  previewUrl: string;
  fileUrl: string;
  demoVideoUrl?: string;
  delay?: number;
}

const categoryIcons: Record<TemplateCategory, React.ReactNode> = {
  landing: <Rocket className="w-3.5 h-3.5" />,
  portfolio: <Briefcase className="w-3.5 h-3.5" />,
  ecommerce: <ShoppingBag className="w-3.5 h-3.5" />,
  dashboard: <LayoutDashboard className="w-3.5 h-3.5" />,
  blog: <FileText className="w-3.5 h-3.5" />,
  saas: <Layout className="w-3.5 h-3.5" />,
};

const categoryLabels: Record<TemplateCategory, string> = {
  landing: "Landing Page",
  portfolio: "Portfolio",
  ecommerce: "E-commerce",
  dashboard: "Dashboard",
  blog: "Blog",
  saas: "SaaS",
};

const techColors: Record<TechStack, string> = {
  react: "bg-blue-500/10 text-blue-500",
  vue: "bg-green-500/10 text-green-500",
  nextjs: "bg-foreground/10 text-foreground",
  html: "bg-orange-500/10 text-orange-500",
  tailwind: "bg-cyan-500/10 text-cyan-500",
  typescript: "bg-blue-600/10 text-blue-600",
};

const ProductCard = ({ 
  id,
  image, 
  title, 
  creator, 
  price, 
  originalPrice, 
  category, 
  techStack,
  rating = 4.5, 
  reviews = 0,
  previewUrl,
  fileUrl,
  demoVideoUrl,
  delay = 0 
}: ProductCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({ id, image, title, creator, price, category, fileUrl });
  };

  const handlePreview = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(previewUrl, "_blank");
  };

  const handleWatchDemo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (demoVideoUrl) {
      window.open(demoVideoUrl, "_blank");
    }
  };

  const discount = originalPrice ? Math.round((1 - price / originalPrice) * 100) : 0;

  return (
    <div 
      className="group animate-fade-up"
      style={{ animationDelay: `${delay}ms`, opacity: 0 }}
    >
      <div className="bg-card rounded-2xl overflow-hidden shadow-card card-hover">
        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-secondary animate-pulse" />
          )}
          <img 
            src={image} 
            alt={title}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
          />

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm gap-1.5">
              {categoryIcons[category]}
              {categoryLabels[category]}
            </Badge>
          </div>

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 right-3 px-2 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
              -{discount}%
            </div>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <Button 
              size="icon" 
              className="w-10 h-10 rounded-full bg-card hover:bg-card/90"
              onClick={handlePreview}
              title="Live Preview"
            >
              <ExternalLink className="w-5 h-5 text-foreground" />
            </Button>
            {demoVideoUrl && (
              <Button 
                size="icon" 
                className="w-10 h-10 rounded-full bg-red-500 hover:bg-red-600"
                onClick={handleWatchDemo}
                title="Watch Demo"
              >
                <Youtube className="w-5 h-5 text-white" />
              </Button>
            )}
            <Button 
              size="icon" 
              className="w-10 h-10 rounded-full bg-primary hover:bg-primary/90"
              onClick={handleAddToCart}
              title="Add to Cart"
            >
              <ShoppingCart className="w-5 h-5" />
            </Button>
            <Button 
              size="icon" 
              className={`w-10 h-10 rounded-full ${isLiked ? 'bg-primary' : 'bg-card hover:bg-card/90'}`}
              onClick={(e) => {
                e.stopPropagation();
                setIsLiked(!isLiked);
              }}
              title="Add to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-primary-foreground text-primary-foreground' : 'text-foreground'}`} />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Tech Stack Badges */}
          <div className="flex gap-1.5 flex-wrap mb-2">
            {techStack.slice(0, 3).map((tech) => (
              <Badge key={tech} variant="secondary" className={`text-xs ${techColors[tech]}`}>
                {tech}
              </Badge>
            ))}
          </div>

          <h3 className="font-medium text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-xs text-muted-foreground mb-3">by {creator}</p>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'text-amber-400' : 'text-muted'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-primary">₹{price}</span>
              {originalPrice && (
                <span className="text-sm text-muted-foreground line-through">₹{originalPrice}</span>
              )}
            </div>
            <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90" onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
