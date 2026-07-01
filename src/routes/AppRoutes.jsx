import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute";
import Productos from "../pages/Productos";
import ProductoForm from "../pages/ProductoForm";
import Register from "../pages/Register";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/productos"
                element={
                    <ProtectedRoute>
                        <Productos />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/productos/nuevo"
                element={
                    <ProtectedRoute>
                        <ProductoForm />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/productos/editar/:id"
                element={
                    <ProtectedRoute>
                        <ProductoForm />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
};

export default AppRoutes;