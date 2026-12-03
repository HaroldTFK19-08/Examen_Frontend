// Gestiona la carga, los productos y errores obtenidos con Fetch.
import { obtenerProductosFetch } from "../services/FetchServices";
import { useState, useEffect } from "react";

export const useFetch = () => {
    const [productos, setProductos] = useState([]);
    const [carga, setCarga] = useState(true);
    const [error, setError] = useState(null);
    useEffect(()=>{
        const Datos = async () => {
            try{
                const response = await obtenerProductosFetch();
                if (Array.isArray(response)) {
                    setProductos(response);
                } else {
                    throw new Error("La API no devolvió una lista de productos");
                }
            }
            catch(error){
                setError(error.message);
            }
            finally{
                setCarga(false)
            }
        };
        Datos();
    },[])
    return{
        productos,
        carga,
        error
    }
}