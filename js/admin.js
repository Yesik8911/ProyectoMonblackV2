function cerrarSesion() {
    alert('Sesión cerrada');
    window.location.href = 'index.html';
}

function mostrarFormularioAgregar() {
    document.getElementById('formularioProducto').style.display = 'block';
}

function agregarProducto() {
    let nombre = document.getElementById('nombre').value;
    let precio = document.getElementById('precio').value;
    let stock = document.getElementById('stock').value;

    if (nombre === "" || precio === "" || stock === "") {
        alert("Todos los campos son obligatorios");
        return;
    }

    let tabla = document.getElementById('listaProductos');
    let fila = tabla.insertRow();
    fila.innerHTML = `<td>${nombre}</td>
                      <td>$${precio}</td>
                      <td>${stock}</td>
                      <td>
                          <button onclick="eliminarProducto(this)" class="btn btn-danger">Eliminar</button>
                      </td>`;

    // Limpiar el formulario después de agregar el producto
    document.getElementById('nombre').value = "";
    document.getElementById('precio').value = "";
    document.getElementById('stock').value = "";

    // Ocultar el formulario después de agregar el producto
    document.getElementById('formularioProducto').style.display = 'none';
}

function eliminarProducto(btn) {
    let confirmacion = confirm("¿Estás seguro de eliminar este producto?");
    if (confirmacion) {
        let fila = btn.parentNode.parentNode;
        fila.parentNode.removeChild(fila);
    }
}

// Función para cargar ventas (puedes modificar esto con datos reales)
function cargarVentas() {
    let tablaVentas = document.getElementById('listaVentas');
    let ventasEjemplo = [
        { id: 1, producto: "Cerveza Artesanal", cantidad: 10, total: 50000 },
        { id: 2, producto: "Ron Añejo", cantidad: 5, total: 120000 }
    ];

    ventasEjemplo.forEach(venta => {
        let fila = tablaVentas.insertRow();
        fila.innerHTML = `<td>${venta.id}</td>
                          <td>${venta.producto}</td>
                          <td>${venta.cantidad}</td>
                          <td>$${venta.total}</td>
                          <td><button onclick="eliminarVenta(this)" class="btn btn-danger">Eliminar</button></td>`;
    });
}

function eliminarVenta(btn) {
    let confirmacion = confirm("¿Estás seguro de eliminar esta venta?");
    if (confirmacion) {
        let fila = btn.parentNode.parentNode;
        fila.parentNode.removeChild(fila);
    }
}

// Llamar la función para cargar ventas cuando la página carga
document.addEventListener("DOMContentLoaded", cargarVentas);

