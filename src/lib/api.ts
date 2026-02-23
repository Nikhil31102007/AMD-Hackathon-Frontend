import axios from "axios";
import {  mockChatResponses, type LaptopRecommendation } from "@/data/mockData";

// Axios instance prepared for future backend integration
const api = axios.create({
  baseURL: "/api",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

export interface RecommendationRequest {
  purposes: string[];
  budgetMax: number;
  priority: string;
  brand: string;
}

// Mock: simulates POST /api/recommend
export async function getRecommendations(
  _params: RecommendationRequest
): Promise<LaptopRecommendation[]> {
  // Future: return api.post("/recommend", params).then(r => r.data);
  // await new Promise((r) => setTimeout(r, 1200));
  return [];
}

// Mock: simulates POST /api/chat


export default api;
