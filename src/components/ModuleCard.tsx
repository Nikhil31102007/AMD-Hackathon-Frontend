import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import type { Module } from "@/data/mockData";

interface Props {
  module: Module;
  index: number;
}

const ModuleCard = ({ module }: Props) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleClick = () => {
    if (module.active && module.route) {
      navigate(module.route);
    } else {
      toast({
        title: "Module under development",
        description: `${module.title} is coming soon. Stay tuned!`,
      });
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`glass-card-hover rounded-xl p-6 text-left w-full ${
        !module.active ? "opacity-60" : ""
      }`}
    >
      <div className="text-3xl mb-4">{module.icon}</div>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        {module.title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {module.description}
      </p>
      {module.active ? (
        <span className="inline-block mt-4 text-xs font-semibold text-primary">
          Explore →
        </span>
      ) : (
        <span className="inline-block mt-4 text-xs font-medium text-muted-foreground animate-pulse-subtle">
          Coming Soon
        </span>
      )}
    </button>
  );
};

export default ModuleCard;
