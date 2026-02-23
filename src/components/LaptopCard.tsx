import { useEffect, useState, useRef } from "react";
import type { LaptopRecommendation } from "@/data/mockData";
import {
  Cpu,
  MemoryStick,
  HardDrive,
  Monitor,
  IndianRupee,
  Microchip
} from "lucide-react";
import gsap from "gsap";

interface Props {
  laptop: LaptopRecommendation;
  rank: number;
}

const LaptopCard = ({ laptop, rank }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const checkSize = () => {
      setIsDesktop(window.innerWidth >= 1024); // Tailwind lg breakpoint
    };

    checkSize();
    window.addEventListener("resize", checkSize);

    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const flipTo = (deg: number) => {
    if (!cardRef.current) return;

    gsap.to(cardRef.current, {
      rotationY: deg,
      duration: 0.6,
      ease: "power2.out"
    });
  };

  const handleEnter = () => {
    if (isDesktop) flipTo(180);
  };

  const handleLeave = () => {
    if (isDesktop) flipTo(0);
  };

  const handleClick = () => {
    if (!isDesktop) {
      const newState = !flipped;
      setFlipped(newState);
      flipTo(newState ? 180 : 0);
    }
  };

  const specs = [
    { icon: Cpu, label: "OS", value: laptop.os },
    { icon: MemoryStick, label: "RAM", value: laptop.ram },
    { icon: Monitor, label: "GPU", value: laptop.graphics },
    { icon: HardDrive, label: "Storage", value: laptop.storage },
    { icon: IndianRupee, label: "Price", value: laptop.price },
    { icon: Microchip, label: "Core", value: laptop.core }
  ];

  return (
    <div
      style={{ perspective: "1000px" }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      className="cursor-pointer"
    >
      <div
        ref={cardRef}
        style={{
          position: "relative",
          transformStyle: "preserve-3d"
        }}
      >
        {/* FRONT */}
        <div
          className="glass-card-hover rounded-xl p-6 relative overflow-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-primary text-primary-foreground">
            #{rank}
          </div>

          <h3 className="text-lg font-bold text-foreground mb-4 pr-10">
            {laptop.model}
          </h3>

          <div className="space-y-3 mb-5">
            {specs.map((spec) => (
              <div key={spec.label} className="flex items-center gap-3">
                <spec.icon size={14} className="text-primary shrink-0" />
                <span className="text-xs text-muted-foreground w-14">
                  {spec.label}
                </span>
                <span className="text-sm text-foreground">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* BACK */}
        <div
          className="glass-card-hover rounded-xl p-6 absolute inset-0 overflow-hidden flex flex-col"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)"
          }}
        >
          <div className="relative w-full">
            <div className="absolute top-0 right-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-primary text-primary-foreground">
              #{rank}
            </div>

            <h3 className="text-lg font-bold text-foreground mb-6">
              Why This Laptop?
            </h3>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <ul className="space-y-3 text-sm text-foreground w-full max-w-[90%] text-center">
              {laptop.why?.map((reason: string, index: number) => (
                <li
                  key={index}
                  className="bg-muted/40 rounded-md px-3 py-2 border border-border/30"
                >
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LaptopCard;