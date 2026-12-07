# Comandos de MADBANK (chuleta del día a día)

La explicación completa de la instalación está en [api/instalacion.md](api/instalacion.md).

Hacen falta **dos ventanas de PowerShell abiertas a la vez**: una para la API y otra para el frontend.
MongoDB arranca solo con Windows (es un servicio): no hay que encenderlo.

## 1. Arrancar la API (terminal 1) → http://localhost:5000

```powershell
cd C:\MADBANK\api
.\venv\Scripts\Activate.ps1
$env:MONGODB_URI = "mongodb://localhost:27017/"
python application.py
```

| Comando | Qué hace |
|---|---|
| `cd C:\MADBANK\api` | Entra en la carpeta de la API |
| `.\venv\Scripts\Activate.ps1` | Activa el entorno virtual (el prompt empieza por `(venv)`) |
| `$env:MONGODB_URI = "..."` | Indica dónde está MongoDB. Solo dura mientras la ventana esté abierta: ponerlo siempre |
| `python application.py` | Arranca el servidor. Debe salir `Running on http://127.0.0.1:5000` |

- Comprobar: http://localhost:5000/apidocs/ (Swagger). La raíz `/` da 404 "Not Found" y es normal.
- Dejar la ventana abierta: es el servidor, y ahí se ve cada petición que llega (p. ej. `"GET /centers HTTP/1.1" 200`).
- Apagar: `Ctrl + C`.

## 2. Arrancar el frontend (terminal 2) → http://localhost:5173

```powershell
cd C:\MADBANK
npm run dev
```

| Comando | Qué hace |
|---|---|
| `cd C:\MADBANK` | Entra en la carpeta del proyecto |
| `npm run dev` | Arranca Vite. Abrir la URL que muestra (http://localhost:5173). Apagar con `Ctrl + C` |

## 3. Comprobaciones

| Comando | Qué hace |
|---|---|
| `Get-Service MongoDB` | Comprueba que MongoDB está en `Running` |
| `npm run lint` | Revisa el código con oxlint (imports sin usar, errores comunes) |
| `npm run build` | Comprueba que el proyecto compila sin errores |
| `netstat -ano \| findstr :5000` | Muestra si algo está usando el puerto 5000 |

## 4. Errores típicos

| Error | Causa y solución |
|---|---|
| `No module named flask` | El venv no está activado → `.\venv\Scripts\Activate.ps1` |
| `la ejecución de scripts está deshabilitada` | Windows bloquea el script de activación → `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` (una sola vez) |
| Las peticiones tardan y dan error 500 | Falta `$env:MONGODB_URI` (la API busca MongoDB en Docker) o MongoDB está parado |
| Puerto 5000 ocupado / `Address already in use` | Ya hay otra API arrancada en otra ventana → `netstat -ano \| findstr :5000` |
| `No se puede conectar con el servidor` en la app | La API está apagada (terminal 1) o la URL de `api.js` está mal |
| `Missing Authorization Header` | La petición se hizo sin token → hacer login |
| `Token has expired` | El token caduca a los 15 minutos → volver a hacer login |

## 5. Git

| Comando | Qué hace |
|---|---|
| `git status` | Muestra qué archivos han cambiado |
| `git add -A` | Prepara todos los cambios (nuevos, modificados y borrados) para el commit |
| `git commit -m "Fase N: ..."` | Guarda los cambios preparados con un mensaje |
| `git commit --amend --no-edit` | Añade los cambios preparados al último commit, sin cambiar su mensaje |
| `git log --oneline` | Muestra el historial de commits, uno por línea |

## 6. Primera instalación (o en otro PC)

Detalle paso a paso en [api/instalacion.md](api/instalacion.md).

| Comando | Dónde | Qué hace |
|---|---|---|
| `npm install` | `C:\MADBANK` | Instala las dependencias del frontend (`node_modules`) |
| `python -m venv venv` | `C:\MADBANK\api` | Crea el entorno virtual de Python |
| `pip install -r requirements.txt` | `C:\MADBANK\api` (venv activado) | Instala Flask y el resto de dependencias de la API |
| `python migrations/001_init_clinica.py` | `C:\MADBANK\api` (venv activado y `$env:MONGODB_URI` puesto) | Crea las colecciones, los índices, el usuario `admin` y 2 centros de ejemplo |

## Usuarios de prueba

| Usuario | Contraseña |
|---|---|
| `admin` | `admin123` |
| `cliente1` | `cliente123` |
