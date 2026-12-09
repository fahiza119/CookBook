
import api from "./api";

// GET ALL RECIPES
export const getRecipes = async () => {
  const response = await api.get("/recipe");
  return response.data;
};

// GET MY RECIPES
export const getMyRecipes = async () => {
  const response = await api.get("/recipe/my/recipes");
  return response.data;
};

// GET SINGLE RECIPE
export const getRecipeById = async (id) => {
  const response = await api.get(`/recipe/${id}`);
  return response.data;
};

// CREATE RECIPE
export const createRecipe = async (recipeData) => {
  const response = await api.post("/recipe", recipeData);
  return response.data;
};

// UPDATE RECIPE
export const updateRecipe = async (id, recipeData) => {
  const response = await api.put(`/recipe/${id}`, recipeData);
  return response.data;
};

// DELETE RECIPE
export const deleteRecipe = async (id) => {
  const response = await api.delete(`/recipe/${id}`);
  return response.data;
};

// GET FAVORITES
export const getFavorites = async () => {
  const response = await api.get("/recipe/favorites");
  return response.data;
};

// ADD FAVORITE
export const addFavorite = async (id) => {
  const response = await api.post(`/recipe/favorites/${id}`);
  return response.data;
};

// REMOVE FAVORITE
export const removeFavorite = async (id) => {
  const response = await api.delete(`/recipe/favorites/${id}`);
  return response.data;
};
