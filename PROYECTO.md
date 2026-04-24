# EduQuest — Resumen del Proyecto

## Descripción General

EduQuest es una plataforma educativa gamificada de escritorio, diseñada para estudiantes de enseñanza media chilena. Los estudiantes responden preguntas de múltiples asignaturas, acumulan XP, suben de nivel y desbloquean recompensas. Un profesor puede gestionar el progreso desde un panel web separado.

**Stack tecnológico:**
- **Electron** v31 — empaqueta la app como ejecutable de escritorio (Windows)
- **React + Babel CDN** — UI renderizada en el navegador integrado de Electron, sin bundler
- **Firebase** v10.11.0 (compat SDK) — Firestore para persistencia, autenticación anónima para estudiantes y email/contraseña para el profesor
- **Node.js** — proceso principal de Electron (`main.js`)

---

## Estructura de Archivos

```
plataforma/
├── index.html          # App principal (~1 631 líneas) — toda la lógica de la app del estudiante
├── panel.html          # Panel del profesor (~742 líneas) — gestión de alumnos y recompensas
├── main.js             # Proceso principal de Electron (~192 líneas) — ventana, IPC, cursores
├── package.json        # Dependencias Electron
├── PROYECTO.md         # Este archivo
│
├── assets/
│   └── cursors/        # 8 paquetes de cursores temáticos (PowerShell scripts)
│
└── materias/
    ├── quimica/
    │   ├── config.js         # Colores, nombre, catLabels, recompensas
    │   ├── questions.js      # Preguntas organizadas por categoría
    │   ├── knowledge.js      # Biblia del Saber (~29 artículos)
    │   ├── timeline.js       # Línea de Tiempo (12 eventos)
    │   ├── elements.js       # 118 elementos de la tabla periódica
    │   └── knight-data.js    # Datos para el Modo Caballero
    ├── lenguaje/
    │   ├── config.js
    │   ├── questions.js      # Preguntas (91)
    │   ├── questions_utf8.js # Preguntas adicionales (63)
    │   ├── knowledge.js      # Biblia del Saber (13 artículos)
    │   └── timeline.js       # Línea de Tiempo (10 eventos)
    ├── biologia/
    │   ├── config.js
    │   ├── questions.js      # Preguntas (105)
    │   ├── knowledge.js      # Biblia del Saber (19 artículos)
    │   └── timeline.js       # Línea de Tiempo (10 eventos)
    ├── fisica/
    │   ├── config.js
    │   ├── questions.js      # Preguntas (47)
    │   ├── knowledge.js      # Biblia del Saber (11 artículos)
    │   └── timeline.js       # Línea de Tiempo (12 eventos)
    ├── matematicas/
    │   ├── config.js
    │   ├── questions.js      # Preguntas (62)
    │   ├── knowledge.js      # Biblia del Saber (10 artículos)
    │   └── timeline.js       # Línea de Tiempo (10 eventos)
    └── historia/
        ├── config.js
        ├── questions.js      # Preguntas (47)
        ├── knowledge.js      # Biblia del Saber (9 artículos)
        └── timeline.js       # Línea de Tiempo (14 eventos)
```

---

## Inventario de Contenido por Materia

| Materia      | Preguntas | Artículos (Biblia) | Eventos (Timeline) |
|--------------|-----------|---------------------|---------------------|
| Química      | 208       | ~29                 | 12                  |
| Lenguaje     | 154       | 13                  | 10                  |
| Biología     | 105       | 19                  | 10                  |
| Física       | 47        | 11                  | 12                  |
| Matemáticas  | 62        | 10                  | 10                  |
| Historia     | 47        | 9                   | 14                  |
| **TOTAL**    | **623**   | **~91**             | **68**              |

> Lenguaje suma `questions.js` (91) + `questions_utf8.js` (63) = 154.

---

## Funcionalidades del Estudiante

### Sistema de Progresión
- **XP y Niveles:** `XP_BASE = 300`, factor `2.25` (crecimiento exponencial). Cada nivel requiere más XP que el anterior.
- **Racha (streak):** respuestas correctas consecutivas multiplican el XP ganado.
- **Estrellas de materia:** desempeño por asignatura representado con estrellas.

### Modos de Juego
1. **Quiz estándar** — preguntas por categoría con 4 opciones, retroalimentación inmediata.
2. **Modo Caballero** — quiz de Química con 4 dificultades (Escudero → Maestro), animaciones de combate.
3. **Modo Mixto** — preguntas de todas las materias mezcladas.

### Secciones por Materia
- **Biblia del Saber** — artículos de estudio organizados por categoría con enlaces a Wikipedia.
- **Línea de Tiempo** — visualización vertical con línea coloreada, puntos interactivos y tarjetas con año + descripción del hecho histórico.
- **Tabla Periódica Interactiva** (solo Química) — 118 elementos con info detallada.

