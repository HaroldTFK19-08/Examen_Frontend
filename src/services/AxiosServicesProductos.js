import { Apiaxios } from "../config/api/AxiosP";
export const AxiosProductos = async ()=>{
    try{
        const response = await Apiaxios.get("/products?limit=24");
        return response.data
    }
    catch(error){
        console.error("Error al obtener los productos:", error);
        throw error;
    }
}