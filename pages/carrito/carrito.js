function mostrarCarrito(){
    let carrito =JSON.parse(localStorage.getItem("carrito"));
   
    const tablaCarrito = document.getElementById("tabla-carrito");
    tablaCarrito.innerHTML =
        `<tr class = "fila-header-carrito">
            <td class="celda-header-tabla-carrito">Nombre del producto</td>
            <td class="celda-header-tabla-carrito">Cantidad</td>
            <td class="celda-header-tabla-carrito">Precio unitario</td>
        </tr>
        `
    if (carrito ==null || carrito.length ==0){
        document.getElementById("valor-final").textContent = "el valor final a pagar es de $0";
        return;
    }
    let totalFinal = 0;
    carrito.forEach((producto) =>{tablaCarrito.innerHTML +=
        `<tr>
            <td class="celda-header-tabla-carrito">${producto.nombre}</td>
            <td class="celda-header-tabla-carrito">${producto.cantidad}</td>
            <td class="celda-header-tabla-carrito">${producto.precio}</td>
        </tr>`
        totalFinal += producto.precio * producto.cantidad;

       
    });
    document.getElementById("valor-final").textContent= `el valor final a pagar es de: $${totalFinal}`
    
}



function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");
}

function limpiarCarrito() {
    localStorage.removeItem("carrito")
    mostrarCarrito()
    alert("carrito limpiado correctamente")
}
document.getElementById("btn-limpiar-carrito").addEventListener("click", limpiarCarrito)
mostrarCarrito()