### Gamificación
- **10 Logros** desbloqueables (primera respuesta correcta, rachas, niveles alcanzados, etc.)
- **6 Temas de Color** desbloqueables por nivel (por defecto morado; rojo, azul, verde, naranja, negro más adelante)
- **Catálogo de Recompensas** (6 recompensas) — el estudiante canjea XP por premios reales; el profesor los aprueba o rechaza
- **8 Paquetes de Cursores** — temas visuales aplicados a nivel de sistema operativo (Windows) mediante scripts PowerShell

### Persistencia (Firestore)
- Perfil del estudiante: `/users/{uid}` — nivel, XP, estrellas, logros, temas, unlockedSets, cursores
- Sesiones de juego: `/users/{uid}/sessions/{id}`
- Redenciones: `/users/{uid}/redemptions/{id}`

---

## Panel del Profesor (`panel.html`)

- Autenticación con email/contraseña (`alanvergara.salas@gmail.com`)
- **Ver todos los estudiantes:** nombre, nivel, XP, estrellas por materia
- **Detalle de alumno:** historial de sesiones, redenciones pendientes
- **Aprobar/Rechazar recompensas:** cambia `status` de `pending` → `approved`/`rejected`
- **Reiniciar alumno:** elimina todas sus sesiones y redenciones (batch delete)
- **Gestionar conjuntos desbloqueados:** activa/desactiva categorías de preguntas por alumno

---

## Reglas de Seguridad Firebase (Firestore)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isOwner(uid) {
      return request.auth != null && request.auth.uid == uid;
    }
    function isTeacher() {
      return request.auth != null
        && request.auth.token.email == 'alanvergara.salas@gmail.com';
    }
    match /users/{userId} {
      allow read:   if isOwner(userId) || isTeacher();
      allow create: if isOwner(userId) || isTeacher();
      allow update: if isOwner(userId) || isTeacher();
      allow delete: if isTeacher();
      match /sessions/{sessionId} {
        allow read:   if isOwner(userId) || isTeacher();
        allow create: if isOwner(userId)
          && request.resource.data.keys().hasAll(['topic','difficulty','correct','wrong','xp']);
        allow update: if false;
        allow delete: if isTeacher();
      }
      match /redemptions/{redemptionId} {
        allow read:   if isOwner(userId) || isTeacher();
        allow create: if isOwner(userId)
          && request.resource.data.status == 'pending'
          && request.resource.data.keys().hasAll(['rewardId','rewardName','pointsCost','status']);
        allow update: if isTeacher()
          && (request.resource.data.status == 'approved'
           || request.resource.data.status == 'rejected');
        allow delete: if isTeacher();
      }
    }
  }
}
```

---

## Ejecución

```bash
# Instalar dependencias
npm install

# Iniciar app de escritorio
npm start
```

---

## Log de Actualizaciones

### 2026-04-23 — Sesión inicial de desarrollo mayor
- **Biblia del Saber completada:** Se añadieron artículos de conocimiento para Biología, Física, Matemáticas e Historia (que no tenían `knowledge` registrado en MATERIAS). Se completaron los artículos de Lenguaje para las categorías `argumentacion` y `dramatico` (5 artículos nuevos).
- **Línea de Tiempo añadida a todas las materias:** Se crearon los archivos `timeline.js` independientes para las 6 materias (68 eventos en total). La línea de tiempo es una sección visual separada de la Biblia del Saber, accesible desde el menú de cada materia con un botón "⏳ Línea de Tiempo".
- **Renderizador visual de Línea de Tiempo:** Implementado en `index.html` — línea vertical coloreada con el color de la materia, puntos interactivos, tarjetas emergentes con año y descripción, ordenados cronológicamente.
- **Config.js actualizados:** Se añadió `linea_tiempo` a los `catLabels` de las 6 materias y etiquetas descriptivas para categorías de knowledge que carecían de ellas (Química: `base`, `tabla`, `tipos`, `avanzado`, `historia`).
- **Reglas de Firebase corregidas:** Se añadió `allow delete: if isTeacher()` a las colecciones `sessions`, `redemptions` y `users`, y `allow update: if isOwner(userId) || isTeacher()` para permitir al profesor gestionar `unlockedSets`. Esto resolvió errores de permisos en el panel del profesor.
- **Archivo `PROYECTO.md` creado:** Este archivo de resumen y log de actualizaciones.

### 2026-04-24 — Nuevos ejes temáticos en Biología
- **Dos nuevas categorías en Biología:** `taxonomia` (🐾 Taxonomía Animal) y `reinos` (👑 Reinos de la Vida) añadidas a `config.js`, `questions.js` y `knowledge.js`.
- **+36 preguntas de Biología:** 18 para Taxonomía Animal (8 fácil, 6 medio, 4 difícil, IDs 501-524) y 18 para Reinos de la Vida (8 fácil, 6 medio, 4 difícil, IDs 601-624). Total Biología: 69 → 105 preguntas.
- **+6 artículos de Biblia del Saber en Biología:** Taxonomía (Linneo y nomenclatura binomial, niveles taxonómicos y grupos animales, los cinco grupos de vertebrados) y Reinos (los cinco reinos, procariotas vs eucariotas, sistema de dominios y arqueas). Total Biología: 13 → 19 artículos.
