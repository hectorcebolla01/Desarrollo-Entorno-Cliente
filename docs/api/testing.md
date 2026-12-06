# Pruebas de la API

Pruebas realizadas el 06/12/2026 contra la API arrancada en local (`http://localhost:5000`, MongoDB local),
con un script de Python (`urllib`) que lanza cada petición y guarda el código HTTP y la respuesta.

Tokens usados: `T1` = token de `cliente1`, `TA` = token de `admin` (obtenidos con `POST /login`).

## Resultados

| # | Prueba | Método | Ruta | Body | Token | Esperado | Obtenido | OK |
|---|---|---|---|---|---|---|---|---|
| 1 | Registro correcto | POST | /register | `cliente1` / `cliente123` + name, lastname, email, phone, date `15/03/1995` | – | 201 | 201 | ✔ |
| 2 | Registro duplicado | POST | /register | igual que #1 | – | 409 | 409 | ✔ |
| 3 | Registro sin password | POST | /register | `{"username":"x"}` | – | 422 | 422 | ✔ |
| 4 | Registro con fecha mal | POST | /register | `date: "1995-03-15"` | – | 400 | 400 | ✔ |
| 5 | Registro sin JSON | POST | /register | (vacío) | – | 400 | 400 | ✔ |
| 6 | Login admin | POST | /login | `admin` / `admin123` | – | 200 + token | 200 + token | ✔ |
| 7 | Login cliente1 | POST | /login | `cliente1` / `cliente123` | – | 200 + token | 200 + token | ✔ |
| 8 | Login password incorrecta | POST | /login | `cliente1` / `mala` | – | 401 | 401 | ✔ |
| 9 | Perfil | GET | /profile | – | T1 | 200 | 200 (sin password) | ✔ |
| 10 | Perfil sin token | GET | /profile | – | – | 401 | 401 `msg` | ✔ |
| 11 | Perfil con token falso | GET | /profile | – | `abc.def.ghi` | 401/422 | 422 `msg` | ✔ |
| 12 | Listar centros | GET | /centers | – | T1 | 200 | 200 (2 centros iniciales) | ✔ |
| 13 | Listar centros sin token | GET | /centers | – | – | 401 | 401 | ✔ |
| 14 | Crear centro | POST | /centers | `Oficina MADBANK Centro`, `Calle Gran Vía, 1, Madrid`, `910000000` | T1 | 201 | 201 | ✔ |
| 15 | Crear centro duplicado | POST | /centers | igual que #14 | T1 | 409 | 409 | ✔ |
| 16 | Crear centro sin address | POST | /centers | `{"name":"Sin dirección"}` | T1 | 422 | 422 | ✔ |
| 17 | Crear cita | POST | /date/create | `Oficina MADBANK Centro`, `15/01/2027 10:00:00` | T1 | 201 | 201 | ✔ |
| 18 | Cita en franja ocupada (otro usuario) | POST | /date/create | igual que #17 | TA | 409 | 409 | ✔ |
| 19 | Cita en centro inexistente | POST | /date/create | `center: "No existe"` | T1 | 400 | 400 | ✔ |
| 20 | Cita con fecha mal | POST | /date/create | `date: "2027-01-15 10:00"` | T1 | 400 | 400 | ✔ |
| 21 | Cita sin date | POST | /date/create | solo `center` | T1 | 422 | 422 | ✔ |
| 22 | Cita con minutos ≠ 00 | POST | /date/create | `date: "15/01/2027 10:30:00"` | T1 | 400 | 400 | ✔ |
| 23 | Todas las citas | GET | /dates | – | T1 | 200 | 200 (1 cita) | ✔ |
| 24 | Todas las citas sin token | GET | /dates | – | – | 401 | 401 | ✔ |
| 25 | Citas de cliente1 | GET | /date/getByUser | – | T1 | 200 | 200 (1 cita) | ✔ |
| 26 | Citas de admin | GET | /date/getByUser | – | TA | 200 | 200 `[]` | ✔ |
| 27 | Citas de un día | POST | /date/getByDay | `{"day":"15/01/2027"}` | T1 | 200 | 200 (1 cita) | ✔ |
| 28 | Citas de un día, fecha mal | POST | /date/getByDay | `{"day":"2027-01-15"}` | T1 | 400 | 400 | ✔ |
| 29 | Citas de un día, body vacío | POST | /date/getByDay | `{}` | T1 | 400 | 400 "JSON requerido" | ✔ (*) |
| 30 | Cancelar cita de otro usuario | POST | /date/delete | igual que #17 | TA | 401 | 401 | ✔ |
| 31 | Cancelar cita propia | POST | /date/delete | igual que #17 | T1 | 200 | 200 | ✔ |
| 32 | Cancelar cita ya cancelada | POST | /date/delete | igual que #17 | T1 | 400 según Swagger | 404 | ✔ (*) |
| 33 | Cancelar sin date | POST | /date/delete | solo `center` | T1 | 422 | 422 | ✔ |
| 34 | Citas de cliente1 tras cancelar | GET | /date/getByUser | – | T1 | 200 `[]` | 200 `[]` | ✔ |
| 35 | Método no permitido | DELETE | /centers | – | T1 | 405 | 405 | ✔ |
| 36 | Método no permitido | PUT | /date/create | igual que #17 | T1 | 405 | 405 | ✔ |
| 37 | Swagger | GET | /apidocs/ | – | – | 200 | 200 | ✔ |
| 38 | CORS en petición normal | GET | /centers (`Origin: http://localhost:5173`) | – | T1 | cabecera ACAO | `Access-Control-Allow-Origin: http://localhost:5173` | ✔ |
| 39 | CORS preflight | OPTIONS | /date/create | – | – | 200 | 200, permite `authorization, content-type` | ✔ |

(*) Comportamiento distinto al documentado en Swagger; ver `endpoints.md`, sección 5.

**Resultado:** los 10 endpoints funcionan; todos los casos correctos y de error responden de forma coherente con el código.

## Datos que quedan en la base de datos `Clinica`

| Colección | Datos |
|---|---|
| `usuarios` | `admin` / `admin123` (creado por la migración) y `cliente1` / `cliente123` (prueba #1) |
| `centros` | `Centro de Salud Madrid Norte`, `Centro Médico Madrid Sur` (migración) y `Oficina MADBANK Centro` (prueba #14) |
| `citas` | 1 cita de `cliente1` en `Oficina MADBANK Centro` el `15/01/2027 10:00`, **cancelada** (`cancel = 1`) |

Estos usuarios son solo de prueba en local.
