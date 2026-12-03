// Gestiona la carga y los errores de productos por categoría.
import { useState, useEffect } from "react";
import {CategoriaAxios} from "../services/CategoriaAxios"

export const useAxiosCategory = () => {
    const [productos, setProductos] = useState([]);
    const [carga, setCarga] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        // useEffect no puede ser async, por eso la petición se ejecuta en esta función.
        const Data = async () => {
            try {
                const response = await CategoriaAxios();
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