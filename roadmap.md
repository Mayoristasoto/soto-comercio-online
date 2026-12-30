# Roadmap

## Recuperación de contraseña
- [x] Corregir destino del correo y abrir formulario público, incluyendo enlaces anteriores.
- [x] Probar formulario, validaciones y enlaces vencidos en el navegador con respuestas simuladas; 10 pruebas automáticas correctas, sin cambiar cuentas reales.
- [ ] Comprobar un correo real después de publicar: requiere abrir el enlace recibido por el usuario.

## Horario 2: copias y migración de la semana actual
- [x] Copiar o mover un turno a otra persona lleva solo el horario; el puesto es el propio del destino (copia, mover, varios a la vez, panel de disponibles).
- [x] Corregir los turnos ya copiados a Victor Emanuel Ibañez con puesto equivocado (3 turnos, ahora Auxiliar Depósito).
- [x] Cargar en la semana actual (16/11–22/11/2026) los horarios del sistema anterior, en borrador (6 sucursales, 125 turnos).
- [x] Sábado 21/11 ajustado según fichadas de los últimos 4 sábados (6 cambios, resto igual).
- [ ] Ver la grilla con sesión real: Supabase externo no permite iniciar sesión desde acá.

## Horario 2 más liviano + demo desde fichadas
- [x] Resumen, sucursales y "Cobertura y advertencias" plegables, recordados en el navegador; botón para desplegar/plegar todas.
- [x] Semanas 2/11 y 9/11 en borrador con 132 turnos armados desde fichadas reales (sin publicar).
- [ ] Ver la pantalla con sesión real: Supabase externo no permite restaurar la sesión.

## Extender turno a días consecutivos
- [x] Agregar flechas al abrir un turno para abarcar hasta tres días en la misma semana.
- [x] Guardar sin reemplazar otros turnos, validando ausencias, puestos y superposiciones; 26 pruebas correctas y compilación sin errores.
- [x] Flechas ‹ › y etiqueta "Extender" al pasar el mouse sobre un turno: extiende un día con un clic usando la misma extensión validada; 43 pruebas y compilación correctas.
- [ ] Verificar guardado integrado con sesión real (flechas del editor, hover y arrastre): Supabase externo no permite restaurar una sesión autenticada.

## Quitar turnos importados aprobados
- [x] Habilitar eliminación confirmada para RRHH mediante nueva versión en borrador, conservando la aprobación original.
- [x] Verificar reglas con 19 pruebas, permisos de la función y compilación correcta.
- [ ] Verificar eliminación integrada con sesión real: Supabase externo redirige a /auth; no se eliminaron registros durante las pruebas.

## Arrastrar turnos en Horario 2
- [x] Mover turnos entre días y empleados de una sucursal, conservando horario y descanso.
- [x] Mantener permisos y estados editables; 14 pruebas de lógica y arrastre visual aislado verificados, compilación correcta.
- [ ] Verificar guardado integrado con sesión real: Supabase externo no permite restaurar una sesión autenticada.

## Exportación visual diaria de descansos
- [x] Incorporar línea de tiempo por empleado del día y sucursal seleccionados.
- [x] Exportar PDF del día y PDF del período, organizado día por día, con franjas y nombres superpuestos.
- [x] Verificar ambos botones de descarga y PDFs con datos reales en aislamiento; corregir días vacíos y revisar línea de tiempo y primeras páginas.
- [ ] Verificar desde sesión integrada: acceso externo redirige a /auth; las descargas se probaron por separado.

## Densidad y superposición de descansos — octubre 2026
- [x] Agregar mapa diario por sucursal, franjas exactas y empleados superpuestos en Fichero.
- [x] Incluir resumen diario, mapa y superposiciones en Excel/PDF y entregar reporte de José Martí del 01/10 al 23/10, día final parcial.
- [x] Probar coincidencias, límites horarios y cruce de medianoche (10 pruebas); verificar mapa con datos reales en aislamiento y archivos (7 páginas PDF, 48 fórmulas sin errores).
- [ ] Verificar consulta y descarga integradas con sesión real: Supabase externo; la navegación real redirige a /auth. El mapa se probó por separado, no reemplaza esta verificación.

