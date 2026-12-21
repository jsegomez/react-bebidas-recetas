import type { StateCreator } from "zustand";

type Category = { id: string; name: string };

export type RecipesSliceType = { categories: Category[] };

export const createRecipeSlice: StateCreator<RecipesSliceType> = () => ({
    categories: [],
});