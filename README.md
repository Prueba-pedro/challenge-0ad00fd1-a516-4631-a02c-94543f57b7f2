# Desarrollo de una API REST para gestión de usuarios

El sistema debe permitir la creación, lectura, actualización y eliminación de usuarios en una base de datos MongoDB. Los usuarios tienen atributos como nombre, email y fecha de registro. El sistema debe manejar errores comunes como duplicación de emails y validar la estructura de los datos recibidos. Se espera que el sistema sea idempotente en las operaciones de creación y actualización de usuarios.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | API REST con Node.js, Express y MongoDB |
| **Nivel** | junior-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 6 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Obtener el proyecto base funcional enviando el Código Base a un asistente de IA, que lo analizará, corregirá errores y generará un ZIP listo para usar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Asegúrate de tener instalado para ejecutar el proyecto: Node.js 18+, npm, VS Code o similar.
- Copia todo el contenido del campo **Código Base** de este reto — incluyendo el texto de instrucciones que aparece al inicio.
- Abre un asistente de IA (Claude en claude.ai, ChatGPT o Gemini — se recomienda Claude), pega el contenido copiado en el chat y envíalo.
- El asistente analizará los archivos, corregirá errores y generará un archivo ZIP descargable. Descárgalo y extráelo en la carpeta donde quieras trabajar.
- Ejecuta `npm install && npm run build` (o `npm start`). Si no hay errores, estás listo.

**Entregable:** El proyecto compila/arranca sin errores.

<details>
<summary>Pistas de conocimiento</summary>

- Copia el Código Base completo incluyendo el texto de instrucciones al inicio — esas instrucciones le indican al asistente exactamente qué hacer con los archivos.
- Si el asistente no genera el ZIP automáticamente al terminar el análisis, escríbele: "genera el ZIP ahora".
- Si el proyecto tiene errores al arrancar, comparte el mensaje de error con el mismo asistente para que lo corrija.

</details>

### Fase 1: Configuración del entorno y creación de endpoints básicos

**Objetivo:** Configurar el entorno de desarrollo y crear los endpoints para la creación y lectura de usuarios.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configurar el proyecto con Node.js y Express.
- Crear un endpoint para la creación de usuarios que valide la estructura y unicidad del email.
- Crear un endpoint para la lectura de todos los usuarios.

**Entregable:** Proyecto configurado con Node.js y Express, y endpoints para creación y lectura de usuarios.

<details>
<summary>Pistas de conocimiento</summary>

- Considera la estructura de datos necesaria para representar un usuario.
- Piensa en cómo validar la unicidad del email en la base de datos.

</details>

### Fase 2: Implementación de endpoints para actualización y eliminación

**Objetivo:** Implementar los endpoints para la actualización y eliminación de usuarios, asegurando la idempotencia en las operaciones.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Crear un endpoint para la actualización de usuarios que sea idempotente.
- Crear un endpoint para la eliminación de usuarios.

**Entregable:** Endpoints para actualización y eliminación de usuarios, con idempotencia en la operación de actualización.

<details>
<summary>Pistas de conocimiento</summary>

- Reflexiona sobre cómo garantizar la idempotencia en la actualización de usuarios.
- Considera los posibles errores que pueden ocurrir durante la eliminación de un usuario y cómo manejarlos.

</details>

### Fase 3: Manejo de errores y validaciones

**Objetivo:** Mejorar el manejo de errores y validaciones en los endpoints, asegurando una respuesta coherente ante diferentes tipos de errores.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Implementar un middleware para manejar errores comunes en todos los endpoints.
- Mejorar las validaciones en los endpoints para asegurar la integridad de los datos.

**Entregable:** Middleware de manejo de errores y validaciones mejoradas en todos los endpoints.

<details>
<summary>Pistas de conocimiento</summary>

- Piensa en los diferentes tipos de errores que pueden ocurrir y cómo comunicarlos al usuario de la API.
- Considera cómo mejorar las validaciones para evitar la inserción de datos inconsistentes.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es un endpoint y cuál es su función en una API REST?
- **paraQueSirve**: ¿Para qué sirve la idempotencia en las operaciones de una API?
- **comoSeUsa**: ¿Cómo se implementa un middleware en Express para manejar errores?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al crear un usuario y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones de diseño implica la implementación de una API REST con Node.js y Express?

## Criterios de Evaluacion

- Configuración correcta del entorno de desarrollo con Node.js y Express.
- Creación de endpoints básicos para la gestión de usuarios.
- Implementación de endpoints para actualización y eliminación de usuarios con idempotencia.
- Manejo de errores y validaciones mejoradas en todos los endpoints.

---

*Reto generado automaticamente por Challenge Generator - Pragma*
