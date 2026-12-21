import { create } from "zustand";
import { createRecipeSlice, type RecipesSliceType } from "./recipeSlice";

export const useAppStore = create<RecipesSliceType>()((...args) => ({
    ...createRecipeSlice(...args),
}));
