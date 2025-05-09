document.addEventListener("DOMContentLoaded", () => {
    // Variable de ejemplo para productos, deberías sustituirla con los datos reales
    const productos = [
        { id: 1, nombre: "Cigarrillos", precio: 6500, stock: 100 },
        { id: 2, nombre: "Cerveza Andina", precio: 20000, stock: 150 },
        { id: 3, nombre: "Ron Medellin Dorado", precio: 55000, stock: 50 }
    ];

    // Cargar productos en el select del formulario
    const selectProducto = document.getElementById('producto');
    productos.forEach(producto => {
        const option = document.createElement('option');
        option.value = producto.id;
        option.textContent = `${producto.nombre} - $${producto.precio}`;
        selectProducto.appendChild(option);
    });

    // Mostrar productos en la tabla de inventario
    const productosLista = document.getElementById('productosLista');
    productos.forEach(producto => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${producto.nombre}</td>
            <td>$${producto.precio}</td>
            <td>${producto.stock}</td>
        `;
        productosLista.appendChild(row);
    });

    // Registrar Venta
    const ventaForm = document.getElementById('ventaForm');
    ventaForm.addEventListener('submit', (event) => {
        event.preventDefault();
        
        const productoId = parseInt(selectProducto.value);
        const cantidad = parseInt(document.getElementById('cantidad').value);
        const producto = productos.find(p => p.id === productoId);

        if (producto && producto.stock >= cantidad) {
            // Actualizar el stock
            producto.stock -= cantidad;
            alert(`Venta registrada: ${producto.nombre} - Cantidad: ${cantidad}`);
            
            // Actualizar la tabla de productos
            actualizarTabla();

            // Actualizar ventas totales (esto es solo un ejemplo)
            let totalVentas = parseFloat(document.getElementById('totalVentas').textContent.replace('$', ''));
            totalVentas += producto.precio * cantidad;
            document.getElementById('totalVentas').textContent = `$${totalVentas.toFixed(2)}`;
        } else {
            alert('Stock insuficiente');
        }
    });

    // Función para actualizar la tabla de productos
    function actualizarTabla() {
        productosLista.innerHTML = '';
        productos.forEach(producto => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${producto.nombre}</td>
                <td>$${producto.precio}</td>
                <td>${producto.stock}</td>
            `;
            productosLista.appendChild(row);
        });
    }

    // Redirigir a factura.html al hacer clic en "Generar Factura"
    const generarFacturaBtn = document.getElementById('generarFactura');
    generarFacturaBtn.addEventListener('click', () => {
        window.location.href = "facturas.html"; // Redirige a la página de factura
    });
});