# El Heraldo Digital — Página de Suscripción (Clase 09)

Página de suscripción del diario digital con formulario responsive y validaciones
en JavaScript (manipulación del DOM y eventos `blur`, `focus`, `submit`).

## 🔗 Versión publicada (GitHub Pages)

https://ramagohlkercr.github.io/clase09-suscripcion/

## Características

- Mantiene la estética del diario: cabecera, navegación y pie de página.
- Formulario de suscripción con **HTML semántico**.
- Diseño **responsive**:
  - **Mobile:** los campos se muestran uno debajo del otro (una columna).
  - **Desktop:** los campos se distribuyen en **dos columnas**, con el botón **Enviar** centrado al final.
- Validaciones en **JavaScript externo**:
  - Cada campo se valida en el evento `blur`.
  - El mensaje de error se oculta en el evento `focus` (el usuario está corrigiendo).
  - Al enviar (`submit`) se muestra un cartel emergente con los datos cargados o con los errores encontrados.
  - Se evita la recarga de la página con `preventDefault()`.
- **Bonus:** título dinámico "HOLA + nombre" que se actualiza en tiempo real (`keydown`/`focus`).

## Campos y validaciones

| Campo | Validación |
|-------|-----------|
| Nombre completo | Más de 6 letras y al menos un espacio. |
| Email | Formato de email válido. |
| Contraseña | Al menos 8 caracteres con letras y números. |
| Repetir contraseña | Debe coincidir con la contraseña. |
| Edad | Número entero mayor o igual a 18. |
| Teléfono | Al menos 7 dígitos, sin espacios, guiones ni paréntesis. |
| Dirección | Al menos 5 caracteres, con letras, números y un espacio. |
| Ciudad | Al menos 3 caracteres. |
| Código Postal | Al menos 3 caracteres. |
| DNI | Número de 7 u 8 dígitos. |

## Estructura del proyecto

```
Clase09-Suscripcion/
├── index.html
├── css/
│   ├── reset.css
│   ├── styles.css
│   └── subscription.css
├── js/
│   └── subscription.js
└── README.md
```

## Notas

- Los enlaces de navegación son ficticios (`#`).
- El formulario no envía información a un servidor.
