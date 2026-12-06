# Endpoints de la API

Documentación basada en el código de `api/app/blueprints/` y en las pruebas realizadas (ver `testing.md`).

URL base en local: **`http://localhost:5000`**

## 1. Entidades y su equivalencia en MADBANK

La API original es de una clínica. MADBANK la reutiliza sin modificarla; solo cambia la presentación.

| Colección (MongoDB) | En la API | En MADBANK | Campos |
|---|---|---|---|
| `usuarios` | Paciente / usuario | Cliente | `username`, `password` (hash bcrypt), `name`, `lastname`, `email`, `phone`, `date` (nacimiento) |
| `centros` | Centro médico | Oficina | `name` (único), `address`, `phone` (opcional) |
| `citas` | Cita médica | Cita bancaria | `username`, `day`, `hour`, `center`, `cancel` (0/1), `created_at` |

La API no tiene una entidad de médicos o asesores: una cita relaciona a un **usuario** con un **centro** en una fecha y hora.
Las citas hacen referencia al centro por su **nombre** (no por un id).

## 2. Autenticación (JWT)

- `POST /login` devuelve un `access_token` (JSON Web Token).
- Todos los endpoints salvo `/login` y `/register` lo exigen en la cabecera:

  ```http
  Authorization: Bearer <access_token>
  ```

- El token identifica al usuario (`identity = username`), por eso `/profile`, `/date/getByUser`, `/date/create`
  y `/date/delete` no reciben el usuario en el body: lo sacan del token.
- **Caducidad: 15 minutos** (valor por defecto de Flask-JWT-Extended; `config.py` no lo cambia). Después la API responde 401
  y hay que volver a hacer login.
- Los errores de token los genera Flask-JWT-Extended y usan la clave **`msg`** (el resto de errores de la API usan `error`):
  - Sin cabecera → `401 {"msg": "Missing Authorization Header"}`
  - Token mal formado → `422 {"msg": "Invalid header string: ..."}`
  - Token caducado → `401 {"msg": "Token has expired"}`

## 3. Métodos HTTP utilizados

La API solo define rutas **GET** y **POST**; `PUT`, `PATCH` y `DELETE` devuelven `405 Method Not Allowed`.
Operaciones que en una API REST "pura" serían `DELETE` (cancelar cita) o `GET` con filtro (citas de un día)
se implementan con **POST** y body JSON. Esto está permitido por la *nota técnica sobre compatibilidad HTTP*
del enunciado, y MADBANK respeta los métodos reales del backend (no se inventan endpoints ni métodos).

| | Endpoints | Total |
|---|---|---|
| Sin body (GET) | `/profile`, `/centers`, `/dates`, `/date/getByUser` | 4 |
| Con body (POST) | `/register`, `/login`, `/centers`, `/date/create`, `/date/getByDay`, `/date/delete` | 6 |
| **Total** | | **10** |

Todas las respuestas son JSON. Los bodies deben enviarse con `Content-Type: application/json`;
si el body falta o no es JSON válido la API responde `400 {"error": "JSON requerido"}`.

---

## 4. Endpoints

### 4.1 `POST /register` — Registrar usuario (cliente)

- **Token:** no
- **Body:**

| Campo | Tipo | Obligatorio | Notas |
|---|---|---|---|
| `username` | string | sí | Único |
| `password` | string | sí | Se guarda cifrada con bcrypt |
| `name`, `lastname`, `email`, `phone` | string | no | |
| `date` | string | no | Fecha de nacimiento `DD/MM/YYYY` |

- **Ejemplo:**

```json
{
  "username": "cliente1", "password": "cliente123",
  "name": "Cliente", "lastname": "Uno", "email": "cliente1@madbank.test",
  "phone": "600000001", "date": "15/03/1995"
}
```

- **Respuesta 201:** `{"msg": "Usuario creado correctamente"}`

| Código | Cuándo | Respuesta |
|---|---|---|
| 201 | Creado | `{"msg": "Usuario creado correctamente"}` |
| 400 | Sin JSON | `{"error": "JSON requerido"}` |
| 400 | `date` con otro formato | `{"error": "Formato de fecha inválido. Usar DD/MM/YYYY"}` |
| 409 | `username` ya existe | `{"error": "El nombre de usuario ya existe"}` |
| 422 | Falta `username` o `password` | `{"error": "username y password son requeridos"}` |

### 4.2 `POST /login` — Iniciar sesión

