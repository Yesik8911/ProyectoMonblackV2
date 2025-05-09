document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("producto-form");
    const listaProductos = document.getElementById("productos-lista");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const precio = document.getElementById("precio").value;
        const cantidad = document.getElementById("cantidad").value;

        const nuevaFila = document.createElement("tr");
        nuevaFila.innerHTML = `
            <td>${nombre}</td>
            <td>${precio}</td>
            <td>${cantidad}</td>
            <td>
                <button class="btn-editar">✏️ Editar</button>
                <button class="btn-eliminar">❌ Eliminar</button>
            </td>
        `;

        // Editar producto
        nuevaFila.querySelector(".btn-editar").addEventListener("click", function() {
            document.getElementById("nombre").value = nuevaFila.cells[0].textContent;
            document.getElementById("precio").value = nuevaFila.cells[1].textContent;
            document.getElementById("cantidad").value = nuevaFila.cells[2].textContent;
            listaProductos.removeChild(nuevaFila);
        });

        // Eliminar producto
        nuevaFila.querySelector(".btn-eliminar").addEventListener("click", function() {
            listaProductos.removeChild(nuevaFila);
        });

        listaProductos.appendChild(nuevaFila);
        form.reset();
    });
});

