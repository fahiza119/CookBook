import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import NavBar from "./components/NavBar";
const Home = lazy(() => import("./pages/Home"));
const Recipes = lazy(() => import("./pages/Recipes"));
const RecipeDetails = lazy(() => import("./pages/RecipeDetails"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const AddRecipe = lazy(() => import("./pages/AddRecipe"));
const EditRecipe = lazy(() => import("./pages/EditRecipe"));
const MyRecipes = lazy(() => import("./pages/MyRecipes"));
const Favourites = lazy(() => import("./pages/Favorites"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoutes";

function App() {
    return (
       <div>
        <NavBar />
        <Suspense fallback={<h2>Loading pages...</h2>}>
            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/recipes" element={<Recipes />} />

                <Route path="/recipes/:id" element={<RecipeDetails />} />

                <Route path="/my-recipes" element={<ProtectedRoute><MyRecipes /></ProtectedRoute>}></Route>

                <Route path="/add-recipe" element={<ProtectedRoute><AddRecipe /></ProtectedRoute>} />

                <Route path="/edit-recipe/:id" element={<ProtectedRoute><EditRecipe /></ProtectedRoute>} />

                <Route path="/favourites" element={
                <ProtectedRoute><Favourites /></ProtectedRoute>
                } />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={ 
                    <ProtectedRoute><Dashboard /></ProtectedRoute>
                }/> 
                <Route path="/admin" element={ 
                    <AdminRoute><AdminDashboard /></AdminRoute>
                }/> 

                
            </Routes>
            </Suspense>
        </div>
    );
}

export default App;