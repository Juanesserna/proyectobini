import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { listarProductos, eliminarProducto } from "../services/productoService";

const Productos = () => {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const cargarProductos = () => {
        listarProductos()
            .then((res) => setProductos(res.data.response))
            .catch(() => setError("Error al cargar productos"));
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    const handleEliminar = async (id) => {
        if (!window.confirm("¿Eliminar este producto?")) return;
        try {
            await eliminarProducto(id);
            cargarProductos();
        } catch {
            setError("Error al eliminar el producto");
        }
    };

    return (
        <>
            <Navbar />
            <div className="container mt-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2>Productos</h2>
                    <button className="btn btn-success" onClick={() => navigate("/productos/nuevo")}>
                        + Nuevo producto
                    </button>
                </div>
                {error && <div className="alert alert-danger">{error}</div>}
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Precio</th>
                            <th>Stock</th>
                            <th>Categoría</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map((p) => (
                            <tr key={p.idProducto}>
                                <td>{p.idProducto}</td>
                                <td>{p.nombre}</td>
                                <td>{p.precio}</td>
                                <td>{p.stock}</td>
                                <td>{p.categoriaNombre}</td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-primary me-2"
                                        onClick={() => navigate(`/productos/editar/${p.idProducto}`)}
                                    >
                                        Editar
                                    </button>
                                    <button className="btn btn-sm btn-danger" onClick={() => handleEliminar(p.idProducto)}>
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default Productos;