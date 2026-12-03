//hook para hacer el  consumo de la api con fetch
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
                setProductos(response);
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