enum EstadoProducto {
    DISPONIBLE = "Disponible",
    AGOTADO = "Agotado",
    DESCONTINUADO = "Descontinuado"
}

type IDProducto = string | number;

interface Producto {
    id: IDProducto;
    nombre: string;
    precio: number;
    estado: EstadoProducto;
    descripcion?: string;
}

const mostrarDetallesProducto = (producto: Producto): void => {
    console.log("Detalle del Producto " + producto.id + ": " + JSON.stringify(producto, null, 2));
}


const producto1: Producto = {
    id: 1,
    nombre: "Computadora",
    precio: 15000,
    estado: EstadoProducto.DISPONIBLE,
    descripcion: "Computadora Portatil"
}

const producto2: Producto = {
    id: "2",
    nombre: "Mueble",
    precio: 35000,
    estado: EstadoProducto.DESCONTINUADO
}
mostrarDetallesProducto(producto1);
mostrarDetallesProducto(producto2);