
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getFavorites,
  removeFavorite
} from "../services/recipeServices";

function Favorites() {

  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // FETCH FAVOURITES

  useEffect(() => {

    async function fetchFavorites() {

      try {
        const data = await getFavorites();
        setFavorites(data.filter(Boolean));

      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load favourites"
        );

      } finally {
        setLoading(false);
      }
    }

    fetchFavorites();

  }, []);

  // REMOVE FAVOURITE

  async function handleRemoveFavorite(id) {

    const confirmRemove = window.confirm(
      "Remove this recipe from your favourites?"
    );

    if (!confirmRemove) return;

    try {
      await removeFavorite(id);

      setFavorites((previousFavorites) =>
        previousFavorites.filter(
          (recipe) => recipe._id !== id
        )
      );

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to remove favourite"
      );
    }
  }

  // LOADING

  if (loading) {
    return (
      <div className="favorites-loading">
        <p>Preparing your favourites...</p>
      </div>
    );
  }

  // ERROR

  if (error) {
    return (
      <div className="page-container">
        <div className="error-message">
          {error}
        </div>
      </div>
    );
  }

  return (
    <main className="favorites-page">

      {/* PAGE HEADING */}

      <section className="favorites-heading">

        <span className="eyebrow">
          Your personal collection
        </span>

        <h1>My Favourite Recipes</h1>

        <p>
          All the delicious recipes you love,
          collected in one place.
        </p>

      </section>

      {/* EMPTY FAVOURITES */}

      {favorites.length === 0 ? (

        <section className="favorites-empty">

          <div className="favorites-empty-copy">

            <span className="empty-heart">♡</span>

            <span className="eyebrow">
              Your collection starts here
            </span>

            <h2>A little space for your favourite flavours.</h2>

            <p>
              You haven't saved any recipes yet.
              Explore our collection, discover something
              delicious and save the recipes you love.
            </p>

            <button
              className="btn btn-primary"
              onClick={() => navigate("/recipes")}
            >
              Explore Recipes
            </button>

          </div>

          <div className="favorites-empty-images">

            <img
              className="empty-image-main"
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
              alt="Fresh and colourful healthy food"
            />

            <img
              className="empty-image-small"
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"
              alt="Delicious homemade pizza"
            />

            <div className="image-caption">
              <span>Made with love</span>
              <strong>Saved with joy ♡</strong>
            </div>

          </div>

        </section>

      ) : (

        /* FAVOURITE RECIPES */

        <section className="favorites-content">

          <div className="favorites-results">
            <span>
              {favorites.length} saved{" "}
              {favorites.length === 1 ? "recipe" : "recipes"}
            </span>

            <button
              className="btn btn-secondary"
              onClick={() => navigate("/recipes")}
            >
              + Discover More
            </button>
          </div>

          <div className="recipe-grid">

            {favorites.map((recipe) => (

              <div
                className="recipe-card"
                key={recipe._id}
              >

                <div className="recipe-card-content">

                  <span className="recipe-category">
                    {recipe.category}
                  </span>

                  <h2>{recipe.title}</h2>

                  <p className="recipe-description">
                    {recipe.description ||
                      "A delicious recipe worth saving."}
                  </p>

                  <div className="recipe-meta">

                    <span>
                      <span className="meta-icon">◷</span>
                      {recipe.cookingTime} mins
                    </span>

                    <span>
                      <span className="meta-icon">♡</span>
                      Favourite
                    </span>

                  </div>

                  <p className="recipe-author">
                    By {recipe.createdBy?.name || "Unknown"}
                  </p>

                </div>

                <div className="recipe-actions">

                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      navigate(`/recipes/${recipe._id}`)
                    }
                  >
                    View Details
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      handleRemoveFavorite(recipe._id)
                    }
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

        </section>

      )}

    </main>
  );
}

export default Favorites;
