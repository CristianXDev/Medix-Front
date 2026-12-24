# Medix-Front

Interfaz web frontend para la tienda/farmacia **Medix**, construida con HTML5, CSS3, JavaScript y Bootstrap 5. Incluye landing page, catálogo de productos, flujo de autenticación y un dashboard administrativo estático listo para integrarse con un backend.

![Vista previa de Medix-Front](https://github.com/user-attachments/assets/50e2f310-723f-4679-bb82-cffc50b09dc8)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

---

## ¿Qué hace?

Medix-Front separa la vista pública de la tienda de las pantallas de acceso y gestión:

- **Landing page (`index.html`)**: Página principal con barra de navegación dinámica al hacer scroll, animaciones decorativas (iconos flotantes SVG y partículas), carrusel de productos, carrusel de testimonios (con autoplay cada 8 segundos) e indicador dinámico del estado de la sede (`Abierto ahora` / `Cerrado` según la hora local).
- **Catálogo de productos (`product.html`)**: Vista dedicada para el listado y exploración de productos de la farmacia.
- **Dashboard administrativo (`dashboard.html`)**: Interfaz estática de administración para la gestión visual de la farmacia.
- **Flujo de autenticación**: Páginas de inicio de sesión (`login.html`), registro (`register.html`), recuperación de contraseña (`forgot.html`) y restablecimiento (`newPassword.html`).
- **Base estática lista para backend**: Plantilla frontend sin servidor ni base de datos incluidos, pensada como prototipo visual o base para conectar con una API.

## Requisitos y stack

| Capa | Herramienta | Uso práctico |
| :--- | :--- | :--- |
| Estructura | HTML5 | Maquetación semántica de las 7 páginas del sitio |
| Estilos | CSS3 y Bootstrap 5.3 (CDN) | Diseño responsivo, grid, utilidades y estilos personalizados en `css/style.css` |
| Interactividad | JavaScript (ES6) | Navbar con scroll, partículas/iconos SVG, carruseles y estado horario de sede (`js/main.js`) |
| Iconografía | Boxicons (CDN) | Iconos de interfaz en navegación, catálogo, autenticación y dashboard |
| Tipografía | Google Fonts | Fuentes web externas para la identidad visual |
| Recursos | `img/` | Imágenes de productos, complementos de sede y video promocional |

## Uso local

Al ser un proyecto estático (HTML/CSS/JS), no requiere instalación de dependencias ni compilación:

```bash
git clone https://github.com/CristianXDev/Medix-Front.git
cd Medix-Front
```

Puedes abrir `index.html` directamente en el navegador o levantar un servidor local ligero (recomendado para evitar restricciones con rutas y recursos multimedia):

```bash
# Con Python 3
python3 -m http.server 8000

# O con Node.js (npx)
npx serve .
```

Luego visita `http://localhost:8000` en tu navegador. También puedes usar la extensión **Live Server** en Visual Studio Code.

> **Nota**: Bootstrap, Boxicons y Google Fonts se cargan mediante CDN, por lo que se requiere conexión a internet para visualizarlos correctamente.

## Páginas principales

| Archivo | Descripción |
| :--- | :--- |
| `index.html` | Página principal / landing (`Medix \| Tu Farmacia`) |
| `product.html` | Catálogo de productos (`Medix \| Catálogo de Productos`) |
| `dashboard.html` | Panel administrativo estático (`Dashboard \| Medix Farmacia`) |
| `login.html` | Inicio de sesión (`Iniciar Sesión \| MintMed`) |
| `register.html` | Registro de usuario (`Registro \| MintMed`) |
| `forgot.html` | Recuperación de contraseña (`Recuperar Contraseña \| MintMed`) |
| `newPassword.html` | Establecimiento de nueva contraseña (`Nueva Contraseña \| MintMed`) |

## Estructura destacada

```text
Medix-Front/
├── css/
│   └── style.css       # Hoja de estilos principal
├── js/
│   └── main.js         # Navbar en scroll, partículas SVG, carruseles y estado de sede
├── img/
│   ├── complements/    # Imágenes complementarias (sede.jpg, woman.png)
│   ├── media/          # Video promocional (video.mp4)
│   └── medicaments/    # Imágenes de productos (frasco.png)
├── index.html          # Landing page
├── product.html        # Catálogo de productos
├── dashboard.html      # Interfaz de dashboard administrativo
├── login.html          # Inicio de sesión
├── register.html       # Registro de cuenta
├── forgot.html         # Recuperación de contraseña
└── newPassword.html    # Nueva contraseña
```

## Licencia

Este repositorio no incluye actualmente un archivo de licencia (`LICENSE`). Si deseas reutilizarlo o distribuirlo, contacta con el autor o añade el archivo de licencia correspondiente.
