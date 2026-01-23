import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

import PostsList from "../pages/PostsList";
import PostDetails from "../pages/PostDetails";
import PostCreate from "../pages/PostCreate";
import PostEdit from "../pages/PostEdit";
import MyPosts from "../pages/MyPosts";

import Settings from "../pages/Settings";

import PrivateRoute from "./PrivateRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/posts" element={<PostsList />} />
      <Route path="/posts/:id" element={<PostDetails />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Privadas */}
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

      <Route
        path="/settings"
        element={
          <PrivateRoute>
            <Settings />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
