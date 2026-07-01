import { createContext, useContext, useState } from "react";
import {
    login as loginService,
    logout as logoutService,
    getUsuarioGuardado,
} from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(getUsuarioGuardado());

    const login = async (email, password) => {
        const data = await loginService(email, password);
        localStorage.setItem("token", data.token);
        localStorage.setItem("nombre", data.nombre);
        localStorage.setItem("roles", JSON.stringify(data.roles));
        setUsuario({ nombre: data.nombre, roles: data.roles });
        return data;
    };

    const logout = () => {
        logoutService();
        setUsuario(null);
    };

    return (
        <AuthContext.Provider value={{ usuario, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);