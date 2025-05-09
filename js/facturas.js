document.addEventListener("DOMContentLoaded", function () {
    const venta = JSON.parse(localStorage.getItem("venta"));
    
    if (venta) {
        document.getElementById("nombreCliente").textContent = venta.cliente.nombre;
        document.getElementById("correoCliente").textContent = venta.cliente.correo;
        document.getElementById("metodoPago").textContent = venta.cliente.metodoPago;

        const metodoPagoTexto = document.getElementById("metodoPago");

        if (venta.cliente.metodoPago === "tarjeta") {
            metodoPagoTexto.textContent += ` (${venta.cliente.tipoTarjeta}, ${venta.cliente.cuotas} cuotas)`;
        }

        if (venta.cliente.metodoPago === "TransaccionEnLinea") {
            metodoPagoTexto.textContent += ` (${venta.cliente.tipoTransaccionEnLinea})`;
        }

        const tablaFactura = document.getElementById("tablaFactura").querySelector("tbody");
        venta.productos.forEach(p => {
            const fila = `
                <tr>
                    <td>${p.producto}</td>
                    <td>${p.unidades}</td>
                    <td>${p.referencia}</td>
                    <td>$${p.precioUnitario.toFixed(2)}</td>
                    <td>$${p.subtotal.toFixed(2)}</td>
                </tr>`;
            tablaFactura.innerHTML += fila;
        });

        document.getElementById("totalFactura").textContent = venta.total;
    }
});