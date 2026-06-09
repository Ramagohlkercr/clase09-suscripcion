/* =========================================================
   Validación del formulario de suscripción
   El Heraldo Digital — Clase 09 (DOM y eventos)
   ========================================================= */

// Definición de cada campo con su función de validación.
const validaciones = {
    nombre: {
        validar: (v) => {
            const value = v.trim();
            if (value.length <= 6) return "El nombre debe tener más de 6 letras.";
            if (!/\s/.test(value)) return "Debe incluir al menos un espacio (nombre y apellido).";
            if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(value)) return "El nombre solo puede contener letras y espacios.";
            return "";
        }
    },
    email: {
        validar: (v) => {
            const value = v.trim();
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regex.test(value)) return "Ingresá un email con formato válido.";
            return "";
        }
    },
    password: {
        validar: (v) => {
            if (v.length < 8) return "La contraseña debe tener al menos 8 caracteres.";
            if (!/[A-Za-z]/.test(v) || !/[0-9]/.test(v)) return "Debe contener letras y números.";
            return "";
        }
    },
    password2: {
        validar: (v) => {
            const pass = document.getElementById("password").value;
            if (v.length === 0) return "Repetí la contraseña.";
            if (v !== pass) return "Las contraseñas no coinciden.";
            return "";
        }
    },
    edad: {
        validar: (v) => {
            const value = v.trim();
            if (!/^\d+$/.test(value)) return "La edad debe ser un número entero.";
            if (parseInt(value, 10) < 18) return "Debés ser mayor o igual a 18 años.";
            return "";
        }
    },
    telefono: {
        validar: (v) => {
            const value = v.trim();
            if (!/^\d+$/.test(value)) return "El teléfono solo debe contener dígitos (sin espacios, guiones ni paréntesis).";
            if (value.length < 7) return "El teléfono debe tener al menos 7 dígitos.";
            return "";
        }
    },
    direccion: {
        validar: (v) => {
            const value = v.trim();
            if (value.length < 5) return "La dirección debe tener al menos 5 caracteres.";
            if (!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(value) || !/\d/.test(value)) return "Debe contener letras y números.";
            if (!/\s/.test(value)) return "Debe contener al menos un espacio en el medio.";
            return "";
        }
    },
    ciudad: {
        validar: (v) => {
            if (v.trim().length < 3) return "La ciudad debe tener al menos 3 caracteres.";
            return "";
        }
    },
    cp: {
        validar: (v) => {
            if (v.trim().length < 3) return "El código postal debe tener al menos 3 caracteres.";
            return "";
        }
    },
    dni: {
        validar: (v) => {
            const value = v.trim();
            if (!/^\d{7,8}$/.test(value)) return "El DNI debe ser un número de 7 u 8 dígitos.";
            return "";
        }
    }
};

// Etiquetas legibles para el cartel emergente.
const etiquetas = {
    nombre: "Nombre completo",
    email: "Email",
    password: "Contraseña",
    password2: "Repetir contraseña",
    edad: "Edad",
    telefono: "Teléfono",
    direccion: "Dirección",
    ciudad: "Ciudad",
    cp: "Código Postal",
    dni: "DNI"
};

const form = document.getElementById("sub-form");

// Muestra u oculta el mensaje de error de un campo.
function mostrarError(id, mensaje) {
    const input = document.getElementById(id);
    const error = document.getElementById("error-" + id);
    const field = input.closest(".field");

    if (mensaje) {
        error.textContent = mensaje;
        field.classList.add("field--error");
    } else {
        error.textContent = "";
        field.classList.remove("field--error");
    }
}

// Valida un campo individual y devuelve el mensaje de error (vacío si es válido).
function validarCampo(id) {
    const input = document.getElementById(id);
    const mensaje = validaciones[id].validar(input.value);
    mostrarError(id, mensaje);
    return mensaje;
}

// Asignación de eventos a cada campo.
Object.keys(validaciones).forEach((id) => {
    const input = document.getElementById(id);

    // blur: validar al perder el foco.
    input.addEventListener("blur", () => validarCampo(id));

    // focus: ocultar el mensaje de error porque el usuario está corrigiendo.
    input.addEventListener("focus", () => mostrarError(id, ""));
});

// ===== Bonus: título dinámico con el nombre =====
const inputNombre = document.getElementById("nombre");
const formTitle = document.getElementById("form-title");

function actualizarTitulo() {
    const valor = inputNombre.value.trim();
    formTitle.textContent = valor ? "HOLA " + valor.toUpperCase() : "HOLA";
}

inputNombre.addEventListener("keydown", () => {
    // keydown se dispara antes de actualizar el valor, por eso usamos setTimeout.
    setTimeout(actualizarTitulo, 0);
});
inputNombre.addEventListener("focus", actualizarTitulo);
inputNombre.addEventListener("input", actualizarTitulo);

// ===== Envío del formulario =====
form.addEventListener("submit", (evento) => {
    evento.preventDefault(); // Evita que la página se recargue.

    const errores = [];
    const datos = [];

    Object.keys(validaciones).forEach((id) => {
        const mensaje = validarCampo(id);
        if (mensaje) {
            errores.push(`• ${etiquetas[id]}: ${mensaje}`);
        } else {
            const input = document.getElementById(id);
            // No mostramos las contraseñas en texto plano en el resumen.
            if (id === "password" || id === "password2") {
                datos.push(`${etiquetas[id]}: ${"•".repeat(input.value.length)}`);
            } else {
                datos.push(`${etiquetas[id]}: ${input.value.trim()}`);
            }
        }
    });

    if (errores.length > 0) {
        alert("No se pudo completar la suscripción.\n\nSe encontraron los siguientes errores:\n\n" + errores.join("\n"));
    } else {
        alert("¡Suscripción exitosa! 🎉\n\nDatos cargados:\n\n" + datos.join("\n"));
        form.reset();
        formTitle.textContent = "HOLA";
    }
});
