import { useState, useEffect, useRef } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import gsap from "gsap";
import LaptopCard from "@/components/LaptopCard";
import { getRecommendations, type RecommendationRequest } from "@/lib/api";
import type { LaptopRecommendation } from "@/data/mockData";
import { Loader2 } from "lucide-react";
import axios from 'axios'
const purposes = ["Gaming", "Programming", "Video Editing", "Office", "Student", "Machine Learning"];
const priorities = ["Balanced", "Performance", "Battery"];
const brands = ["AMD", "Intel", "No Preference"];

const Recommend = () => {
  const [selectedPurposes, setSelectedPurposes] = useState<string[]>([]);

  let key =0;

  const [budgetMax, setBudgetMax] = useState(2500);
  const [priority, setPriority] = useState("Balanced");
  const [brand, setBrand] = useState("No Preference");
  const [Query, setQuery] = useState<string | null>(null)
  const [results, setResults] = useState<LaptopRecommendation[] | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const resultsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    }
  }, []);

  const togglePurpose = (p: string) =>
    setSelectedPurposes((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );

  const buildQuery = () => {
  const purposeText = selectedPurposes.join(" and ");
  const brandText = brand !== "No Preference" ? `${brand} ` : "";
  
  return `${brandText}Laptop for ${purposeText} under ${budgetMax}`;
};

  const handleSubmit = async () => {
    if (selectedPurposes.length === 0) return;
    setLoading(true);
    setResults(null);

    try {
      const Query = buildQuery();
      setQuery(Query);
            const response = await axios.post(
        "https://amd-hackathon-backend.onrender.com/api/recommend",
        {
          query : Query,
          top_n : 3
        }
      );

      console.log(response.data.results);

          const params: RecommendationRequest = {
      purposes: selectedPurposes,
      budgetMax,
      priority,
      brand,

    };

    const data = response.data.results

    setResults(data);
    setLoading(false);
    } catch (error) {
      console.error("There was some error ",error );
    }


  };



  useEffect(() => {
    if (results && resultsRef.current) {
      const cards = resultsRef.current.querySelectorAll("[data-result]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 0.5, ease: "power2.out" }
      );
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [results]);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-bold text-foreground mb-2 text-center">
          Laptop Recommendation
        </h1>
        <p className="text-muted-foreground text-center mb-10 text-sm">
          Tell us what you need and we'll find the best match.
        </p>

        {/* Form */}
        <div ref={formRef} className="glass-card rounded-xl p-6 sm:p-8 mb-10 space-y-8">
          {/* Purpose */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Purpose <span className="text-muted-foreground font-normal">(select all that apply)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {purposes.map((p) => (
                <button
                  key={p}
                  onClick={() => togglePurpose(p)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
                    selectedPurposes.includes(p)
                      ? "border-primary/50 bg-primary/10 text-primary"
                      : "border-border bg-muted/30 text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Budget */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Budget Limit (INR)
            </label>
            <div className="flex items-center gap-4">
              <span>Under</span>
              <span className="text-muted-foreground">—</span>
              <input
                type="number"
                value={budgetMax}
                onChange={(e) => setBudgetMax(Number(e.target.value))}
                className="w-28 bg-muted rounded-lg px-4 py-2.5 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Priority 
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Performance Priority
            </label>
            <div className="flex gap-2">
              {priorities.map((p) => (
                <button
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
                    priority === p
                      ? "border-primary/50 bg-primary/10 text-primary"
                      : "border-border bg-muted/30 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>  */}

          {/* Brand */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Brand Preference
            </label>
            <div className="flex gap-2">
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => setBrand(b)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
                    brand === b
                      ? "border-primary/50 bg-primary/10 text-primary"
                      : "border-border bg-muted/30 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={selectedPurposes.length === 0 || loading}
            className="btn-primary-glow rounded-lg px-8 py-3 text-sm font-semibold w-full sm:w-auto disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            Generate Recommendation
          </button>
        </div>

        {/* Results */}
        {results && (
          <div ref={resultsRef}>
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              Top Recommendations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {results.map((laptop, i) => (
                <div key={key++} data-result>
                  <LaptopCard laptop={laptop} rank={i + 1} />
                </div>
              ))}
            </div>
            <div className="text-center">
              <button
                onClick={() => navigate("/why", { state: {   recommended_laptops: results,user_query : Query } })}
                className="btn-primary-glow rounded-lg px-8 py-3 text-sm font-semibold"
              >
                Why These Recommendations?
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommend;
