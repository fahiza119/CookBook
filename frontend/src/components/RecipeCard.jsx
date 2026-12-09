
import { useNavigate } from "react-router-dom";
import { addFavorite } from "../services/recipeServices";

function RecipeCard({ recipe, showActions = false, onDelete }) {
  const navigate = useNavigate();

  async function handleAddfavourite(id) {
    try {
      const data = await addFavorite(id);
      alert(data.message);
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to add favourites"
      );
    }
  }

  return (
    <article className="recipe-card">

      {/* RECIPE IMAGE */}
      <div className="recipe-card-image">
        <img
          src={recipe.image || "/home-food.jpg"}
          alt={recipe.title}
          onError={(e) => {
            e.currentTarget.src = "/home-food.jpg";
          }}
        />
      </div>

      <div className="recipe-card-content">

        <span className="recipe-category">
          {recipe.category}
        </span>

        <h2>{recipe.title}</h2>

        <p className="recipe-description">
          {recipe.description || "A delicious recipe worth trying."}
        </p>

        <div className="recipe-meta">
          <span>
            <span className="meta-icon">◷</span>
            {recipe.cookingTime} minutes
          </span>

          {recipe.servings && (
            <span>
              <span className="meta-icon">♧</span>
              {recipe.servings} servings
            </span>
          )}
        </div>

        <p className="recipe-author">
          By {recipe.createdBy?.name || "Unknown"}
        </p>

      </div>

      <div className="recipe-actions">

        <button
          className="btn btn-primary"
          onClick={() => navigate(`/recipes/${recipe._id}`)}
        >
          View Recipe
        </button>

        <button
          className="btn btn-primary"
          onClick={() => handleAddfavourite(recipe._id)}
        >
          Add to Favourites
        </button>

        {showActions && (
          <>
            <button
              className="btn btn-secondary"
              onClick={() => navigate(`/edit-recipe/${recipe._id}`)}
            >
              Edit
            </button>

            <button
              className="btn btn-danger"
              onClick={() => onDelete(recipe._id)}
            >
              Delete
            </button>
          </>
        )}

      </div>

    </article>
  );
}

export default RecipeCard;
