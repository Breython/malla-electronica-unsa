# Malla curricular interactiva — Ingeniería Electrónica UNSA

Versión 2.0 · Plan de Estudios 2025. Fuente: reporte del Sistema de Administración Académica de la UNSA, emitido el 16/12/2026, incluido en `public/plan-2025.pdf`.

## Funciones

- 73 tarjetas, 42 laboratorios integrados, 115 códigos oficiales.
- 58 relaciones directas entre grupos, derivadas de las 191 relaciones individuales del SAA. Los prerrequisitos de laboratorio se normalizan al curso asociado sin crear nodos adicionales.
- Prerrequisitos y dependencias directos e indirectos, búsquedas por nombre o código (incluido el de laboratorio), navegación por año, desplazamiento y zoom.
- Créditos de cada grupo, electivos y mínimos de 155 (IX) / 175 (X) créditos aprobados. Los laboratorios de Control de Procesos y Control Electrohidráulico conservan el mínimo oficial de 0 en los datos; al llevarlos en grupo se utiliza el mínimo de la teoría.
- Modo claro/oscuro y seguimiento académico opcional, guardado localmente en el navegador. No hay servidor, cuentas ni envío de datos. El seguimiento supone que teoría y laboratorio se aprueban juntos, y no verifica cupos, restricciones de matrícula ni la cantidad reglamentaria de electivos.

## Ejecutar en VS Code

Requiere Node.js 20 o superior. Esta versión usa HTML, CSS, módulos JavaScript y SVG nativo, sin dependencias externas. Se conservan los comandos npm usuales.

```bash
npm ci
npm run dev
```

Abrir http://127.0.0.1:5173. Para comprobar y compilar:

```bash
npm test
npm run lint
npm run build
npm run preview
```

La compilación genera `dist/`; no subir esa carpeta a GitHub.

## Actualizar el repositorio existente y Vercel

1. Clonar `https://github.com/Breython/malla-electronica-unsa` o abrir el clon existente. Guardar o confirmar cualquier cambio local pendiente antes de reemplazar los archivos.
2. Descomprimir el ZIP en una carpeta aparte. Copiar **el contenido** de `malla-electronica-unsa/` a la raíz del repositorio (donde está `package.json`), incluyendo `.gitignore`, `package-lock.json` y `vercel.json`. No reemplazar ni eliminar `.git`.
3. Eliminar los archivos de la implementación anterior que ya no se utilizan: `vite.config.js`, `.oxlintrc.json`, `src/App.jsx`, `src/CourseGroupNode.jsx`, `src/main.jsx` y `src/index.css`. Los recursos gráficos anteriores sin referencias se pueden conservar o eliminar.
4. Ejecutar `npm ci`, `npm test` y `npm run build`.
5. Desde la raíz del repositorio:

```bash
git status
git add -A
git commit -m "Corrige malla 2025 y mejora interfaz y créditos"
git push origin main
```

Si el proyecto Vercel está conectado a este repositorio y `main` es su rama de producción, el push iniciará el despliegue automático. No es necesario crear otro proyecto ni cambiar de dominio.

`vercel.json` define el framework como sitio estático (Other), el comando de instalación `npm ci --ignore-scripts`, el comando de compilación `npm run build` y la carpeta de salida `dist`. Si Vercel conserva ajustes manuales incompatibles del proyecto anterior, revisar Settings → Build and Deployment y configurar Framework Preset: Other; Build Command: `npm run build`; Output Directory: `dist`; Root Directory: raíz del repositorio. Revisar también Settings → Git (rama de producción `main`). Confirmar el estado del despliegue en Deployments.

## Archivos

- `src/cursos.js`: datos oficiales y agrupaciones.
- `src/model.js`: lógica de prerrequisitos y créditos.
- `src/App.js` / `src/App.css`: interfaz y grafo SVG.
- `tests/official.json`: datos de referencia extraídos del documento.
- `tests/model.test.js`: auditoría de códigos, dependencias, créditos y búsqueda.
- `scripts/`: servidor local y compilación estática.

## Alcance

Visualizador académico referencial; consultar el SAA para la matrícula efectiva. Los créditos ofertados por semestre incluyen todos los electivos de la oferta, no equivalen a créditos obligatorios para egresar.
