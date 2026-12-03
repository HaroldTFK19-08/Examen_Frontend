// Consulta la lista de productos con Axios.
import { Apiaxios } from "../config/api/AxiosP";
export const AxiosProductos = async ()=>{
    try{
        const response = await Apiaxios.get("/products?limit=24");
        return Array.isArray(response.data)
            ? response.data
            : response.data.products;
    }
    catch(error){
        console.error("Error al obtener los productos:", error);
        throw error;
    }
}