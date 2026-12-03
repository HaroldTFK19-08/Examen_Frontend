import { create } from "zustand";

const useCarrito = create((set) => ({
    productos: [],
    agregarProducto: (producto) => {
        set((state) => ({
            productos: [...state.productos, producto]
        }));
    },
    eliminarProducto: (id) => {
        set((state) => {
            // Se busca la primera coincidencia para quitar una unidad, incluso si hay duplicados.
            const indice = state.productos.findIndex(
                (producto) => producto.id === id
            );
            return {
                productos: state.productos.filter(
                    (_, index) => index !== indice
                )
            };
        });
    },
    vaciarCarrito: () => {
        set({ productos: [] });
    }
}));

export default useCarrito;