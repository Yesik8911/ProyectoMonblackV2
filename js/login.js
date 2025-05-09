function validarLogin(event) {
    event.preventDefault(); // Evita el envío automático del formulario

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;
    let mensajeRol = document.getElementById("mensaje-rol");

    if (!role) {
        mensajeRol.innerText = "Por favor, selecciona un rol.";
        mensajeRol.style.color = "red";
        return false;
    }

    // Simulación de usuarios (estos valores deberían venir de una base de datos)
    const usuarios = [
        { email: "admin@monblack.com", password: "admin123", rol: "admin" },
        { email: "vendedor@monblack.com", password: "vendedor123", rol: "vendedor" }
    ];

    // Buscar usuario en la lista
    const usuario = usuarios.find(user => user.email === email && user.password === password);

    if (usuario) {
        if (usuario.rol !== role) {
            mensajeRol.innerText = "El rol seleccionado no coincide con el usuario.";
            mensajeRol.style.color = "red";
            return false;
        }

        // Guardar sesión
        localStorage.setItem("rolUsuario", usuario.rol);

        // Redirigir según el rol seleccionado
        if (role === "admin") {
            window.location.href = "admin.html";
        } else if (role === "vendedor") {
            window.location.href = "vendedor.html";
        }
    } else {
        mensajeRol.innerText = "Correo o contraseña incorrectos. Inténtalo de nuevo.";
        mensajeRol.style.color = "red";
        return false;
    }
}

// Detectar cambio de rol y redirigir
document.getElementById("role").addEventListener("change", function () {
    let role = this.value;
    if (role === "admin") {
        window.location.href = "admin.html";
    } else if (role === "vendedor") {
        window.location.href = "vendedor.html";
    }
});

// Cerrar sesión
function cerrarSesion() {
    localStorage.removeItem("rolUsuario");
    window.location.href = "index.html";
}

// Protege el acceso a admin.html y vendedor.html
window.onload = function () {
    let rolUsuario = localStorage.getItem("rolUsuario");

    if (rolUsuario === "admin" && window.location.pathname.includes("admin.html")) {
        document.body.innerHTML += '<button onclick="cerrarSesion()">Cerrar Sesión</button>';
    } else if (rolUsuario === "vendedor" && window.location.pathname.includes("vendedor.html")) {
        document.body.innerHTML += '<button onclick="cerrarSesion()">Cerrar Sesión</button>';
    } else if (!rolUsuario && (window.location.pathname.includes("admin.html") || window.location.pathname.includes("vendedor.html"))) {
        alert("Acceso denegado. Debes iniciar sesión.");
        window.location.href = "login.html";
    }
};

