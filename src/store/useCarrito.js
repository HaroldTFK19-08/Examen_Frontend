// Administra el carrito y persiste el historial de pedidos con Zustand.
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCarrito = create(persist((set) => ({
    productos: [],
    pedidos: [],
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
    },
    crearPedido: () => {
        let pedidoCreado = null;

        set((state) => {
            if (state.productos.length === 0) {
                return state;
            }

            const productosAgrupados = state.productos.reduce((agrupados, producto) => {
                const existente = agrupados.find((item) => item.id === producto.id);
                if (existente) {
                    existente.cantidad += 1;
                } else {
                    agrupados.push({ ...producto, cantidad: 1 });
                }
                return agrupados;
            }, []);

            const items = productosAgrupados.map((producto) => ({
                ...producto,
                subtotal: producto.price * producto.cantidad
            }));
            const subtotal = items.reduce((total, item) => total + item.subtotal, 0);

            pedidoCreado = {
                id: state.pedidos.reduce(
                    (ultimoId, pedido) => Math.max(ultimoId, pedido.id),
                    0
                ) + 1,
                fecha: new Date().toISOString(),
                productos: items,
                cantidad: state.productos.length,
                subtotal,
                envio: 0,
                total: subtotal
            };

            return {
                productos: [],
                pedidos: [...state.pedidos, pedidoCreado]
            };
        });

        return pedidoCreado;
    }
}), {
    name: "frutivalle-pedidos",
    partialize: (state) => ({ pedidos: state.pedidos })
}));

export default useCarrito;