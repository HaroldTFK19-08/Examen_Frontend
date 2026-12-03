// Consulta los productos de Fake Store con Fetch.
const API_URL = "https://fakestoreapi.com/products";

export const obtenerProductosFetch = async () => {
    const respuesta = await fetch(API_URL);
    // fetch solo rechaza errores de conexión; por eso comprobamos el estado HTTP.
    if (!respuesta.ok) {
        throw new Error("Error al obtener productos");
    }
    return await respuesta.json();
};