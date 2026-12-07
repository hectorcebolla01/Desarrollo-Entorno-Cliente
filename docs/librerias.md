# Librerías del proyecto (npm)

Todas se instalan con `npm install` a partir de `package.json`.

## Librerías obligatorias del enunciado (mínimo 3, sin contar axios ni react)

| Librería | Para qué se usa en MADBANK | Dónde |
|---|---|---|
| **react-router-dom** | Navegación entre páginas sin recargar: rutas, `NavLink`/`Link`, `Navigate` (redirecciones y protección de rutas), `useNavigate` y `Outlet` (layout común) | `main.jsx`, `App.jsx`, `components/layout/`, `pages/Login.jsx`, `Register.jsx`, `Dashboard.jsx` |
| **sweetalert2** | Alertas de éxito y de error con el mensaje de la API, y confirmación antes de cancelar una cita | `pages/Appointments.jsx`, `Offices.jsx`, `Register.jsx`, `Login.jsx`, `Dashboard.jsx` |
| **date-fns** | Conversión entre el formato del `<input type="date">` (`YYYY-MM-DD`) y el de la API (`DD/MM/YYYY` y `DD/MM/YYYY HH:00:00`), y fechas legibles en español ("viernes, 12 de marzo de 2027 · 10:00") | `utils/dateUtils.js`, `pages/Register.jsx` |
| **bootstrap** | Rejilla responsive, tarjetas, formularios, tablas y botones. Sus colores se personalizan desde Sass | `main.jsx` (CSS) y clases en todos los componentes |
| **lucide-react** | Iconos SVG como componentes de React (`<Wallet size={18} />`): heredan el color del texto (`currentColor`) y Vite solo empaqueta los que se importan. Menú lateral (un icono por sección guardado en el array `menuItems`), logo y botón "Cerrar sesión" de la barra superior, y tarjetas de finanzas del inicio | `components/layout/Sidebar.jsx`, `Navbar.jsx`, `pages/Dashboard.jsx` |

## Librerías adicionales (bonus: no vistas en clase)

| Librería | Para qué se usa | Por qué |
|---|---|---|
| **@fontsource/inter** | Tipografía Inter de la identidad visual de MADBANK. Se importa en `main.jsx` (pesos 400, 600 y 700) | La fuente se instala con npm y se empaqueta con Vite: no depende de Google Fonts ni de internet, y funciona igual en local y en producción |

## Herramientas de desarrollo (`devDependencies`)

| Herramienta | Para qué |
|---|---|
| **vite** + **@vitejs/plugin-react** | Servidor de desarrollo (`npm run dev`) y empaquetado (`npm run build`) |
| **sass** | Preprocesador CSS: variables, anidación y parciales en `src/styles/` |
| **oxlint** | Linter (`npm run lint`): detecta imports duplicados o sin usar, reglas de los hooks, etc. |

## Lo que NO se usa

- **axios**: las peticiones se hacen con `fetch`, nativo del navegador, centralizado en `src/services/api.js` (función `request()`). Así no hace falta una dependencia más y se ve claramente cómo se montan la petición, las cabeceras y el token.