## Reporte de descansos — José Martí
- [x] Agregar sección Descansos en Fichero con fechas, sucursal y exportación Excel/PDF.
- [x] Entregar reporte de José Martí del 01/09 al 23/10/2026, sin modificar incidencias.
- [x] Verificar cálculos y archivos: 5 pruebas, 14 páginas PDF revisadas, Excel recalculado sin errores.
- [ ] Verificar consulta y descargas desde una sesión real: Supabase externo no permite restaurar una sesión; el navegador redirige a iniciar sesión.

## Informe de horarios asignados y observados — 23/10/2026
- [x] Exportar nómina completa y horarios vigentes a Excel.
- [x] Comparar fichadas de septiembre y octubre por día de semana, con excepciones e historial.
- [x] Entregar informe PDF revisado, sin modificar horarios ni incidencias.

## Recorrido de Salón (V2)
- [x] Fotos por criterio usando el bucket existente de Checklist, en carpeta separada.
- [x] Línea de tiempo compartida con usuario, fecha y cambios.
- [x] Checklist, Góndolas original y controles anteriores intactos.

## Reclutamiento — Entrevistas (MVP)
- [x] Base de datos: puestos, candidatos, disponibilidad, horarios, entrevistas e invitaciones con reserva atómica.
- [x] RRHH > Entrevistas con Agenda, Disponibilidad, Candidatos e Invitaciones.
- [x] Invitación con enlace único + mensaje de WhatsApp copiable.
- [x] Página pública móvil de autoreserva sin login.
- [x] Cancelar / marcar realizada / no asistió, liberando el horario.
- [ ] Etapas siguientes: formulario público "Trabajá con nosotros", carga de CV, preguntas de preselección, scoring/ranking y envío automático por WhatsApp.

## Control de insumos
- [x] Sucursales limitadas a Olazar 26, Juan B. Justo y José Martí.
- [x] Cierre de control: una vez cerrado no se edita; se abre un control nuevo.
- [x] Reabrir un control cerrado: solo admin_rrhh.

## Reorganización del sistema
- [x] Menú en 7 grupos, roles normalizados y Recorrido de Salón agregado.
- [x] Juego base de accesos por rol + botón "Aplicar juego base" en la matriz.
- [x] Pantallas clave (Vacaciones, Solicitudes, Fichero) respetan la vista simulada "Ver como".
- [x] Eliminada la lista de menú vieja (sidebar_links) y su editor.

## Plan: Ver como completo + Indicadores + Alertas (2026-09-22)
- [x] Vista simulada aplicada en todas las pantallas que bloquean por rol (Nómina, Admin, Stats, Controles, Rentabilidad, Fichaje, Ranking, Historial/Incidencias, Home, Panel Encargado, Góndolas V2)
- [x] Tablero de indicadores `/rrhh/indicadores` (solo admin_rrhh): ausentismo, tardíos, pausas, horas, extras, facturación, personal, vacaciones pendientes; filtro mes + sucursal; tarjetas enlazan al detalle
- [x] Alertas RRHH: tabla `alertas_rrhh` (RLS admin), generador idempotente por clave, campanita en encabezado con contador, marcar leídas, realtime habilitado
- [x] Kiosco modo prueba para admin_rrhh sin reconocimiento facial (desde dashboard)
- [ ] Banco de horas: UI RRHH (saldos, ajustes manuales, reglas) — pendiente definir reglas
- [x] Horario 2: selección múltiple de turnos (Ctrl+clic) y arrastre conjunto estilo Excel vía prepararMovimientoMultiple; pendiente verificar guardado con sesión real.

## Panel de Encargado 2: equipo visible y vista por sucursal
- [x] RRHH elige qué empleados ve cada encargado, de cualquier sucursal ("Qué ve cada encargado"); sin configurar, ve su sucursal.
- [x] RRHH puede ver el panel como un encargado.
- [x] Planificación separada por sucursal (por día y por persona).
- [x] Quien está de vacaciones o licencia sale de la columna y queda como nota "No trabajan" abajo, avisando si tenía turno.
- [x] "Ajustar horarios" usa el mismo equipo; el encargado puede pedir cambios para esa gente.
- [ ] Verificar con sesión real de un encargado: Supabase externo no permite iniciar sesión desde acá.

