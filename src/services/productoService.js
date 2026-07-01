import api from "./api";

export const listarProductos = () => api.get("/Productos/Listar");

export const obtenerProducto = (id) => api.get(`/Productos/Obtener/${id}`);

export const crearProducto = (producto) =>
    api.post("/Productos/Guardar", producto);

export const editarProducto = (id, producto) =>
    api.put(`/Productos/Editar/${id}`, producto);

export const eliminarProducto = (id) => api.delete(`/Productos/Eliminar/${id}`);