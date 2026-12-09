
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getRecipeById,
  updateRecipe
} from "../services/recipeServices";

function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [removeImage, setRemoveImage] = useState(false);
  const [error, setError] = useState("");

  // Load the existing recipe
  useEffect(() => {
    async function loadRecipe() {
      try {
        const data = await getRecipeById(id);

        setFormData({
          ...data,
          ingredients: data.ingredients.join(", "),
          instructions: data.instructions.join("\n")
        });

      } catch (error) {
        setError("Unable to load recipe");
      }
    }

    loadRecipe();
  }, [id]);

  // Create and clean up the preview URL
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

  // Select a new image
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
    setRemoveImage(false);
  }

  // Remove the current or newly selected image
  function handleRemoveImage() {
    setImage(null);
    setRemoveImage(true);

    const fileInput = document.getElementById("image");
    if (fileInput) fileInput.value = "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const updatedData = new FormData();

      updatedData.append("title", formData.title);
      updatedData.append("description", formData.description);
      updatedData.append("category", formData.category);
      updatedData.append("cookingTime", Number(formData.cookingTime));
      updatedData.append("servings", Number(formData.servings));

      updatedData.append(
        "ingredients",
        JSON.stringify(
          formData.ingredients
            .split(",")
            .map(item => item.trim())
            .filter(Boolean)
        )
      );

      updatedData.append(
        "instructions",
        JSON.stringify(
          formData.instructions
            .split("\n")
            .map(item => item.trim())
            .filter(Boolean)
        )
      );

      // Send a new image only if one was selected
      if (image) {
        updatedData.append("image", image);
      }

      // Tell the backend if the existing image should be removed
      updatedData.append("removeImage", String(removeImage));

      await updateRecipe(id, updatedData);

      alert("Recipe updated successfully!");

      navigate(`/recipes/${id}`);

    } catch (error) {
      setError(
        error.response?.data?.message || "Update failed"
      );
    }
  }

  if (!formData) {
    return (
      <main className="page-container">
        <p className={error ? "error-message" : "loading-message"}>
          {error || "Loading recipe..."}
        </p>
      </main>
    );
  }

  return (
    <main className="page-container">

      <div className="page-heading">
        <span className="eyebrow">Make it even better</span>

        <h1>Edit Recipe</h1>

        <p>
          Update your recipe details and keep your collection fresh.
        </p>
      </div>

      <div className="form-container">

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="title">Recipe Title</label>

            <input
              id="title"
              name="title"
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
              value={formData.instructions}
              onChange={handleChange}
              required
            />

            <small className="muted-text">
              Write each instruction on a separate line.
            </small>
          </div>

          {/* Recipe Image */}
          <div className="form-group">
            <label htmlFor="image">Recipe Image</label>

            {!removeImage && (
              <>
                {imagePreview ? (
                  <div className="edit-image-preview">
                    <img src={imagePreview} alt="New recipe preview" />
                    <p className="muted-text">New image selected</p>
                  </div>
                ) : formData.image ? (
                  <div className="edit-image-preview">
                    <img src={formData.image} alt={formData.title} />
                    <p className="muted-text">Current recipe image</p>
                  </div>
                ) : (
                  <p className="muted-text">No image currently selected.</p>
                )}
              </>
            )}

            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            <small className="muted-text">
              Select a new image to replace the current one. Maximum size: 5 MB.
            </small>

            {(formData.image || image) && !removeImage && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleRemoveImage}
              >
                Remove Image
              </button>
            )}

            {removeImage && (
              <p className="muted-text">
                Image will be removed when you update the recipe.
              </p>
            )}
          </div>

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button type="submit" className="btn btn-primary">
            Update Recipe
          </button>

        </form>
      </div>
    </main>
  );
}

export default EditRecipe;
