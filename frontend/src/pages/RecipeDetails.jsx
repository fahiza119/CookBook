
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getRecipeById } from "../services/recipeServices";

function RecipeDetails() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRecipe() {
      try {
        setError("");
        const data = await getRecipeById(id);
        setRecipe(data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Unable to load recipe"
        );
      }
    }

    fetchRecipe();
  }, [id]);

  if (error) {
    return (
      <main className="page-container">
        <p className="error-message">{error}</p>
        <Link to="/recipes">Back to Recipes</Link>
      </main>
    );
  }

  if (!recipe) {
    return (
      <main className="page-container">
        <p className="loading-message">Loading Recipe...</p>
      </main>
    );
  }

  const ingredients = Array.isArray(recipe.ingredients)
    ? recipe.ingredients
    : [];

  const instructions = Array.isArray(recipe.instructions)
    ? recipe.instructions
    : [];

  return (
    <main className="page-container">

      <div className="recipe-details">

        <span className="eyebrow">{recipe.category}</span>

        <h1>{recipe.title}</h1>

        {/* RECIPE IMAGE */}
        <div className="recipe-details-image">
          <img
            src={recipe.image || "/home-food.jpg"}
            alt={recipe.title}
            onError={(e) => {
              e.currentTarget.src = "/home-food.jpg";
            }}
          />
        </div>

        <p>{recipe.description}</p>

        <div className="recipe-details-meta">
          <span>◷ {recipe.cookingTime} minutes</span>
          <span>♧ {recipe.servings} servings</span>
        </div>

        <h2>Ingredients</h2>

        <ul>
          {ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>

        <h2>Instructions</h2>

        <ol>
          {instructions.map((instruction, index) => (
            <li key={index}>{instruction}</li>
          ))}
        </ol>

        <p>
          Created By: {recipe.createdBy?.name || "Unknown"}
        </p>

        <Link to="/recipes" className="btn btn-secondary">
          Back to Recipes
        </Link>

      </div>
    </main>
  );
}

export default RecipeDetails;
