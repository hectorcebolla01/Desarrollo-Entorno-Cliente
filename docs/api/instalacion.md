# Instalación y puesta en marcha de la API Flask

Este documento explica cómo instalar y arrancar, en Windows, la API de citas que usa MADBANK.
La API es la del repositorio oficial [andriufit/api-citas-flask](https://github.com/andriufit/api-citas-flask).

## 1. Requisitos

| Herramienta | Versión usada | Para qué |
|---|---|---|
| Python | 3.13.7 (mínimo 3.10) | Ejecutar la API Flask |
| pip | 26.x | Instalar las dependencias de Python |
| MongoDB Community Server | Instalado como servicio de Windows (puerto 27017) | Base de datos de la API |
| Node.js + npm | Node 24 / npm 11 | Ejecutar el frontend MADBANK (Vite + React) |

Comprobaciones rápidas en PowerShell:

```powershell
python --version
pip --version
Get-Service MongoDB      # Status debe ser "Running"
node --version
```

MongoDB se instaló con:

```powershell
winget install -e --id MongoDB.Server --accept-package-agreements --accept-source-agreements
```

(o con el instalador `.msi` de mongodb.com, opción "Install MongoD as a Service").

## 2. Estructura

La API está copiada dentro del proyecto, en la carpeta `api/`, **sin su carpeta `.git`** (así forma parte
del repositorio de MADBANK y no es un repositorio dentro de otro). Su código **no se ha modificado**.

```text
MADBANK/
├── api/                      ← API Flask (copia del repo oficial)
│   ├── application.py        ← punto de entrada
│   ├── config.py             ← configuración (lee variables de entorno)
│   ├── requirements.txt      ← dependencias de Python
│   ├── migrations/
│   │   └── 001_init_clinica.py   ← crea colecciones, índices y datos iniciales
│   ├── app/
│   │   ├── __init__.py       ← crea la app: CORS, JWT, Swagger y blueprints
│   │   ├── utils/db.py       ← conexión a MongoDB
│   │   └── blueprints/       ← rutas: auth, usuarios, centros, citas
│   ├── Dockerfile, docker-compose.yml, nginx.conf   ← despliegue con Docker (no usado)
│   └── venv/                 ← entorno virtual (ignorado por git)
├── docs/api/                 ← esta documentación
└── src/                      ← frontend React
```

En el `.gitignore` de la raíz se añadieron `api/venv/`, `__pycache__/`, `*.pyc` y `.env`.

## 3. Instalación (solo la primera vez)

Desde PowerShell:

```powershell
cd C:\MADBANK\api

# 1. Crear el entorno virtual (un Python "privado" para la API)
python -m venv venv

# 2. Activarlo
.\venv\Scripts\Activate.ps1
```

Si PowerShell bloquea la activación ("la ejecución de scripts está deshabilitada"), permitirla solo para el usuario actual:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Con el venv activado (el prompt empieza por `(venv)`):

```powershell
# 3. Instalar las dependencias
pip install -r requirements.txt

# 4. Indicar dónde está MongoDB (solo para esta ventana de PowerShell)
$env:MONGODB_URI = "mongodb://localhost:27017/"

# 5. Migración inicial
python migrations/001_init_clinica.py
```

La migración:
- Crea las colecciones `usuarios`, `centros` y `citas` en la base de datos `Clinica`.
- Crea índices: `username` único y una cita activa única por día + hora + centro.
- Inserta 2 centros de ejemplo y el usuario `admin` / `admin123`.

Se puede ejecutar más veces: no duplica datos.

## 4. Arrancar la API (cada vez)

```powershell
cd C:\MADBANK\api
.\venv\Scripts\Activate.ps1
$env:MONGODB_URI = "mongodb://localhost:27017/"
python application.py
```

La API queda escuchando en **http://localhost:5000**.

Comprobación: abrir **http://localhost:5000/apidocs/** en el navegador (documentación Swagger).

Para pararla: `Ctrl + C` en esa ventana.

### ¿Por qué `localhost` y no `mongodb`?

En `config.py` la dirección por defecto es `mongodb://mongodb:27017/`. `mongodb` es el nombre del contenedor
de MongoDB dentro de la red de Docker. Como aquí no usamos Docker, MongoDB está instalado en el propio PC,
así que se cambia la dirección mediante la variable de entorno `MONGODB_URI` (sin tocar el código: `config.py`
usa `os.environ.get("MONGODB_URI", ...)`).

### ¿Por qué el puerto 5000 y no el 5001?

El `readme.md` del repositorio habla del puerto 5001 porque con Docker la API va detrás de Nginx (proxy) en
ese puerto. Sin Docker, `python application.py` arranca el servidor de desarrollo de Flask, que usa por
defecto el puerto **5000**.

## 5. Arrancar el frontend en paralelo

En **otra** ventana de PowerShell (la de la API debe seguir abierta):

```powershell
cd C:\MADBANK
npm install      # solo la primera vez
npm run dev
```

El frontend se abre en http://localhost:5173 y hace las peticiones a la API en http://localhost:5000.
La API tiene CORS activado (`flask-cors`), por lo que acepta peticiones desde el puerto 5173.
