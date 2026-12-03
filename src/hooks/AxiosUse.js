// Gestiona la carga, los productos y errores de la API con Axios del consumo en service.
import { useState, useEffect } from "react";
import { AxiosProductos } from "../services/AxiosServicesProductos";

export const useAxios = () => {
    const [productos, setProductos] = useState([]);
    const [carga, setCarga] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        // useEffect no puede ser async, por eso la petición se ejecuta en esta función.
        const Data = async () => {
            try {
                const response = await AxiosProductos();
                setProductos(response);
            } catch (error) {
                setError(error.message);
            } finally {
                // La carga termina tanto si la petición funciona como si falla.
                setCarga(false);
            }
        };
        Data();
    }, []);
    return {
        productos,
        carga,
        error
    };
};