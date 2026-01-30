import { X, Download, Heart, Share2, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface ImageViewerProps {
  isOpen: boolean;
  onClose: () => void;
  image: string;
  title: string;
  author: string;
  isPremium?: boolean;
  price?: number;
}

const ImageViewer = ({ isOpen, onClose, image, title, author, isPremium, price }: ImageViewerProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [zoom, setZoom] = useState(1);

  const handleDownload = async () => {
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

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: `Check out "${title}" by ${author} on Pinporn`,
          url: window.location.href,
        });
      } catch (error) {
        // User cancelled share
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "The link has been copied to your clipboard.",
      });
    }
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.5));

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl w-[95vw] max-h-[95vh] p-0 bg-charcoal border-border overflow-hidden">
        <VisuallyHidden>
          <DialogTitle>{title}</DialogTitle>
        </VisuallyHidden>
        
        {/* Header Actions */}
        <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start">
          <div className="flex gap-2">
            <Button
              size="icon"
              variant="secondary"
              className="w-10 h-10 rounded-full bg-card/90 hover:bg-card backdrop-blur-sm"
              onClick={handleZoomOut}
            >
              <ZoomOut className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="w-10 h-10 rounded-full bg-card/90 hover:bg-card backdrop-blur-sm"
              onClick={handleZoomIn}
            >
              <ZoomIn className="w-5 h-5" />
            </Button>
          </div>
          <div className="flex gap-2">
            <Button
              size="icon"
              variant="secondary"
              className={`w-10 h-10 rounded-full backdrop-blur-sm ${isLiked ? 'bg-primary hover:bg-primary/90' : 'bg-card/90 hover:bg-card'}`}
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-primary-foreground text-primary-foreground' : ''}`} />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="w-10 h-10 rounded-full bg-card/90 hover:bg-card backdrop-blur-sm"
              onClick={handleShare}
            >
              <Share2 className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="w-10 h-10 rounded-full bg-card/90 hover:bg-card backdrop-blur-sm"
              onClick={handleDownload}
            >
              <Download className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="w-10 h-10 rounded-full bg-card/90 hover:bg-card backdrop-blur-sm"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Image Container */}
        <div className="relative w-full h-[80vh] flex items-center justify-center overflow-auto bg-charcoal/50">
          <img
            src={image}
            alt={title}
            className="max-w-full max-h-full object-contain transition-transform duration-200"
            style={{ transform: `scale(${zoom})` }}
          />
        </div>

        {/* Footer Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-xl font-display font-bold text-primary-foreground mb-1">{title}</h2>
              <p className="text-primary-foreground/70 text-sm">by {author}</p>
            </div>
            {isPremium && price && (
              <div className="flex items-center gap-3">
                <span className="px-4 py-2 bg-primary text-primary-foreground font-bold rounded-full">
                  ${price}
                </span>
                <Button className="rounded-full bg-primary hover:bg-primary/90">
                  Purchase
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ImageViewer;
