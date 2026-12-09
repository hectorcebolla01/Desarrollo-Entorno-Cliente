# MADBANK · Pruebas de la aplicación (Fase 7)

Lista de comprobación manual del frontend. Las pruebas de la API por separado (con Swagger) están en [`docs/api/testing.md`](api/testing.md).

**Cómo usarla:** arranca MongoDB, la API (`python application.py`) y React (`npm run dev`). Haz cada prueba y marca la casilla cambiando `[ ]` por `[x]`. Si algo falla, apúntalo en la tabla del final.

- **Real** = el dato viene de la API Flask.
- **Simulado** = el dato viene de `src/data/mockData.js`.

---

## 0. Comprobaciones previas

- [ ] `npm run lint` termina sin errores ni avisos.
- [ ] `npm run build` compila sin errores.
- [ ] `http://localhost:5000/apidocs/` abre el Swagger de la API.
- [ ] `http://localhost:5173` abre la app.

## 1. Registro · `POST /register` (Real)

| # | Prueba | Resultado esperado | OK |
|---|--------|--------------------|----|
| 1.1 | Rellenar todos los campos con un usuario nuevo y pulsar "Crear cuenta" | Alerta de éxito y redirección a /login | [ ] |
| 1.2 | Repetir con el mismo usuario | Alerta de error: el usuario ya existe | [ ] |
| 1.3 | Dejar un campo obligatorio vacío | El navegador no deja enviar el formulario | [ ] |
| 1.4 | Mientras se envía | El botón muestra el spinner y "Creando cuenta..." | [ ] |
| 1.5 | Enlace "Inicia sesión" | Lleva a /login | [ ] |

## 2. Login y sesión · `POST /login` (Real)

| # | Prueba | Resultado esperado | OK |
|---|--------|--------------------|----|
| 2.1 | Usuario y contraseña correctos | Entra al Dashboard | [ ] |
| 2.2 | Contraseña incorrecta | Alerta de error y sigue en /login | [ ] |
| 2.3 | F12 → Application → Local Storage | Existe `madbank_token` | [ ] |
| 2.4 | Con sesión iniciada, ir a /login a mano | Redirige al Dashboard | [ ] |
| 2.5 | "Cerrar sesión" | Vuelve a /login y `madbank_token` desaparece | [ ] |
| 2.6 | Sin sesión, ir a `/appointments` a mano | Redirige a /login (ruta protegida) | [ ] |
| 2.7 | Esperar más de 15 min y recargar una página | El token caduca y lleva a /login | [ ] |

## 3. Dashboard · `GET /profile`, `GET /date/getByUser`, `GET /dates`

| # | Prueba | Resultado esperado | OK |
|---|--------|--------------------|----|
| 3.1 | Saludo "Hola, …" | Sale tu nombre (Real, /profile) | [ ] |
| 3.2 | Saldo, ingresos y gastos | Salen con la etiqueta "Datos simulados" | [ ] |
| 3.3 | Últimos movimientos | 5 movimientos, ingresos en verde y gastos en rojo (Simulado) | [ ] |
| 3.4 | Tus próximas citas | Hasta 3 citas tuyas, o "No tienes citas pendientes" (Real) | [ ] |
| 3.5 | Citas activas en todo MADBANK | Número total de citas (Real, /dates) | [ ] |
| 3.6 | Enlaces "Ver todos los movimientos" y "Gestionar mis citas" | Llevan a su página | [ ] |

## 4. Transacciones (Simulado)

| # | Prueba | Resultado esperado | OK |
|---|--------|--------------------|----|
| 4.1 | Abrir la página | Tabla con 10 movimientos y la etiqueta "Datos simulados" | [ ] |
| 4.2 | Escribir "metro" en el buscador | Solo sale "Abono metro" | [ ] |
| 4.3 | Filtro "Ingresos" | Solo importes en verde | [ ] |
| 4.4 | Filtro "Gastos" + categoría "Hogar" | Solo Alquiler y Recibo de la luz | [ ] |
| 4.5 | Búsqueda sin resultados | "No hay movimientos con esos filtros." | [ ] |

## 5. Cuentas y Tarjetas (Simulado)

| # | Prueba | Resultado esperado | OK |
|---|--------|--------------------|----|
| 5.1 | Cuentas | 3 cuentas con saldo en € e IBAN, y la etiqueta "Datos simulados" | [ ] |
| 5.2 | Tarjetas | 3 tarjetas azules con los 4 últimos dígitos | [ ] |
| 5.3 | Estado de las tarjetas | "Activa" en verde y "Bloqueada" en rojo | [ ] |

## 6. Oficinas · `GET /centers`, `POST /centers` (Real)

