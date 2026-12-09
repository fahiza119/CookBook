
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createRecipe } from "../services/recipeServices";

function AddRecipe() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Breakfast",
    cookingTime: "",
    servings: "",
    ingredients: "",
    instructions: ""
  });

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [error, setError] = useState("");

  // Create and clean up image preview
  useEffect(() => {
    if (!image) {
      setImagePreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(image);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [image]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  // Handle image selection
  function handleImageChange(e) {
    const selectedImage = e.target.files[0];

    if (!selectedImage) return;

    if (!selectedImage.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (selectedImage.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setImage(selectedImage);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const recipeData = new FormData();

      recipeData.append("title", formData.title);
      recipeData.append("description", formData.description);
      recipeData.append("category", formData.category);
      recipeData.append("cookingTime", Number(formData.cookingTime));
      recipeData.append("servings", Number(formData.servings));

      recipeData.append(
        "ingredients",
        JSON.stringify(
          formData.ingredients
            .split(",")
            .map(item => item.trim())
            .filter(Boolean)
        )
      );

      recipeData.append(
        "instructions",
        JSON.stringify(
          formData.instructions
            .split("\n")
            .map(item => item.trim())
            .filter(Boolean)
        )
      );

      if (image) {
        recipeData.append("image", image);
      }

      await createRecipe(recipeData);

      alert("Recipe added successfully!");

      navigate("/recipes");

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to add recipe"
      );
    }
  }

  return (
    <main className="page-container">

      <div className="page-heading">
        <span className="eyebrow">From your kitchen</span>

        <h1>Add New Recipe</h1>

        <p>
          Share your favourite dish and let others discover
          something delicious.
        </p>
      </div>

      <div className="form-container">

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="title">Recipe Title</label>

            <input
              id="title"
              name="title"
              placeholder="e.g. Homemade Chicken Curry"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>

            <textarea
              id="description"
              name="description"
              placeholder="Write a short description about your recipe"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>

            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option>Breakfast</option>
              <option>Lunch</option>
              <option>Dinner</option>
              <option>Dessert</option>
              <option>Snacks</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="cookingTime">
              Cooking Time (minutes)
            </label>

            <input
              id="cookingTime"
              type="number"
              name="cookingTime"
              placeholder="e.g. 30"
              value={formData.cookingTime}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="servings">Number of Servings</label>

            <input
              id="servings"
              type="number"
              name="servings"
              placeholder="e.g. 4"
              value={formData.servings}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="ingredients">Ingredients</label>

            <textarea
              id="ingredients"
              name="ingredients"
              placeholder="Enter ingredients separated by commas"
              value={formData.ingredients}
              onChange={handleChange}
              required
            />

            <small className="muted-text">
              Separate each ingredient with a comma.
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="instructions">
              Cooking Instructions
            </label>

            <textarea
              id="instructions"
              name="instructions"
              placeholder="Enter each instruction on a new line"
              value={formData.instructions}
              onChange={handleChange}
              required
            />

            <small className="muted-text">
              Write each instruction on a separate line.
            </small>
          </div>

          {/* RECIPE IMAGE */}
          <div className="form-group">
            <label htmlFor="image">Recipe Image</label>

            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            <small className="muted-text">
              Select a food image. Maximum size: 5 MB.
            </small>

            {imagePreview && (
              <div className="image-preview">
                <img
                  src={imagePreview}
                  alt="Recipe preview"
                />

                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setImage(null)}
                >
                  Remove Image
                </button>
              </div>
            )}
          </div>

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
          >
            Publish Recipe
          </button>

        </form>
      </div>
    </main>
  );
}

export default AddRecipe;
