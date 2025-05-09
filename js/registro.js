document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registroForm");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); 
        // Evita el envío automático del formulario

        let nombre = document.getElementById("nombre").value.trim();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();
        let confirmPassword = document.getElementById("confirm-password").value.trim();
        let tipoUsuario = document.getElementById("tipoUsuario").value;
        let aprobacionDatos = document.getElementById("aprobacionDatos").checked;
        let recibirNotificaciones = document.getElementById("notificaciones").checked;

        // Validaciones
        if (nombre === "" || email === "" || password === "" || confirmPassword === "" || tipoUsuario === "") {
            alert("⚠️ Por favor, completa todos los campos obligatorios.");
            return;
        }

        if (!aprobacionDatos) {
            alert("⚠️ Debes aceptar el manejo de datos para continuar.");
            return;
        }

        if (password !== confirmPassword) {
            alert("⚠️ Las contraseñas no coinciden. Por favor, inténtalo de nuevo.");
            return;
        }

        // Simulación de envío de correo de verificación
        let mensajeCorreo = `¡Hola ${nombre}!\n\nTu cuenta ha sido creada exitosamente como ${tipoUsuario}.\n\nTus credenciales de acceso son:\nCorreo: ${email}\n\nPor favor, verifica tu cuenta revisando tu correo electrónico.`;
        
        alert(mensajeCorreo);

        if (recibirNotificaciones) {
            alert("📩 Has optado por recibir notificaciones y promociones en tu correo electrónico.");
        }

        // Simulación de redirección tras el registro exitoso
        alert("✅ Usuario registrado correctamente.");
        window.location.href = "login.html"; // Redirigir a la página de inicio de sesión
    });
});
