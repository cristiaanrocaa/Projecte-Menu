
# MenuSage - Tu Guía Gastronómica Inteligente

Bienvenido a MenuSage, una aplicación web interactiva diseñada para ayudarte a explorar un menú de restaurante, obtener recomendaciones de platos personalizadas y chatear con un asistente de IA para resolver tus dudas culinarias.

## Tecnologías Utilizadas

Este proyecto está construido con un stack moderno y eficiente:

*   **Next.js (v15+):** Framework de React para renderizado del lado del servidor (SSR), generación de sitios estáticos (SSG) y funcionalidades de cliente. Se utiliza el **App Router**.
*   **React (v18+):** Biblioteca de JavaScript para construir interfaces de usuario.
*   **TypeScript:** Superset de JavaScript que añade tipado estático para mejorar la calidad y mantenibilidad del código.
*   **ShadCN UI:** Colección de componentes de interfaz de usuario reutilizables, construidos sobre Radix UI y Tailwind CSS.
*   **Tailwind CSS:** Framework CSS "utility-first" para un diseño rápido y personalizable.
*   **Genkit (Firebase AI):** Toolkit para construir funcionalidades de IA, integrado con modelos de Google AI (Gemini).
*   **Lucide React:** Biblioteca de iconos SVG.

## Características Principales

1.  **Exploración de Menú:**
    *   Visualiza una lista completa de platos con imágenes, descripciones, ingredientes, tipo de cocina y etiquetas dietéticas.
    *   Busca platos por nombre, ingrediente o tipo de cocina.
    *   Filtra platos por tipo de cocina y necesidades dietéticas.
2.  **Recomendaciones Personalizadas (IA):**
    *   Ingresa tus preferencias (ej: "me gusta lo picante", "busco algo ligero") y restricciones dietéticas.
    *   La IA de MenuSage analizará tus entradas y te sugerirá platos del menú que podrían gustarte.
3.  **Chat con IA (MenuSage AI):**
    *   Haz preguntas en lenguaje natural sobre los platos, ingredientes, opciones sin gluten, alérgenos, etc.
    *   El asistente de IA, impulsado por Genkit y Gemini, te proporcionará respuestas útiles en español.

## Configuración y Ejecución del Proyecto

Sigue estos pasos para poner en marcha MenuSage en tu entorno local:

1.  **Clonar el Repositorio (si aplica):**
    ```bash
    # Si tienes el proyecto en un repositorio Git
    git clone <URL_DEL_REPOSITORIO>
    cd <NOMBRE_DEL_DIRECTORIO_DEL_PROYECTO>
    ```

2.  **Instalar Dependencias:**
    Abre una terminal en la raíz del proyecto y ejecuta:
    ```bash
    npm install
    ```
    Esto instalará todos los paquetes necesarios definidos en `package.json`.

