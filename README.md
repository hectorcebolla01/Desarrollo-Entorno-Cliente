# MADBANK

**MADBANK** es una aplicación web de banca digital hecha con **React + Vite**. Desde ella un cliente puede consultar su resumen financiero, sus movimientos, cuentas y tarjetas, y **pedir cita con un asesor en una oficina del banco**.

Las citas, las oficinas y los clientes se gestionan con una **API Flask real** ([api-citas-flask](https://github.com/andriufit/api-citas-flask)). Esa API está pensada originalmente para citas médicas y se ha adaptado al contexto bancario solo en la interfaz, sin modificar sus funcionalidades:

| En la API | En MADBANK |
|-----------|------------|
| usuarios | clientes |
| centros | oficinas bancarias |
| citas | citas con un asesor |

---

## Índice

1. [Tecnologías y librerías](#1-tecnologías-y-librerías)
2. [Cómo ejecutar el proyecto](#2-cómo-ejecutar-el-proyecto)
3. [Primer uso](#3-primer-uso)
4. [Funcionalidades](#4-funcionalidades)
5. [Datos reales y datos simulados](#5-datos-reales-y-datos-simulados)
6. [Endpoints de la API utilizados](#6-endpoints-de-la-api-utilizados)
7. [Estructura del proyecto](#7-estructura-del-proyecto)
8. [Gestión de errores](#8-gestión-de-errores)
9. [Documentación adicional](#9-documentación-adicional)

---

## 1. Tecnologías y librerías

| Tecnología | Uso |
|------------|-----|
| React 19 | Componentes e interfaz |
| Vite 8 | Servidor de desarrollo y compilación |
| Bootstrap 5.3 | Rejilla, componentes y diseño responsive |
| Sass (SCSS) | Estilos propios organizados en parciales |
| Flask + MongoDB | API proporcionada y base de datos |

**Librerías instaladas con npm** (se necesitan al menos 3, sin contar Axios):

| Librería | Para qué se usa |
|----------|-----------------|
| `react-router-dom` | Navegación entre páginas y protección de rutas |
| `sweetalert2` | Alertas de éxito y error, y confirmación al cancelar una cita |
| `date-fns` | Convertir y formatear fechas en español |
| `lucide-react` | Iconos del menú, la barra superior y el Dashboard |
| `bootstrap` | Estilos y componentes |
| `@fontsource/inter` | Tipografía Inter instalada en local (librería extra) |

Las peticiones HTTP se hacen con **`fetch`**, centralizado en `src/services/api.js`, así que **no se usa Axios**. Más detalle en [`docs/librerias.md`](docs/librerias.md).

---

## 2. Cómo ejecutar el proyecto

### Requisitos

- **Node.js** 20 o superior (incluye npm)
- **Python** 3.10 o superior
- **MongoDB Community** funcionando en `localhost:27017` (en Windows se instala como servicio y arranca solo)

### 2.1 Arrancar la API (terminal 1)

La API está en la carpeta `api/` del proyecto. La primera vez hay que crear el entorno virtual e instalar sus dependencias:

```powershell
cd api
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

> Si `pip install` falla con una versión de Python muy reciente, actualiza la librería que da el error. Por ejemplo: `pip install -U flasgger`.

Cada vez que quieras arrancar la API:

```powershell
cd api
.\venv\Scripts\Activate.ps1
$env:MONGODB_URI="mongodb://localhost:27017/"
python migrations/001_init_clinica.py   # solo la primera vez: crea colecciones e índices
python application.py
```

La API queda en **http://localhost:5000**. Para comprobar que funciona, abre **http://localhost:5000/apidocs/** (Swagger).

> Es normal que `http://localhost:5000/` dé **404**: la API no tiene página de inicio.

### 2.2 Arrancar el frontend (terminal 2)

Desde la carpeta raíz `MADBANK/`:

```powershell
npm install      # solo la primera vez
npm run dev
```

La aplicación queda en **http://localhost:5173**.

### Scripts disponibles

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Compila la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión compilada para probarla |
| `npm run lint` | Revisa el código con oxlint |

Hay una chuleta con todos los comandos en [`docs/comandos.md`](docs/comandos.md).

---

## 3. Primer uso

1. Entra en http://localhost:5173. Al no haber sesión, te lleva a **/login**.
2. Pulsa **"Regístrate"** y crea tu cuenta de cliente.
3. Inicia sesión.
4. Ve a **Oficinas** y pulsa **"Cargar oficinas"**. Se crean las 4 oficinas predeterminadas de MADBANK en la base de datos (Sol, Salamanca, Chamberí y Castellana).
5. Ya puedes pedir cita en **Citas bancarias**.

> La sesión (token JWT) caduca a los **15 minutos**. Cuando caduca, la app te devuelve al login automáticamente.

---

## 4. Funcionalidades

| Página | Ruta | Qué permite |
|--------|------|-------------|
| Login | `/login` | Iniciar sesión |
| Registro | `/register` | Crear una cuenta de cliente |
| Inicio (Dashboard) | `/` | Saludo con tu nombre, resumen financiero, últimos movimientos, tus próximas citas y total de citas del banco |
| Transacciones | `/transactions` | Tabla de movimientos con buscador y filtros por tipo y categoría |
| Cuentas | `/accounts` | Cuentas con saldo e IBAN |
| Tarjetas | `/cards` | Tarjetas con los 4 últimos dígitos y su estado |
| Citas bancarias | `/appointments` | Pedir cita (oficina, día y hora), ver y cancelar tus citas, consultar las horas ocupadas de un día |
| Oficinas | `/offices` | Ver las oficinas, crear una nueva y cargar las predeterminadas |

Además:

- **Rutas protegidas:** sin sesión no se puede entrar a ninguna página salvo login y registro.
- **Responsive:** en pantallas de menos de 992 px el menú lateral se esconde y se abre con el botón ☰.
- **Componentes reutilizables:** `Loading` (indicador de carga) y `Button` (botón con estado de carga).

---

## 5. Datos reales y datos simulados

Para que se vea claramente qué viene de la API, **los datos simulados llevan la etiqueta "Datos simulados"** en pantalla.

| Sección | Origen | Fuente |
|---------|--------|--------|
| Registro, login y perfil | **Real** | API Flask |
| Oficinas | **Real** | API Flask (`/centers`) |
| Citas | **Real** | API Flask (`/date/...`) |
| Saldo, ingresos y gastos | Simulado | `src/data/mockData.js` |
| Transacciones | Simulado | `src/data/mockData.js` |
| Cuentas | Simulado | `src/data/mockData.js` |
| Tarjetas | Simulado | `src/data/mockData.js` |

La API no tiene endpoints de cuentas, tarjetas ni movimientos, por eso esas secciones usan datos simulados. No se ha inventado ningún endpoint.

`src/data/defaultOffices.js` **no son datos simulados**: es la lista inicial de oficinas que se envía a la API con `POST /centers`. Una vez cargadas, son oficinas reales guardadas en MongoDB.

---

## 6. Endpoints de la API utilizados

Se usan **los 10 endpoints** de la API:

| Método | Endpoint | Para qué | Dónde |
|--------|----------|----------|-------|
| POST | `/register` | Crear cliente | `Register.jsx` |
| POST | `/login` | Iniciar sesión y obtener el token | `Login.jsx` |
| GET | `/profile` | Datos del cliente | `Dashboard.jsx` |
| GET | `/centers` | Listar oficinas | `Offices.jsx`, `Appointments.jsx` |
| POST | `/centers` | Crear oficina | `Offices.jsx` |
| POST | `/date/create` | Reservar cita | `Appointments.jsx` |
| GET | `/dates` | Todas las citas del banco | `Dashboard.jsx` |
| GET | `/date/getByUser` | Mis citas | `Dashboard.jsx`, `Appointments.jsx` |
| POST | `/date/getByDay` | Horas ocupadas de un día | `Appointments.jsx` |
| POST | `/date/delete` | Cancelar cita (borrado lógico, `cancel = 1`) | `Appointments.jsx` |

Documentación completa de cada endpoint en [`docs/api/endpoints.md`](docs/api/endpoints.md).

---

## 7. Estructura del proyecto

```text
MADBANK/
├── api/                      API Flask (copia de api-citas-flask)
├── docs/                     Documentación
├── public/
├── src/
│   ├── components/
│   │   ├── common/           Loading.jsx, Button.jsx
│   │   └── layout/           MainLayout.jsx, Navbar.jsx, Sidebar.jsx
│   ├── data/                 mockData.js (simulados), defaultOffices.js
│   ├── hooks/                useAppointments.js
│   ├── pages/                Una página por ruta
│   ├── services/             Llamadas a la API
│   │   ├── api.js            request() genérico: URL, token, errores
│   │   ├── clientService.js  registro, login, perfil, logout
│   │   ├── officeService.js  oficinas
│   │   └── appointmentService.js  citas
│   ├── styles/               SCSS: _variables, _global, _layout, _components, main
│   ├── utils/                dateUtils.js, formatMoney.js
│   ├── App.jsx               Rutas
│   └── main.jsx              Punto de entrada
├── index.html
├── package.json
└── vite.config.js
```

Cada carpeta tiene una responsabilidad:

- **pages** pinta y gestiona el estado de cada pantalla.
- **services** es lo único que habla con la API.
- **utils** contiene funciones puras de formato.
- **data** guarda los datos locales.
- **styles** contiene el aspecto visual.

---

## 8. Gestión de errores

Todos los errores pasan por `request()` en `src/services/api.js`:

| Situación | Qué hace la app |
|-----------|-----------------|
| La API está apagada | Alerta: "No se puede conectar con el servidor. ¿Está arrancada la API?" |
| Token caducado o no válido | Borra el token y redirige a `/login` |
| Error de la API (409, 422, 400...) | Alerta con el mensaje que devuelve la API (p. ej. "Ya existe un centro con ese nombre") |
| Campos obligatorios vacíos | El formulario no se envía (`required`) |

Mientras se espera a la API, los botones se desactivan y muestran un spinner, para que no se pueda enviar dos veces.

---

## 9. Documentación adicional

| Archivo | Contenido |
|---------|-----------|
| [`docs/api/instalacion.md`](docs/api/instalacion.md) | Instalación de la API y MongoDB paso a paso |
| [`docs/api/endpoints.md`](docs/api/endpoints.md) | Los 10 endpoints: parámetros, respuestas y errores |
| [`docs/api/testing.md`](docs/api/testing.md) | Pruebas de la API con Swagger |
| [`docs/pruebas.md`](docs/pruebas.md) | Lista de pruebas de la aplicación |
| [`docs/librerias.md`](docs/librerias.md) | Librerías usadas y para qué |
| [`docs/comandos.md`](docs/comandos.md) | Chuleta de comandos |

---

*Proyecto de Desarrollo Web en Entorno Cliente*
