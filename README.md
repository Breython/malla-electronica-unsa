# Malla curricular interactiva UNSA — Ingeniería Electrónica · V3.0

Una sola página para consultar los planes de estudios **2017 y 2025**, con selector en la barra superior. Se conserva la interfaz de V2.0 (mapa de diez semestres, flechas de dependencias, búsqueda por nombre o código, panel de detalles, zoom, tema claro/oscuro y seguimiento académico).

## Uso

- Selecciona 2017 o 2025. La malla, los requisitos, créditos, el PDF oficial y la información del panel cambian sin salir de la página.
- Pulsa una tarjeta para ver sus prerrequisitos directos e indirectos (azul) y los cursos dependientes (rojo). Los laboratorios con código propio están agrupados con su asignatura principal.
- En Mi avance, marca los grupos aprobados. El avance de cada plan se guarda independientemente en el navegador; el avance de V2.0 para 2025 se conserva si publicas en el mismo dominio y navegador. Los créditos de un laboratorio integrado (2017) no se duplican.
- El plan 2025 exige 155 créditos para el grupo del IX semestre y 175 para el X. Los dos laboratorios con 0 créditos mínimos en el PDF se conservan en los datos, pero al agruparlos con teoría se aplica el máximo. El plan 2017 no registra mínimos de créditos en la columna PRQ. CRED. del PDF; no se le asignan los de 2025.
- El modo de avance es referencial, no sustituye el SAA ni valida reglas de matrícula ajenas a estos documentos.

## Datos

| Plan | Asignaturas oficiales | Grupos | Laboratorios con código propio | Conexiones agrupadas |
|---|---:|---:|---:|---:|
| 2017 | 97 | 68 | 29 | 54 |
| 2025 | 115 | 73 | 42 | 58 |

El plan 2017 contiene además 11 asignaturas con horas de laboratorio integradas. Los PDF oficiales del SAA, fechados el 16/12/2026, se incluyen en `public/`.

## Desarrollo local (Node.js 20 o superior)

Desde la carpeta que contiene `package.json`:

```powershell
npm ci
npm test
npm run dev
```

Abre http://127.0.0.1:5173. Para generar la carpeta estática de publicación:

```powershell
npm run build
npm run preview
```

No tiene dependencias externas. La salida se genera en `dist/`.

## Actualizar Vercel sin GitHub (mismo proyecto y dominio)

Ejecuta desde la carpeta que contiene `package.json` y `vercel.json` (no desde una carpeta anidada del repositorio anterior):

```powershell
npm install -g vercel
vercel login
vercel link
vercel --prod
```

Al vincular, elige el proyecto de Vercel existente y la cuenta correcta. En las futuras actualizaciones basta `vercel --prod`. La configuración `vercel.json` incluye el comando de compilación y directorio `dist`. Si hay configuración de framework antigua incompatible, selecciona Other. Si tu plataforma ofrece carga manual de sitios estáticos, puedes usar el contenido de `dist/` (index.html debe quedar en la raíz); la disponibilidad de carga manual en el panel Vercel no se presupone.

## Actualizar vía GitHub (alternativa)

Clona el repositorio si no lo tienes, copia el contenido de este proyecto dentro de la raíz del repositorio conservando `.git`, y elimina los archivos antiguos `vite.config.js`, `.oxlintrc.json`, `src/App.jsx`, `src/CourseGroupNode.jsx`, `src/main.jsx`, `src/index.css` si siguen ahí. Después:

```powershell
git add -A
git commit -m "Integra planes 2017 y 2025"
git push origin main
```

Si el proyecto Vercel está conectado a esa rama de producción, el despliegue se realiza automáticamente.

## Validación

`npm test` comprueba ambos planes, códigos, prerrequisitos, créditos, semestres, laboratorios, búsqueda y separación del avance. `npm run lint` comprueba la sintaxis y `npm run build` prepara la publicación.