3.  **Configurar Variables de Entorno (Importante para IA):**
    *   Crea un archivo llamado `.env` en la raíz del proyecto (junto a `package.json`).
    *   Para que las funcionalidades de IA (recomendaciones y chat) funcionen, necesitas una API Key de Google AI Studio (para modelos Gemini).
    *   Añade tu API Key al archivo `.env` de la siguiente manera:
        ```
        GOOGLE_API_KEY=TU_API_KEY_DE_GOOGLE_AI
        ```
    *   Puedes obtener una API Key desde [Google AI Studio](https://aistudio.google.com/app/apikey).

4.  **Ejecutar el Servidor de Desarrollo de Next.js:**
    Para la aplicación web principal:
    ```bash
    npm run dev
    ```
    Esto iniciará el servidor de desarrollo de Next.js, generalmente en `http://localhost:9002` (el puerto está configurado en el script `dev` de `package.json`).

5.  **Ejecutar el Servidor de Desarrollo de Genkit (para IA):**
    Las funciones de IA (flujos de Genkit) se ejecutan en un proceso separado. En una **nueva terminal**, navega a la raíz del proyecto y ejecuta:
    ```bash
    npm run genkit:watch
    ```
    o
    ```bash
    npm run genkit:dev
    ```
    Esto iniciará el servidor de desarrollo de Genkit, que expone los flujos de IA para que la aplicación Next.js pueda llamarlos.

6.  **Abrir en el Navegador:**
    Una vez que ambos servidores (Next.js y Genkit) estén en funcionamiento, abre tu navegador web y ve a `http://localhost:9002`.

## Estructura del Proyecto

Aquí tienes un resumen de las carpetas y archivos clave:

*   **`/public/`**: Contiene activos estáticos.
    *   **`/public/fotos/`**: **¡Importante!** Aquí es donde debes colocar las imágenes de los platos. Los nombres de archivo deben seguir un formato específico (ver sección "Gestión de Imágenes").
*   **`/src/`**: Contiene el código fuente principal de la aplicación.
    *   **`/src/app/`**: Corazón de la aplicación con el App Router de Next.js.
        *   **`/src/app/page.tsx`**: Página de inicio, muestra la lista de platos y filtros.
        *   **`/src/app/recommendations/`**: Página para obtener recomendaciones de IA.
            *   `page.tsx`: UI del formulario de recomendaciones.
            *   `actions.ts`: Server Action para llamar al flujo de recomendación de Genkit.
        *   **`/src/app/chat/`**: Página para el chat con IA.
            *   `page.tsx`: UI de la interfaz de chat.
            *   `actions.ts`: Server Action para llamar al flujo de chat de Genkit.
        *   `layout.tsx`: Layout principal de la aplicación.
        *   `globals.css`: Estilos globales y variables de tema de Tailwind/ShadCN.
    *   **`/src/ai/`**: Lógica relacionada con Inteligencia Artificial usando Genkit.
        *   `genkit.ts`: Configuración e inicialización global de Genkit.
        *   `dev.ts`: Archivo para el entorno de desarrollo de Genkit, importa los flujos.
        *   **`/src/ai/flows/`**: Define los flujos de Genkit (agentes de IA).
            *   `answer-dish-questions.ts`: Flujo para responder preguntas sobre platos.
            *   `recommend-dishes.ts`: Flujo para recomendar platos.
    *   **`/src/components/`**: Componentes reutilizables de React.
        *   `DishCard.tsx`: Muestra la información de un plato individual.
        *   `DishList.tsx`: Muestra una cuadrícula de `DishCard`.
        *   `ChatInterface.tsx`: Componente para la interfaz de chat.
        *   `RecommendationForm.tsx`: Formulario para solicitar recomendaciones.
        *   **`/src/components/ui/`**: Componentes de ShadCN UI (botones, tarjetas, etc.).
        *   **`/src/components/layout/`**: Componentes de layout como `Header.tsx` y `Footer.tsx`.
    *   **`/src/data/`**: Datos estáticos de la aplicación.
        *   `dishes.ts`: Array con la información de todos los platos, incluyendo sus nombres, descripciones, y la lógica para formatear las URL de las imágenes.
    *   **`/src/hooks/`**: Hooks personalizados de React.
    *   **`/src/lib/`**: Utilidades generales.
        *   `utils.ts`: Funciones de utilidad como `cn` para classnames.
    *   **`/src/types/`**: Definiciones de tipos de TypeScript.
        *   `index.ts`: Define la interfaz `Dish` y otros tipos.
*   `next.config.ts`: Configuración de Next.js (ej: dominios de imágenes permitidos).
*   `tailwind.config.ts`: Configuración de Tailwind CSS.
*   `components.json`: Configuración de ShadCN UI.
*   `package.json`: Lista de dependencias y scripts del proyecto.

## Gestión de Imágenes de Platos

Las imágenes de los platos se gestionan de dos maneras:

1.  **Imágenes Locales (Principal):**
    *   Las imágenes deben colocarse en la carpeta `public/fotos/`.
    *   El nombre del archivo de imagen debe coincidir con el nombre del plato, pero formateado de una manera específica:
        *   Todo en minúsculas.
        *   Los acentos se eliminan (ej: `clásica` -> `clasica`).
        *   La letra `ñ` se convierte a `n`.
        *   Los espacios y caracteres especiales se reemplazan por guiones (`-`).
        *   **Ejemplo:** Para un plato llamado "Pizza Margherita Clásica", el archivo de imagen debería llamarse `pizza-margherita-clasica.jpg` (o `.png`, `.webp`, etc.).
    *   La función `formatDishNameToImageFile` en `src/data/dishes.ts` se encarga de generar estas URL. Por defecto, asume la extensión `.jpg`. Si usas otras extensiones como `.png` o `.webp`, puedes especificarlo como segundo argumento de la función:
        ```typescript
        // Para una imagen .webp
        imageUrl: formatDishNameToImageFile('Nombre Del Plato', 'webp'),
        ```
    *   Existen funciones auxiliares como `formatDishNameToImageFileWebp`, `formatDishNameToImageFileJpeg`, y `formatDishNameToImageFilePng` para mayor conveniencia.

2.  **Imágenes de Foodish API (Opcional y Selectivo):**
    *   Para ciertos platos (definidos en `src/data/dishes.ts` con la propiedad `foodishCategory`), la aplicación intentará cargar una imagen aleatoria desde la API [Foodish](https://foodish-api.com/).
    *   Si la carga desde la API falla o si un plato no tiene `foodishCategory`, se utilizará la imagen local como fallback.
    *   El componente `DishCard.tsx` maneja esta lógica, mostrando un indicador de carga mientras se busca la imagen de la API.
    *   El dominio `foodish-api.com` está añadido a `next.config.ts` para permitir la optimización de imágenes de Next.js desde esta fuente.

## Contribuir

Si deseas contribuir al proyecto, por favor sigue los siguientes pasos:
(Esta sección puede expandirse si el proyecto se abre a contribuciones)
1.  Haz un fork del repositorio.
2.  Crea una nueva rama para tu característica o corrección (`git checkout -b mi-nueva-caracteristica`).
3.  Haz tus cambios y commitealos (`git commit -am 'Añade nueva característica'`).
4.  Empuja tus cambios a la rama (`git push origin mi-nueva-caracteristica`).
5.  Crea un nuevo Pull Request.

---

¡Disfruta usando y explorando MenuSage!
