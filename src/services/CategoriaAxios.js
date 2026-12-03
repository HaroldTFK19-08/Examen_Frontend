// Solicita productos de la categoría groceries con Axios.
import { Apiaxios } from "../config/api/AxiosP";
export const CategoriaAxios = async ()=>{
    try{
        const response = await Apiaxios.get("/products/catogory/groceries");
        return Array.isArray(response.data)
            ? response.data
            : response.data.products;
    }
    catch(error){
        console.error("Error al obtener los productos:", error);
        throw error;
    }
}