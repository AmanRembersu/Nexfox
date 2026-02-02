import { Badge } from "@/components/ui/badge";

interface TechStackFilterProps {
  activeTech: string[];
  onTechChange: (tech: string) => void;
}

const techStacks = [
  { id: "react", label: "React", color: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20" },
  { id: "vue", label: "Vue", color: "bg-green-500/10 text-green-500 hover:bg-green-500/20" },
  { id: "nextjs", label: "Next.js", color: "bg-foreground/10 text-foreground hover:bg-foreground/20" },
  { id: "html", label: "HTML", color: "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20" },
  { id: "tailwind", label: "Tailwind", color: "bg-cyan-500/10 text-cyan-500 hover:bg-cyan-500/20" },
  { id: "typescript", label: "TypeScript", color: "bg-blue-600/10 text-blue-600 hover:bg-blue-600/20" },
];

const TechStackFilter = ({ activeTech, onTechChange }: TechStackFilterProps) => {
  return (
    <div className="flex gap-2 flex-wrap">
      {techStacks.map((tech) => (
        <Badge
          key={tech.id}
          variant="secondary"
          className={`cursor-pointer transition-all ${tech.color} ${
            activeTech.includes(tech.id) ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
          }`}
          onClick={() => onTechChange(tech.id)}
        >
          {tech.label}
        </Badge>
      ))}
    </div>
  );
};

export default TechStackFilter;