- [x] Panel de Encargado 2: en la planificación semanal, función para que el encargado agregue personal para el domingo (pendiente de definir con el usuario)

## Notificaciones de solicitudes
- [x] Aviso a RRHH en la campanita y por Telegram cuando un empleado pide adelanto, vacaciones, permisos, licencias, elementos o cambios de horario.
- [ ] Sumar avisos por mail, WhatsApp y Discord (el usuario lo pidió para más adelante).

## Portal del empleado
- [x] Cartelera de novedades en el inicio, administrable desde Configuración → Cartelera de empleados.
- [x] Secciones: Inicio, Mis solicitudes (vacaciones, adelanto/permiso, uniforme), Mi puesto y reglamento, Capacitaciones, Recibos.
- [ ] Probar con una cuenta real de empleado (acá no se puede iniciar sesión).

## Confirmación del personal del domingo
- [x] RRHH configura día/hora límite, horarios habilitados (generales y por domingo) y umbral de domingos seguidos.
- [x] Panel del encargado: historial de domingos por persona, aviso de descanso, motivo de no convocados y confirmación con plazo; 9 pruebas de reglas.
- [ ] Ver el flujo con sesión real de encargado y de RRHH: Supabase externo no permite iniciar sesión desde acá.
- [ ] Los turnos del domingo todavía no alimentan kiosco ni tardanzas.

## Martí tarde y propuesta de banco de horas
- [x] Crear nuevos turnos 12:00–20:00 con 40 minutos de descanso, preservando días y excepciones existentes.
- [x] Asignar nuevos turnos desde 21/12/2026 a Conforti, Espina, Palma y Lamas; verificar las cuatro asignaciones y los dos horarios originales de Vera.
- [x] Horario 2 de José Martí publicado con 12:00–20:00 (semanas 21/12 y 28/12, versión 2) para Conforti, Espina, Lamas y Palma; publicación directa a pedido de Gonzalo, asentada en el historial.
- [x] Revisar LCT actualizada, arts. 197, 197 bis, 198 y 201, y entregar propuesta de banco por minutos completos; sin activar ni sustituir pagos de extras.
- [x] Incidencias del 21/12 recalculadas: anuladas (no borradas) las tardanzas y cruces rojas de Conforti, Espina, Lamas, Palma y Díaz; Díaz pasa a 10:00–18:00 desde el 21/12 (turno fijo y Horario 2 de Administración publicados).

## Acceso de Andrés Voikli
- [x] Confirmar cuenta y alcance: Checklist y Recorrido en todas las sucursales, sin administrador RRHH.
- [x] Guardar los dos permisos personales y proteger controles, hallazgos y fotos por su alcance.
- [x] Probar Checklist y Recorrido en navegador con sesión simulada, permiso de fotos y bloqueo de Administración; verificar los dos permisos guardados y ningún rol admin.
- [x] Corregir hallazgo de revisión: los permisos recién cargados habilitan también las rutas y detalles para perfil empleado; 6 pruebas y navegación simulada correctas, Administración bloqueada.
- [x] Recorrido: solo RRHH ve eliminar, Góndolas, Criterios y Editor (sin permiso, eliminar borraba los hallazgos y dejaba el recorrido).
- [ ] Publicar: el sitio en vivo es del 21/12 14:58, anterior a los permisos personales; por eso Andrés vuelve al panel.
- [x] Andrés elige a cualquier empleado activo (nombre, apellido, sucursal) en Recorrido y Checklist; confirmado por Gonzalo.
- [x] Panel de Encargado: mostrar solo las tarjetas que el usuario puede abrir, para que ninguna lo devuelva al panel.
- [ ] Confirmar ingreso y guardado reales con Andrés después de publicar; requiere su sesión y contraseña.
