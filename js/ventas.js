document.addEventListener("DOMContentLoaded", function () {
    const metodoPago = document.getElementById("metodoPago");
    const detallesTarjeta = document.getElementById("detallesTarjeta");
    const detallesTransaccionEnLinea = document.getElementById("detallesTransaccionEnLinea");
    const agregarProductoBtn = document.getElementById("agregarProducto");
    const tablaProductos = document.getElementById("tablaProductos").querySelector("tbody");
    const totalVenta = document.getElementById("totalVenta");
    const generarFacturaBtn = document.getElementById("generarFactura");

    let productos = [];

    metodoPago.addEventListener("change", function () {
        console.log("Método de pago seleccionado:", metodoPago.value); 
        detallesTarjeta.style.display = metodoPago.value === "tarjeta" ? "block" : "none";
        detallesTransaccionEnLinea.style.display = metodoPago.value === "TransaccionEnLinea" ? "block" : "none";
    });

    agregarProductoBtn.addEventListener("click", function () {
        const producto = prompt("Nombre del Producto:");
        const unidades = parseInt(prompt("Cantidad de unidades:"), 10);
        const referencia = prompt("Referencia del producto:");
        const precioUnitario = parseFloat(prompt("Precio unitario:"));

        if (producto && !isNaN(unidades) && !isNaN(precioUnitario)) {
            const subtotal = unidades * precioUnitario;
            productos.push({ producto, unidades, referencia, precioUnitario, subtotal });
            actualizarTabla();
        } else {
            alert("Por favor, ingrese datos válidos.");
        }
    });

    function actualizarTabla() {
        tablaProductos.innerHTML = "";
        let total = 0;
        productos.forEach((p, index) => {
            total += p.subtotal;
            tablaProductos.innerHTML += `
                <tr>
                    <td>${p.producto}</td>
                    <td>${p.unidades}</td>
                    <td>${p.referencia}</td>
                    <td>$${p.precioUnitario.toFixed(2)}</td>
                    <td>$${p.subtotal.toFixed(2)}</td>
                </tr>`;
        });
        totalVenta.textContent = `$${total.toFixed(2)}`;
    }

    generarFacturaBtn.addEventListener("click", function () {
        localStorage.setItem("venta", JSON.stringify({
            cliente: {
                nombre: document.getElementById("nombre").value,
                correo: document.getElementById("correo").value,
                metodoPago: metodoPago.value,
                tipoTarjeta: document.getElementById("tipoTarjeta").value,
                cuotas: document.getElementById("cuotas").value,
                tipoTransaccionEnLinea: document.getElementById("tipoTransaccionEnLinea").value,
                Daviplata: document.getElementById("Daviplata").value,
                Nequi: document.getElementById("Nequi").value,
            },
            productos,
            total: totalVenta.textContent
        }));
        localStorage.setItem("venta", JSON.stringify({ cliente, productos, total: totalVenta.textContent }));

        window.location.href = "facturas.html";
    });
});