| # | Prueba | Resultado esperado | OK |
|---|--------|--------------------|----|
| 6.1 | Abrir con la base de datos vacía | Spinner "Cargando oficinas..." y luego el aviso "Faltan 4 oficinas predeterminadas" | [ ] |
| 6.2 | Pulsar "Cargar oficinas" | Alerta de éxito, salen las 4 oficinas y el aviso desaparece | [ ] |
| 6.3 | Crear una oficina con nombre y dirección | Alerta de éxito, aparece en la lista y el formulario se vacía | [ ] |
| 6.4 | Crear otra con el mismo nombre | Alerta de error 409: ya existe | [ ] |
| 6.5 | Pasar el ratón por una oficina | La tarjeta sube un poco | [ ] |

## 7. Citas bancarias · `POST /date/create`, `GET /date/getByUser`, `POST /date/getByDay`, `POST /date/delete` (Real)

| # | Prueba | Resultado esperado | OK |
|---|--------|--------------------|----|
| 7.1 | El selector de oficina | Muestra las oficinas de la API | [ ] |
| 7.2 | Reservar con oficina, día futuro y hora | Alerta de éxito y la cita aparece en "Mis citas" | [ ] |
| 7.3 | Reservar la misma oficina, día y hora otra vez | Alerta de error: franja ocupada | [ ] |
| 7.4 | Reservar sin elegir oficina | No deja enviar el formulario | [ ] |
| 7.5 | La fecha de la cita en "Mis citas" | En español, p. ej. "viernes, 12 de marzo de 2027 · 10:00" | [ ] |
| 7.6 | "Consultar horas ocupadas" con el día de la cita | Sale la hora y la oficina reservadas | [ ] |
| 7.7 | Consultar un día sin citas | "Ese día no hay ninguna hora ocupada." | [ ] |
| 7.8 | "Cancelar" una cita → Confirmar | Desaparece de "Mis citas" (en la base de datos queda con cancel=1) | [ ] |
| 7.9 | "Cancelar" → No | La cita sigue | [ ] |
| 7.10 | Reservar de nuevo la franja cancelada | Ahora sí deja reservarla | [ ] |

## 8. Navegación

- [ ] Cada enlace del menú lateral abre su página y se marca en azul.
- [ ] "Inicio" solo se marca en `/`, no en las demás páginas.
- [ ] El logo MADBANK lleva al Dashboard.
- [ ] Una ruta que no existe (p. ej. `/hola`) redirige a `/`.
- [ ] Los botones Atrás y Adelante del navegador funcionan.

## 9. Responsive (F12 → icono de móvil, 375 px)

- [ ] El menú lateral está escondido y sale el botón ☰.
- [ ] ☰ abre el menú con el fondo oscuro detrás.
- [ ] Tocar el fondo oscuro cierra el menú.
- [ ] Tocar un enlace cambia de página y cierra el menú.
- [ ] En la barra superior solo sale el icono de cerrar sesión, sin el texto.
- [ ] Las tarjetas del Dashboard, Cuentas y Tarjetas se ponen una debajo de otra.
- [ ] Los formularios de Citas y Oficinas se ven completos.
- [ ] A 1280 px el menú vuelve a estar fijo y no sale ☰.

## 10. Errores

| # | Prueba | Resultado esperado | OK |
|---|--------|--------------------|----|
| 10.1 | Parar la API y entrar en Oficinas | Alerta: "No se puede conectar con el servidor. ¿Está arrancada la API?" | [ ] |
| 10.2 | Parar la API e intentar hacer login | Misma alerta, sin pantalla en blanco | [ ] |
| 10.3 | Borrar `madbank_token` en Local Storage y recargar | Redirige a /login | [ ] |
| 10.4 | Poner un token falso en `madbank_token` y recargar | La API lo rechaza y lleva a /login | [ ] |
| 10.5 | Consola (F12) durante todas las pruebas | Sin errores en rojo | [ ] |

---

## Cobertura de endpoints (10 de 10)

| Endpoint | Dónde se usa | Prueba |
|----------|--------------|--------|
| `POST /register` | Register | 1.1 |
| `POST /login` | Login | 2.1 |
| `GET /profile` | Dashboard | 3.1 |
| `GET /centers` | Oficinas, Citas | 6.1, 7.1 |
| `POST /centers` | Oficinas | 6.2, 6.3 |
| `POST /date/create` | Citas | 7.2 |
| `GET /dates` | Dashboard | 3.5 |
| `GET /date/getByUser` | Dashboard, Citas | 3.4, 7.2 |
| `POST /date/getByDay` | Citas | 7.6 |
| `POST /date/delete` | Citas | 7.8 |

## Fallos encontrados

| # | Prueba | Qué pasa | ¿Arreglado? |
|---|--------|----------|-------------|
| | | | |

*Fecha de las pruebas:* ____ · *Probado en:* (navegador y sistema operativo)
