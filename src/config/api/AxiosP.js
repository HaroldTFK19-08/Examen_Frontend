// Configura el cliente Axios para DummyJSON.
import axios from "axios";

//importacion para usar axios como un archivo reutilizable
export const Apiaxios = axios.create(
    {
        baseURL: "https://dummyjson.com",
        headers:{
            "Accept":"application/json",
            "Content-Type":"application/json"
        }
    }
) 