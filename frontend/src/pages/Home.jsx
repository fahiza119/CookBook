
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-copy">

          <span className="eyebrow">
            A little inspiration for every meal
          </span>

          <h1>Every recipe tells a story.</h1>

          <p>
            Discover delicious recipes, explore new flavours
            and share your favourite creations with the world.
          </p>

          <div className="hero-actions">
            <Link to="/recipes" className="btn btn-primary">
              Explore Recipes
            </Link>

            <Link to="/register" className="btn btn-outline">
              Join Our Cookbook
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <strong>Discover</strong>
              <span>New recipes</span>
            </div>

            <div>
              <strong>Create</strong>
              <span>Your own recipes</span>
            </div>

            <div>
              <strong>Share</strong>
              <span>Your inspiration</span>
            </div>
          </div>

        </div>

        <div className="hero-image">
          <img
            src="/Homepage.jpg"
            alt="Delicious pasta with fresh ingredients"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="home-features">

        <div className="home-section-heading">
          <span className="eyebrow">Why CookBook</span>
          <h2>Made for food lovers.</h2>
          <p>
            A simple space to discover, create and share recipes.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <span className="feature-icon">♡</span>
            <h3>Discover Recipes</h3>
            <p>
              Explore delicious recipes and find inspiration
              for every occasion.
            </p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">＋</span>
            <h3>Create & Share</h3>
            <p>
              Add your favourite recipes and share your
              cooking ideas with others.
            </p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">✦</span>
            <h3>Build Your Collection</h3>
            <p>
              Keep your favourite recipes together and
              create your personal cookbook.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;
