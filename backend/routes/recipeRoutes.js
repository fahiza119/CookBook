const express = require("express");
const User = require("../models/User");
const Recipe = require("../models/Recipe");
const authMiddleware = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");
const cloudinary = require("../config/cloudinary");
const { Readable } = require("stream");

const router = express.Router();

function uploadToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "cookbook-recipes",
        resource_type: "image"
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      }
    );

    Readable.from(buffer).pipe(uploadStream);
  });
}


// GET ALL RECIPES
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find()
      .populate("createdBy", "name");

    res.json(recipes);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch recipes"
    });
  }
});

// get looged in users recipe
router.get("/my/recipes", authMiddleware, async (req, res) => {
  try {
    const recipes = await Recipe.find({
      createdBy: req.user.id
    }).populate("createdBy", "name");

    res.status(200).json(recipes);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch your recipes"
    });
  }
});

// GET FAVOURITE RECIPES

router.get("/favorites", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate({
        path: "favorites",
        populate: {
          path: "createdBy",
          select: "name"
        }
      });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json(user.favorites);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch favourites"
    });
  }
});

// ADD RECIPE TO FAVOURITES

router.post("/favorites/:id", authMiddleware, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    await User.findByIdAndUpdate(
      req.user.id,
      {
        $addToSet: {
          favorites: recipe._id
        }
      }
    );

    res.status(200).json({
      message: "Recipe added to favourites"
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to add favourite"
    });
  }
});

// REMOVE RECIPE FROM FAVOURITES

router.delete("/favorites/:id", authMiddleware, async (req, res) => {
  try {
    await User.findByIdAndUpdate(
      req.user.id,
      {
        $pull: {
          favorites: req.params.id
        }
      }
    );

    res.status(200).json({
      message: "Recipe removed from favourites"
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to remove favourite"
    });
  }
});
// GET SINGLE RECIPE
router.get("/:id", async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate("createdBy", "name");

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    res.json(recipe);

  } catch (error) {
    res.status(400).json({
      message: "Invalid recipe ID"
    });
  }
});


// CREATE RECIPE
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {
    try {
      let imageUrl = "";

      // Upload image if user selected one
      if (req.file) {
        const result = await uploadToCloudinary(req.file.buffer);
        imageUrl = result.secure_url;
      }

      const recipe = await Recipe.create({
  ...req.body,

  ingredients: JSON.parse(req.body.ingredients),
  instructions: JSON.parse(req.body.instructions),

  image: imageUrl,
  createdBy: req.user.id
});

      res.status(201).json({
        message: "Recipe created successfully",
        recipe
      });

    } catch (error) {
      console.error("Recipe creation error:", error);

      res.status(400).json({
        message: "Failed to create recipe"
      });
    }
  }
);



// UPDATE RECIPE WITH IMAGE
router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {
    try {
      const recipe = await Recipe.findById(req.params.id);

      if (!recipe) {
        return res.status(404).json({
          message: "Recipe not found"
        });
      }

      // Check recipe ownership
      if (recipe.createdBy.toString() !== req.user.id) {
        return res.status(403).json({
          message: "You cannot edit this recipe"
        });
      }

      // Update text fields
      recipe.title = req.body.title;
      recipe.description = req.body.description;
      recipe.category = req.body.category;
      recipe.cookingTime = Number(req.body.cookingTime);
      recipe.servings = Number(req.body.servings);

      recipe.ingredients = JSON.parse(req.body.ingredients);
      recipe.instructions = JSON.parse(req.body.instructions);

      // Upload new image to Cloudinary
      if (req.file) {
        const result = await uploadToCloudinary(req.file.buffer);
        recipe.image = result.secure_url;
      }

      // Remove existing image if requested
      else if (req.body.removeImage === "true") {
        recipe.image = "";
      }

      await recipe.save();

      res.status(200).json({
        message: "Recipe updated successfully",
        recipe
      });

    } catch (error) {
      console.error("Recipe update error:", error);

      res.status(400).json({
        message: error.message || "Failed to update recipe"
      });
    }
  }
);



// DELETE RECIPE
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        message: "Recipe not found"
      });
    }

    if (recipe.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You cannot delete this recipe"
      });
    }

    await recipe.deleteOne();

    res.json({
      message: "Recipe deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: "Failed to delete recipe"
    });
  }
});



module.exports = router;