# Contexto del proyecto

## Objetivo

Aplicación móvil Expo/React Native para registrar gastos del día a día.
Actualmente permite introducir gastos, conservarlos localmente y consultar
separadamente los gastos pendientes y el histórico.

No hay backend ni servicios en la nube.

Este fichero debe actualizarse al realizar cambios relevantes.

## Stack

- Expo SDK 58 (`expo ^58.0.0`)
- Expo Router 58 (`expo-router ~58.1.1`)
- React 19.3 y React Native 0.88
- TypeScript estricto
- AsyncStorage para persistencia local
- Navegación mediante pestañas nativas (`expo-router/native-tabs`)

## Estructura relevante

- `src/app/_layout.tsx`: layout raíz. Envuelve las rutas con
  `GastosProvider` y define cuatro pestañas nativas con nombres abreviados.
- `src/app/index.tsx`: vista "Formulario". Contiene el formulario y muestra
  los últimos 5 gastos pendientes.
- `src/app/pendientes.tsx`: vista "Gastos Pendientes". Muestra todos los
  gastos con `exported === false`.
- `src/app/exportar.tsx`: vista "Exportar CSV". Genera, comparte y marca
  como exportados los gastos pendientes.
- `src/app/historico.tsx`: vista "Histórico gastos". Muestra todos los gastos
  con `exported === true`.
- `src/context/gastos-context.tsx`: estado compartido, carga y guardado de
  gastos, validación de datos almacenados y alta de nuevos gastos.
- `src/components/gasto-list.tsx`: lista reutilizable para presentar gastos,
  cabecera opcional y mensaje vacío.
- `src/components/date-field.tsx`: selector de fecha nativo para Android/iOS.
- `src/components/date-field.web.tsx`: alternativa de fecha para web.
- `src/utils/csv.ts`: generación y escape del contenido CSV.
- `app.json`: configuración Expo, Expo Router, orientación vertical,
  React Compiler y rutas tipadas.
- `AGENTS.md`: reglas específicas del proyecto y validaciones obligatorias.

## Modelo de datos

Cada gasto sigue este tipo:

```ts
type Gasto = {
  id: string;
  fecha: string;
  concepto: string;
  monto: number;
  exported: boolean;
};
```

- `id`: cadena generada con `Date.now().toString()`.
- `fecha`: texto introducido por el usuario, formato esperado `dd/mm/aaaa`.
- `concepto`: texto introducido por el usuario.
- `monto`: número positivo; el input admite coma o punto decimal.
- `exported`: booleano. Los gastos nuevos se crean siempre con `false`.

## Funcionalidades integradas

### Formulario

- Campos: concepto, monto y fecha.
- La fecha comienza con el día actual y se puede cambiar desde el calendario
  nativo.
- Valida que concepto y monto estén completos.
- Valida que el monto sea finito y mayor que cero.
- Añade el gasto al estado compartido y limpia el formulario.
- Muestra los últimos 5 gastos pendientes, ordenados del más reciente al
  más antiguo.
- Usa euros (`€`) como divisa.

### Gastos Pendientes

- Filtra todos los gastos con `exported === false`.
- Muestra la lista completa, no solo los últimos 5.

### Histórico gastos

- Filtra todos los gastos con `exported === true`.
- Muestra la lista completa.

### Exportar CSV

- Filtra los gastos con `exported === false`.
- Genera un archivo `.csv` en caché con cabecera
  `fecha,concepto,monto`.
- Escribe el archivo con codificación UTF-8 con BOM para conservar
  caracteres españoles en aplicaciones como Excel.
- Comparte el archivo mediante `expo-sharing` cuando está disponible.
- Marca los gastos exportados con `exported = true`.
- Guarda la lista actualizada en AsyncStorage.
- Deshabilita la acción si no hay gastos pendientes o si la carga inicial
  todavía no terminó.

### Persistencia

- Clave AsyncStorage:
  `@gastos-app-android/gastos`.
- Al montar `GastosProvider`, carga y parsea la lista.
- Solo reemplaza el estado si el JSON contiene un array válido de gastos.
- Guarda la lista cada vez que cambia.
- Espera a terminar la carga inicial antes de guardar, evitando sobrescribir
  datos guardados.
- Muestra errores de carga o guardado en las vistas Formulario y Exportar CSV.
- Los datos sobreviven al cierre y reapertura de la app.

## Decisiones de diseño

- Una sola fuente de estado: `GastosProvider` mantiene la lista compartida
  para las cuatro vistas.
- Todas las vistas usan el mismo fondo `#f5f5f5`.
- Todos los botones principales usan el naranja `#ea580c`.
- Las pestañas seleccionadas usan el naranja `#ea580c`; las no seleccionadas
  usan un naranja pálido `#fdba74`.
- Las etiquetas de todas las pestañas permanecen visibles.
- Las rutas se mantienen separadas según la regla del proyecto:
  una pantalla por archivo en `src/app`.
- La lógica reutilizable vive fuera de `src/app`: contexto y componente de
  lista.
- `exported` representa si el gasto ya fue exportado.
- Los nuevos gastos siempre empiezan pendientes (`exported: false`).
- La vista Formulario usa una `FlatList` con el formulario como cabecera,
  evitando duplicar la presentación de gastos.
- Los datos iniciales simulados se usan solo cuando no existe almacenamiento.
- AsyncStorage es la única persistencia prevista; no se usa backend.

## Estado actual y límites

- Ya existe la alta manual, persistencia local y exportación CSV.
- El histórico se llena al exportar gastos pendientes.
- No hay tests automatizados.
- `npx tsc --noEmit` global puede fallar por archivos preexistentes dentro
  de `example/`; el chequeo específico de los archivos de la aplicación debe
  pasar.

## Comandos habituales

```sh
npx expo start
npx expo lint
npx tsc --noEmit
```

Usar `npx expo install <paquete>` para nuevas dependencias. No ejecutar
`npm audit fix --force`.
