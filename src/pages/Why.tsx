import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import ChatBox from "@/components/ChatBox";
import {  type LaptopRecommendation } from "@/data/mockData";
import { ArrowLeft } from "lucide-react";

const Why = () => {
  const location = useLocation();
  const user_query = location.state?.user_query;
  const recommended_laptops: LaptopRecommendation[] =
    location.state?.recommended_laptops ?? [];

  return (
    <div className="h-screen w-full overflow-hidden">
      <ChatBox
        recommended_laptops={recommended_laptops}
        user_query={user_query}
      />
    </div>
  );
};

export default Why;
