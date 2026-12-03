# 📰 DanyNews

**Periódico digital comunitario** — Un portal web de noticias responsivo, ligero y sin dependencias de backend, construido con HTML5, CSS3 y JavaScript.

<p align="center">
  <img src="assets/img/logo.jpg" alt="Logo de DanyNews" width="160" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/LocalStorage-4B32C3?logo=databricks&logoColor=white" alt="localStorage" />
  <a href="https://danyarroyave97.github.io/DanyNews/"><img src="https://img.shields.io/badge/Demo-en_vivo-2ea44f?logo=githubpages&logoColor=white" alt="Demo en vivo" /></a>
</p>

## 🌐 Demo en vivo

🔗 **Demo:** [https://danyarroyave97.github.io/DanyNews/](https://danyarroyave97.github.io/DanyNews/)

> La demo se publica con **GitHub Pages** desde la rama `main` (carpeta raíz).

## 📖 Descripción

DanyNews es una aplicación web estática que simula un periódico digital. Incluye navegación por secciones (Política, Educación, Tecnología, Cultura, Deportes y Actualidad), un buscador dinámico que filtra artículos en tiempo real, un carrusel interactivo de noticias destacadas y un sistema de autenticación simulado cuya sesión se conserva con `localStorage`.

### ✨ Características

- 📱 **Diseño responsivo** con CSS Grid y estilos adaptables.
- 🧭 **Navegación por secciones** mediante anclas y desplazamiento suave.
- 🔎 **Buscador en tiempo real** que filtra las noticias del DOM sin recargar la página.
- 🎢 **Carrusel de destacados** con BxSlider (jQuery).
- 🔐 **Login simulado** con persistencia de sesión en `localStorage`.
- 🖼️ **Imágenes optimizadas** en WebP/JPG con nombres limpios y rutas relativas.

### 🔑 Credenciales de demostración

| Usuario | Contraseña |
| :------ | :--------- |
| `admin` | `1234`     |

> La autenticación es únicamente demostrativa: se ejecuta en el cliente y no debe usarse para proteger información real.

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
| :--- | :--- |
| **HTML5** | Estructura semántica del portal y sus artículos |
| **CSS3** | Layout con Grid, estilos, animaciones y diseño responsivo |
| **JavaScript** | Buscador dinámico, autenticación simulada y lógica del DOM |
| **localStorage** | Persistencia de la sesión del usuario |
| **jQuery + BxSlider** | Carrusel de noticias destacadas (vía CDN) |

## 📂 Estructura del proyecto

```text
DanyNews/
├── index.html              # Página principal del periódico
├── css/
│   └── styles.css          # Hoja de estilos global
├── js/
│   └── main.js             # Carrusel, buscador y autenticación
├── assets/
│   └── img/                # Imágenes del portal (WebP y JPG)
│       ├── background.jpg
│       ├── cambio-climatico.webp
│       ├── david-ospina.webp
│       ├── el-tio-ryan.webp
│       ├── estudiante-frustrado.webp
│       ├── logo.jpg
│       ├── noticia-tecnologia.webp
│       └── rodrigo-lara.webp
├── .gitignore
└── README.md
```

## 🚀 Cómo abrirlo en local

No requiere instalación ni build. Elige una de estas opciones:

### Opción 1: abrir directamente

1. Descarga o clona el repositorio:
   ```bash
   git clone https://github.com/danyarroyave97/DanyNews.git
   cd DanyNews
   ```
2. Abre `index.html` en tu navegador (doble clic).

> El carrusel y jQuery se cargan desde CDN, por lo que necesitas conexión a internet.

### Opción 2: servidor local (recomendado)

Con la extensión **Live Server** de VS Code:

1. Abre la carpeta del proyecto en VS Code.
2. Clic derecho sobre `index.html` → **Open with Live Server**.

O con Python:

```bash
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## 🧪 Uso

1. Navega entre secciones desde el menú superior.
2. Escribe una palabra en el buscador y pulsa **Buscar** para filtrar noticias.
3. Inicia sesión con `admin` / `1234` para ver la sesión persistida.
4. Recarga la página: la sesión se mantiene gracias a `localStorage`.

## 📄 Licencia

Proyecto con fines educativos y de portafolio. Las noticias enlazan a sus fuentes originales.

## 👤 Autor

**Daniel Fernando Arroyave Marín**
- GitHub: [@danyarroyave97](https://github.com/danyarroyave97)

---

<p align="center">Hecho con ❤️ y JavaScript</p>
