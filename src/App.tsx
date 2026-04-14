import { Route, Routes, Navigate } from "react-router-dom";
import "./App.css";

import { Home } from "./Pages/Home";
import Login from "./Pages/Login";
import Event from "./Pages/Events";
import About from "./Pages/About";
import Schedule from "./Pages/Schedule";

import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import NotFound from "./Pages/NotFound";

function App() {
  return (
    <Routes>

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route
        path="/events"
        element={
          <ProtectedRoute>
            <Event />
          </ProtectedRoute>
        }
      />

      <Route
        path="/about"
        element={
          <ProtectedRoute>
            <About />
          </ProtectedRoute>
        }
      />

      <Route
        path="/schedule"
        element={
          <ProtectedRoute>
            <Schedule />
          </ProtectedRoute>
        }
      />

      <Route path="/" element={<Navigate to="/home" />} />

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;