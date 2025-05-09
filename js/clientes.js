document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("cliente-form");
    const listaClientes = document.getElementById("clientes-lista");
    let editando = false;
    let filaEditando = null;

    form.addEventListener("submit", function(event) {
        event.preventDefault();
        
        const nombre = document.getElementById("nombre").value;
        const correo = document.getElementById("correo").value;
        const telefono = document.getElementById("telefono").value;

        if (editando) {
            // Si está en modo edición, actualizar los valores
            filaEditando.cells[0].textContent = nombre;
            filaEditando.cells[1].textContent = correo;
            filaEditando.cells[2].textContent = telefono;
            editando = false;
            filaEditando = null;
            form.reset();
            return;
        }

        // Crear una nueva fila
        const nuevaFila = document.createElement("tr");
        nuevaFila.innerHTML = `
            <td>${nombre}</td>
            <td>${correo}</td>
            <td>${telefono}</td>
            <td>
                <button class="btn-editar">✏️ Editar</button>
                <button class="btn-eliminar">❌ Eliminar</button>
            </td>
        `;

        // Agregar eventos a los botones
        const btnEditar = nuevaFila.querySelector(".btn-editar");
        btnEditar.addEventListener("click", function() {
            document.getElementById("nombre").value = nuevaFila.cells[0].textContent;
            document.getElementById("correo").value = nuevaFila.cells[1].textContent;
            document.getElementById("telefono").value = nuevaFila.cells[2].textContent;
            editando = true;
            filaEditando = nuevaFila;
        });

        const btnEliminar = nuevaFila.querySelector(".btn-eliminar");
        btnEliminar.addEventListener("click", function() {
            listaClientes.removeChild(nuevaFila);
        });

        // Agregar la fila a la tabla
        listaClientes.appendChild(nuevaFila);

        // Limpiar formulario
        form.reset();
    });
});