- **Token:** no
- **Body:** `{"username": "admin", "password": "admin123"}`
- **Respuesta 200:** `{"access_token": "eyJhbGciOiJIUzI1NiIs..."}`

| Código | Cuándo | Respuesta |
|---|---|---|
| 200 | Credenciales correctas | `{"access_token": "..."}` |
| 400 | Sin JSON | `{"error": "JSON requerido"}` |
| 401 | Usuario o contraseña incorrectos o vacíos | `{"error": "Credenciales incorrectas"}` |

### 4.3 `GET /profile` — Perfil del usuario autenticado

- **Token:** sí
- **Body:** no
- **Respuesta 200** (nunca incluye la contraseña ni el `_id`):

```json
{"username": "cliente1", "name": "Cliente", "lastname": "Uno",
 "email": "cliente1@madbank.test", "phone": "600000001", "date": "15/03/1995"}
```

| Código | Cuándo | Respuesta |
|---|---|---|
| 200 | OK | Datos del usuario |
| 401 / 422 | Sin token / token inválido | `{"msg": "..."}` |
| 404 | El usuario del token ya no existe | `{"error": "Usuario no encontrado"}` |

### 4.4 `GET /centers` — Listar centros (oficinas)

- **Token:** sí
- **Body:** no
- **Respuesta 200:**

```json
[
  {"name": "Centro de Salud Madrid Norte", "address": "Calle de la Salud, 123, Madrid"},
  {"name": "Centro Médico Madrid Sur", "address": "Avenida de la Medicina, 456, Madrid"},
  {"name": "Oficina MADBANK Centro", "address": "Calle Gran Vía, 1, Madrid", "phone": "910000000"}
]
```

`phone` solo aparece si el centro lo tiene.

| Código | Cuándo | Respuesta |
|---|---|---|
| 200 | OK | Array de centros |
| 401 / 422 | Sin token / token inválido | `{"msg": "..."}` |

### 4.5 `POST /centers` — Crear centro (oficina)

- **Token:** sí
- **Body:** `name` y `address` obligatorios, `phone` opcional.

```json
{"name": "Oficina MADBANK Centro", "address": "Calle Gran Vía, 1, Madrid", "phone": "910000000"}
```

| Código | Cuándo | Respuesta |
|---|---|---|
| 201 | Creado | `{"msg": "Centro creado correctamente"}` |
| 400 | Sin JSON | `{"error": "JSON requerido"}` |
| 409 | Ya existe un centro con ese `name` | `{"error": "Ya existe un centro con ese nombre"}` |
| 422 | Falta `name` o `address` | `{"error": "name y address son requeridos"}` |

### 4.6 `POST /date/create` — Crear cita

- **Token:** sí (la cita se asigna al usuario del token)
- **Body:**

| Campo | Formato | Notas |
|---|---|---|
| `center` | string | Nombre exacto de un centro existente |
| `date` | `DD/MM/YYYY HH:00:00` | Solo horas en punto (minutos y segundos `00`) |

```json
{"center": "Oficina MADBANK Centro", "date": "15/01/2027 10:00:00"}
```

| Código | Cuándo | Respuesta |
|---|---|---|
| 201 | Creada | `{"msg": "Cita creada correctamente"}` |
| 400 | Sin JSON | `{"error": "JSON requerido"}` |
| 400 | El centro no existe | `{"error": "Centro no encontrado"}` |
| 400 | Fecha con otro formato o minutos ≠ 00 | `{"error": "Formato de fecha inválido. Usar DD/MM/YYYY HH:00:00"}` |
| 409 | Ya hay una cita activa en ese centro, día y hora (de cualquier usuario) | `{"error": "La franja horaria ya está ocupada en ese centro"}` |
| 422 | Falta `center` o `date` | `{"error": "center y date son requeridos"}` |

No comprueba que la fecha sea futura.

### 4.7 `GET /dates` — Todas las citas activas

- **Token:** sí
- **Body:** no
- **Respuesta 200** (de todos los usuarios, sin las canceladas, ordenadas por fecha):

```json
[{"username": "cliente1", "center": "Oficina MADBANK Centro", "date": "15/01/2027 10:00:00",
  "cancel": 0, "created_at": "06/12/2026 21:03:44"}]
```

| Código | Cuándo |
|---|---|
| 200 | OK (array, puede estar vacío) |
| 401 / 422 | Sin token / token inválido |

### 4.8 `GET /date/getByUser` — Citas del usuario autenticado

