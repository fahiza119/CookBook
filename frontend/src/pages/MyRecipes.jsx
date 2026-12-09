
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getMyRecipes,
  deleteRecipe
} from "../services/recipeServices";

import RecipeCard from "../components/RecipeCard";

function MyRecipes() {

  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // FETCH MY RECIPES

  useEffect(() => {

    async function fetchMyRecipes() {
      try {
        const data = await getMyRecipes();
        setRecipes(data);

      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load your recipes"
        );

      } finally {
        setLoading(false);
      }
    }

    fetchMyRecipes();

  }, []);

  // DELETE RECIPE

  async function handleDelete(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmDelete) return;

    try {
      await deleteRecipe(id);

      setRecipes((previousRecipes) =>
        previousRecipes.filter(
          (recipe) => recipe._id !== id
        )
      );

      alert("Recipe deleted successfully!");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Delete failed"
      );
    }
  }

  // LOADING

  if (loading) {
    return (
      <main className="page-container">
        <p className="loading-message">
          Loading your recipes...
        </p>
      </main>
    );
  }

  // ERROR

  if (error) {
    return (
      <main className="page-container">
        <p className="error-message">{error}</p>
      </main>
    );
  }

  return (

    <main className="my-recipes-page">

      {/* INTRODUCTION */}

      <section className="my-recipes-hero">

        <div className="my-recipes-intro">

          <span className="eyebrow">
            Your personal collection
          </span>

          <h1>My Recipes</h1>

          <p>
            Every dish has a story. Keep all your
            favourite creations together and build
            your very own cookbook.
          </p>

          <button
            className="btn btn-primary"
            onClick={() => navigate("/add-recipe")}
          >
            + Add New Recipe
          </button>

        </div>

        <div className="my-recipes-decoration">
          <span>YOUR COLLECTION</span>
          <strong>{recipes.length}</strong>
          <span>
            {recipes.length === 1 ? "RECIPE" : "RECIPES"}
          </span>
          <span className="decoration-symbol">✳</span>
        </div>

      </section>

      {/* RECIPE COLLECTION */}

      <section className="my-recipes-content">

        <div className="my-recipes-toolbar">

          <div>
            <span className="eyebrow">Your kitchen journal</span>
            <h2>All Your Creations</h2>
          </div>

          <p className="results-heading">
            {recipes.length}{" "}
            {recipes.length === 1 ? "recipe" : "recipes"} in your collection
          </p>

        </div>

        {/* EMPTY STATE */}

        {recipes.length === 0 ? (

          <div className="my-recipes-empty">

            <div className="my-recipes-empty-image">
              <img
                src="/home-food.jpg"
                alt="Delicious food inspiration"
              />
            </div>

            <div className="my-recipes-empty-copy">

              <span className="eyebrow">
                A fresh start
              </span>

              <h2>Your cookbook is waiting for its first recipe.</h2>

              <p>
                You haven't added any recipes yet.
                Start sharing your favourite dishes and
                build a collection filled with inspiration.
              </p>

              <button
                className="btn btn-primary"
                onClick={() => navigate("/add-recipe")}
              >
                Add Your First Recipe
              </button>

            </div>

          </div>

        ) : (

          /* RECIPE GRID */

          <div className="recipe-grid">

            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe._id}
                recipe={recipe}
                showActions={true}
                onDelete={handleDelete}
              />
            ))}

          </div>

        )}

      </section>

    </main>
  );
}

export default MyRecipes;
