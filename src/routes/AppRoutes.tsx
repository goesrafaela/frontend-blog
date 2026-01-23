import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PostsList from "../pages/PostsList";
import PostDetails from "../pages/PostDetails";
import PostCreate from "../pages/PostCreate";
import PostEdit from "../pages/PostEdit";
import MyPosts from "../pages/MyPosts";
import PrivateRoute from "./PrivateRoute";
import Home from "../pages/Home";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Posts */}
      <Route path="/posts" element={<PostsList />} />
      <Route path="/posts/:id" element={<PostDetails />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Private */}
      <Route
        path="/posts/new"
        element={
          <PrivateRoute>
            <PostCreate />
          </PrivateRoute>
        }
      />
      <Route
        path="/posts/:id/edit"
        element={
          <PrivateRoute>
            <PostEdit />
          </PrivateRoute>
        }
      />
      <Route
        path="/my-posts"
        element={
          <PrivateRoute>
            <MyPosts />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
