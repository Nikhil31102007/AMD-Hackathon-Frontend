export interface LaptopRecommendation {
  id: number;
  model: string;
  os: string;
  ram: string;
  graphics: string;
  storage: string;
  price: string;
  core: number;
  why: string[];
}



export const mockChatResponses: Record<string, string> = {
  default:
    "Based on the specifications you provided, I selected these laptops by weighing your usage priorities against performance benchmarks. The top pick scored highest in multi-threaded CPU performance and GPU compute, which aligns with your stated needs.",
  ranking:
    "The ranking is determined by a weighted score: 40% CPU performance, 25% GPU capability, 15% battery life, 10% build quality, and 10% value. Each laptop was evaluated against these criteria using verified benchmark data only.",
  price:
    "All three recommendations fall within your specified budget range. The price-to-performance ratio was a secondary factor — I prioritized matching your use-case requirements first, then optimized for value.",
  fallback:
    "I can only provide analysis based on the recommendation data available. If you have a specific question about the listed specifications or scoring methodology, I'm happy to elaborate.",
};

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  active: boolean;
  route?: string;
}

export const modules: Module[] = [
  {
    id: "laptop",
    title: "Laptop Recommendation",
    description: "Find the perfect laptop based on your needs, budget, and performance priorities.",
    icon: "💻",
    active: true,
    route: "/recommend",
  },
  {
    id: "smartphone",
    title: "Smartphone Advisor",
    description: "Compare smartphones with intelligent spec analysis and real-world usage mapping.",
    icon: "📱",
    active: false,
  },
  {
    id: "gpu",
    title: "GPU Selector",
    description: "Choose the right graphics card for gaming, rendering, or machine learning workloads.",
    icon: "🎮",
    active: false,
  },
  {
    id: "cloud",
    title: "Cloud Planner",
    description: "Optimize your cloud infrastructure with cost-aware resource recommendations.",
    icon: "☁️",
    active: false,
  },
  {
    id: "devops",
    title: "DevOps Stack Advisor",
    description: "Build your CI/CD pipeline with the right tools for your team size and workflow.",
    icon: "⚙️",
    active: false,
  },
  {
    id: "hardware",
    title: "AI Hardware Planner",
    description: "Plan your AI training and inference hardware stack for optimal performance per dollar.",
    icon: "🧠",
    active: false,
  },
];