- **Token:** sí
- **Body:** no
- **Respuesta 200:** mismo formato que `/dates`, pero solo las citas activas del usuario del token.

| Código | Cuándo |
|---|---|
| 200 | OK (array, puede estar vacío) |
| 401 / 422 | Sin token / token inválido |

### 4.9 `POST /date/getByDay` — Citas activas de un día

- **Token:** sí
- **Body:** `{"day": "15/01/2027"}` (formato `DD/MM/YYYY`)
- **Respuesta 200:** mismo formato que `/dates`, filtrado por día (de todos los usuarios y centros).

| Código | Cuándo | Respuesta |
|---|---|---|
| 200 | OK | Array de citas |
| 400 | Sin JSON o body vacío `{}` | `{"error": "JSON requerido"}` |
| 400 | `day` vacío | `{"error": "El parámetro day es requerido"}` |
| 400 | Formato distinto de `DD/MM/YYYY` | `{"error": "Formato de fecha inválido. Usar DD/MM/YYYY"}` |

### 4.10 `POST /date/delete` — Cancelar cita

- **Token:** sí (solo el usuario que creó la cita puede cancelarla)
- **Body:** `{"center": "Oficina MADBANK Centro", "date": "15/01/2027 10:00:00"}`
- **Borrado lógico:** no elimina el documento, pone `cancel = 1`. Las citas canceladas ya no aparecen en los listados
  y la franja vuelve a quedar libre.

| Código | Cuándo | Respuesta |
|---|---|---|
| 200 | Cancelada | `{"msg": "Cita cancelada correctamente"}` |
| 400 | Sin JSON | `{"error": "JSON requerido"}` |
| 400 | Formato de fecha inválido | `{"error": "Formato de fecha inválido. Usar DD/MM/YYYY HH:00:00"}` |
| 401 | La cita es de otro usuario | `{"error": "No autorizado para cancelar esta cita"}` |
| 404 | No existe cita activa con ese centro y fecha | `{"error": "Cita no encontrada"}` |
| 422 | Falta `center` o `date` | `{"error": "center y date son requeridos"}` |

### Otros

- `GET /apidocs/` → documentación Swagger interactiva (200).
- CORS activo para cualquier origen: con `Origin: http://localhost:5173` responde
  `Access-Control-Allow-Origin: http://localhost:5173`, y el *preflight* `OPTIONS` acepta las cabeceras
  `Authorization` y `Content-Type`.

---

## 5. Diferencias entre Swagger y el comportamiento real

1. **`POST /date/delete` con cita inexistente:** Swagger documenta `400`, el código devuelve **`404`** `{"error": "Cita no encontrada"}`.
2. **Campo `cancel` en las citas:** `/dates`, `/date/getByUser` y `/date/getByDay` devuelven `"cancel": 0`, que Swagger no documenta.
   La cancelación es un borrado lógico (`cancel = 1`).
3. **`POST /date/getByDay` con body `{}`:** devuelve `400 "JSON requerido"` en lugar de `"El parámetro day es requerido"`,
   porque Python considera vacío (`falsy`) un diccionario vacío.
4. **Errores de autenticación:** los genera Flask-JWT-Extended con la clave `msg` (`401` sin token o token caducado, `422` token mal formado),
   mientras que el resto de errores usan la clave `error`. Swagger no documenta estos casos.
5. **Caducidad del token:** 15 minutos (valor por defecto), no indicado en Swagger.
6. **Formatos de fecha distintos** según el endpoint (ver la sección siguiente).

## 6. Formatos de fecha

| Dónde | Formato | Ejemplo |
|---|---|---|
| `POST /register` → `date` (nacimiento) | `DD/MM/YYYY` | `15/03/1995` |
| `POST /date/create` y `/date/delete` → `date` | `DD/MM/YYYY HH:00:00` | `15/01/2027 10:00:00` |
| `POST /date/getByDay` → `day` | `DD/MM/YYYY` | `15/01/2027` |
| Respuestas de citas → `date` | `DD/MM/YYYY HH:00:00` | `15/01/2027 10:00:00` |
| Respuestas de citas → `created_at` | `DD/MM/YYYY HH:MM:SS` | `06/12/2026 21:03:44` |

En el frontend se usará **date-fns** para convertir entre estos textos y objetos `Date`
(p. ej. `format(fecha, 'dd/MM/yyyy HH:00:00')` y `parse(texto, 'dd/MM/yyyy HH:mm:ss', new Date())`).
