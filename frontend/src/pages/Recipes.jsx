
import { useState } from "react";
import useRecipes from "../hooks/useRecipes";
import RecipeCard from "../components/RecipeCard";


function Recipes() {
  const {
    recipes,
    loading,
    error
  } = useRecipes();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Search and category filtering
  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || recipe.category === category;

    return matchesSearch && matchesCategory;
  });

  // Loading state
  if (loading) {
    return (
      <main className="page-container">
        <p className="loading-message">Discovering recipes...</p>
      </main>
    );
  }

  // Error state
  if (error) {
    return (
      <main className="page-container">
        <p className="error-message">{error}</p>
      </main>
    );
  }

 
  return (
    <main className="page-container">

      <section className="page-heading">
        <span className="eyebrow">A collection of good food</span>

        <h1>Explore Recipes</h1>

        <p>
          Find inspiration for your next meal, from everyday favourites
          to something special.
        </p>
      </section>

      {/* Search and category filters */}
      <section className="filter-bar">

        <div className="search-box">
          <label htmlFor="recipe-search">Search recipes</label>

          <input
            id="recipe-search"
            type="text"
            placeholder="Search by recipe name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-filter">
          <label htmlFor="recipe-category">Category</label>

          <select
            id="recipe-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Dessert">Dessert</option>
            <option value="Snacks">Snacks</option>
          </select>
        </div>

      </section>

      {/* Recipe count */}
      {recipes.length > 0 && (
        <div className="results-heading">
          <p>
            {filteredRecipes.length}{" "}
            {filteredRecipes.length === 1 ? "recipe" : "recipes"} found
          </p>
        </div>
      )}

      {/* Display recipes */}
      {recipes.length === 0 ? (
        <div className="empty-state">
          <h2>No recipes yet</h2>
          <p>Be the first to share something delicious!</p>
        </div>
      ) : filteredRecipes.length === 0 ? (
        <div className="empty-state">
          <h2>No matching recipes</h2>
          <p>
            Try another search term or choose a different category.
          </p>
        </div>
      ) : (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe._id}
              recipe={recipe}
            />
          ))}
        </div>
      )}

    </main>
  );
}

export default Recipes;
