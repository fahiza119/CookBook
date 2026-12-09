import { useEffect, useState } from "react";
import {
  getAdminUsers,
  getAdminRecipes,
  deleteAdminUser,
  deleteAdminRecipe
} from "../services/adminService";

import "./AdminDashboard.css";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchAdminData() {
    try {
      setLoading(true);
      setError("");

      const [usersData, recipesData] = await Promise.all([
        getAdminUsers(),
        getAdminRecipes()
      ]);

      setUsers(usersData);
      setRecipes(recipesData);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load admin data"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAdminData();
  }, []);

  async function handleDeleteUser(id) {
    const confirmed = window.confirm(
      "Delete this user and all recipes created by them?"
    );

    if (!confirmed) return;

    try {
      const result = await deleteAdminUser(id);
      alert(result.message);

      setUsers(previousUsers =>
        previousUsers.filter(user => user._id !== id)
      );

      setRecipes(previousRecipes =>
        previousRecipes.filter(
          recipe => String(recipe.createdBy?._id) !== String(id)
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to delete user"
      );
    }
  }

  async function handleDeleteRecipe(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmed) return;

    try {
      const result = await deleteAdminRecipe(id);
      alert(result.message);

      setRecipes(previousRecipes =>
        previousRecipes.filter(recipe => recipe._id !== id)
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to delete recipe"
      );
    }
  }

  if (loading) {
    return (
      <div className="admin-page">
        <p className="admin-status">Loading admin dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-page">
        <div className="admin-error">
          <h2>Unable to load dashboard</h2>
          <p>{error}</p>
          <button className="admin-btn admin-btn-primary" onClick={fetchAdminData}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="admin-page">

      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">COOKBOOK ADMINISTRATION</p>
          <h1>Admin Dashboard</h1>
          <p className="admin-subtitle">
            Manage users and keep track of all recipes.
          </p>
        </div>

        <button
          className="admin-btn admin-btn-outline"
          onClick={fetchAdminData}
        >
          ↻ Refresh
        </button>
      </header>

      {/* OVERVIEW CARDS */}
      <section className="admin-stats">

        <div className="admin-stat-card">
          <div className="admin-stat-icon">♙</div>
          <div>
            <p>Total Users</p>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">♨</div>
          <div>
            <p>Total Recipes</p>
            <h2>{recipes.length}</h2>
          </div>
        </div>

      </section>

      {/* USER MANAGEMENT */}
      <section className="admin-section">

        <div className="admin-section-heading">
          <div>
            <p className="admin-eyebrow">ACCOUNTS</p>
            <h2>Manage Users</h2>
          </div>

          <span className="admin-count">{users.length} users</span>
        </div>

        {users.length === 0 ? (
          <p className="admin-empty">No users found.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td className="admin-user-name">{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`admin-role ${user.role === "admin" ? "admin-role-admin" : "admin-role-user"}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      {user.role === "admin" ? (
                        <span className="admin-protected">Protected account</span>
                      ) : (
                        <button
                          className="admin-btn admin-btn-danger"
                          onClick={() => handleDeleteUser(user._id)}
                        >
                          Delete User
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* RECIPE MANAGEMENT */}
      <section className="admin-section">

        <div className="admin-section-heading">
          <div>
            <p className="admin-eyebrow">CONTENT</p>
            <h2>Manage Recipes</h2>
          </div>

          <span className="admin-count">{recipes.length} recipes</span>
        </div>

        {recipes.length === 0 ? (
          <p className="admin-empty">No recipes found.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Recipe Name</th>
                  <th>Category</th>
                  <th>Created By</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {recipes.map(recipe => (
                  <tr key={recipe._id}>
                    <td className="admin-user-name">{recipe.title}</td>
                    <td>
                      <span className="admin-category">
                        {recipe.category}
                      </span>
                    </td>
                    <td>{recipe.createdBy?.name || "Unknown"}</td>
                    <td>
                      <button
                        className="admin-btn admin-btn-danger"
                        onClick={() => handleDeleteRecipe(recipe._id)}
                      >
                        Delete Recipe
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

    </main>
  );
}

export default AdminDashboard;