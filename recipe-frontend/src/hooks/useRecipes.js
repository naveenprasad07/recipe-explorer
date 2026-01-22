import { useQuery } from "@tanstack/react-query";
import { getRecipes, searchRecipes } from "../services/api";

export const useRecipes = (page, limit) => {
  return useQuery({
    queryKey: ["recipes", page, limit],
    queryFn: () => getRecipes(page, limit),
    keepPreviousData: true,
  });
};

export const useSearchRecipes = (filters) => {
  return useQuery({
    queryKey: ["search", filters],
    queryFn: () => searchRecipes(filters),
    enabled: Object.keys(filters).length > 0,
    keepPreviousData: true,
  });
};
