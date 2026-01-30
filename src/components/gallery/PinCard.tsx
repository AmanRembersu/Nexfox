import { useState } from "react";
import { Heart, Share2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import ImageViewer from "./ImageViewer";

interface PinCardProps {
  image: string;
  title: string;
  author: string;
  height?: "short" | "medium" | "tall";
  isPremium?: boolean;
  price?: number;
  delay?: number;
}

const heightMap = {
  short: "h-48",
  medium: "h-64",
  tall: "h-80",
};

const PinCard = ({ image, title, author, height = "medium", isPremium, price, delay = 0 }: PinCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (isPremium) {
      toast({
        title: "Premium Content",
        description: "Please purchase this item to download.",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch(image);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${title.replace(/\s+/g, "-").toLowerCase()}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      toast({
        title: "Download Started",
        description: "Your image is being downloaded.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to download the image. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <div 
        className="masonry-item group cursor-pointer"
        style={{ animationDelay: `${delay}ms` }}
        onClick={() => setIsViewerOpen(true)}
      >
        <div className="relative rounded-2xl overflow-hidden bg-secondary shadow-card card-hover">
          {/* Image */}
          <div className={`relative ${heightMap[height]} overflow-hidden`}>
            {!imageLoaded && (
              <div className="absolute inset-0 bg-secondary animate-pulse" />
            )}
            <img 
              src={image} 
              alt={title}
              className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImageLoaded(true)}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Premium Badge */}
            {isPremium && (
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                Premium
              </div>
            )}

            {/* Actions */}
            <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button 
                size="icon" 
                variant="secondary" 
                className="w-8 h-8 rounded-full bg-card/90 hover:bg-card"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLiked(!isLiked);
                }}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-primary text-primary' : ''}`} />
              </Button>
            </div>

            {/* Bottom Actions */}
            <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex gap-2">
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="w-8 h-8 rounded-full bg-card/90 hover:bg-card"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="w-8 h-8 rounded-full bg-card/90 hover:bg-card"
                  onClick={handleDownload}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
              {isPremium && price && (
                <span className="px-3 py-1.5 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                  ${price}
                </span>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="p-3">
            <h3 className="font-medium text-sm line-clamp-1">{title}</h3>
            <p className="text-xs text-muted-foreground mt-1">{author}</p>
          </div>
        </div>
      </div>

      <ImageViewer
        isOpen={isViewerOpen}
        onClose={() => setIsViewerOpen(false)}
        image={image}
        title={title}
        author={author}
        isPremium={isPremium}
        price={price}
      />
    </>
  );
};

export default PinCard;
