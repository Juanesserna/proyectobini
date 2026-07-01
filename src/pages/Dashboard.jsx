import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
    const { usuario } = useAuth();

    return (
        <>
            <Navbar />
            <div className="container mt-4">
                <h2>Bienvenido, {usuario?.nombre}</h2>
                <p>Roles: {usuario?.roles?.join(", ")}</p>
            </div>
        </>
    );
};

export default Dashboard;