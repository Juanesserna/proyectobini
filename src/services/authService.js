import api from "./api";

export const login = async (email, password) => {
    const response = await api.post("/Auth/login", { email, password });
    return response.data;
};

export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("nombre");
    localStorage.removeItem("roles");
};

export const getUsuarioGuardado = () => {
    const token = localStorage.getItem("token");
    if (!token) return null;
    return {
        nombre: localStorage.getItem("nombre"),
        roles: JSON.parse(localStorage.getItem("roles") || "[]"),
    };
};