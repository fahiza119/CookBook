
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <main className="page-container">

      <section className="dashboard-welcome">
        <div className="dashboard-copy">
          <span className="eyebrow">Your CookBook space</span>

          <h1>Welcome to CookBook!</h1>

          <h2>Hello, {user?.name || "Food Lover"}.</h2>

          <p>
            Your kitchen stories start here. Manage your recipes,
            discover new dishes, and keep all your favourites
            in one place.
          </p>

          <button
            className="btn btn-primary"
            onClick={() => navigate("/add-recipe")}
          >
            + Add a Recipe
          </button>
        </div>

        <div className="dashboard-decoration">
          <span>Made with</span>
          <strong>Love &amp;</strong>
          <strong>Good Food</strong>
          <span className="decoration-symbol">✳</span>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="page-heading">
          <span className="eyebrow">Your kitchen, your creations</span>

          <h2>What would you like to do?</h2>
        </div>

        <div className="dashboard-grid">

          <div className="dashboard-card">
            <span className="dashboard-card-icon">✎</span>

            <h3>Add a Recipe</h3>

            <p>
              Record a new dish and share your cooking ideas.
            </p>

            <button
              className="btn btn-secondary"
              onClick={() => navigate("/add-recipe")}
            >
              Create Recipe
            </button>
          </div>

          <div className="dashboard-card">
            <span className="dashboard-card-icon">♡</span>

            <h3>My Recipes</h3>

            <p>
              View, edit, and manage the recipes you've created.
            </p>

            <button
              className="btn btn-secondary"
              onClick={() => navigate("/my-recipes")}
            >
              View My Recipes
            </button>
          </div>

          <div className="dashboard-card">
            <span className="dashboard-card-icon">⌕</span>

            <h3>Explore Recipes</h3>

            <p>
              Discover delicious dishes from the CookBook community.
            </p>

            <button
              className="btn btn-secondary"
              onClick={() => navigate("/recipes")}
            >
              Explore Now
            </button>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Dashboard;
