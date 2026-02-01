import { Github, ExternalLink, Code, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Developer = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-lg border-border/50 bg-card/50 backdrop-blur-sm">
        <CardContent className="pt-8 pb-6">
          <div className="text-center">
            {/* Profile Picture */}
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden border-2 border-primary/20">
                <img
                  src="https://github.com/AmanRembersu.png"
                  alt="Developer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<span class="text-4xl font-bold text-primary">A</span>';
                  }}
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Code className="w-4 h-4 text-primary-foreground" />
              </div>
            </div>

            {/* Name & Title */}
            <h1 className="font-display text-2xl font-bold mb-2">Aman</h1>
            <p className="text-muted-foreground text-sm mb-6">
              Developer & Creator of WallCraft
            </p>

            {/* Description */}
            <div className="bg-secondary/50 rounded-xl p-4 mb-6 text-left">
              <p className="text-sm text-foreground/80 leading-relaxed">
                Hey! 👋 I'm the developer behind WallCraft. Passionate about creating 
                beautiful digital experiences and bringing ideas to life through code. 
                This platform is built with love to help photographers and artists 
                share their stunning 8K wallpapers with the world.
              </p>
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <a
                href="https://github.com/AmanRembersu"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button
                  variant="outline"
                  className="w-full rounded-full gap-2 hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <Github className="w-5 h-5" />
                  GitHub
                  <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                </Button>
              </a>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-border/50">
              <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> by Aman
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Developer;
