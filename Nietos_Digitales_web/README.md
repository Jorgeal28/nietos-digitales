# Nietos Digitales · primera versión web

App web accesible para personas mayores, familias y nietos digitales. Se abre desde cualquier navegador y se puede compartir con un enlace.

## Qué hay en la carpeta

- `public/index.html` es toda la app, en un solo archivo.
- `api/ai.js` es una pequeña función del servidor que conecta el asistente y el comprobador de estafas con Gemini. La clave de la API vive aquí, en el servidor, y nunca se ve desde el navegador.
- `vercel.json` le dice a Vercel dónde está la web.

## Cómo ponerla en internet, gratis, en unos 10 minutos

1. **Clave de Gemini.** Entra en https://aistudio.google.com con tu cuenta de Google, ve a *Get API key* y crea una clave. Tiene un nivel gratuito suficiente para el piloto y para clase.
2. **Sube la carpeta a GitHub.** Crea un repositorio nuevo, por ejemplo `nietos-digitales`, y sube estos archivos tal cual.
3. **Vercel.** Entra en https://vercel.com con tu cuenta de GitHub, pulsa *Add New → Project* e importa el repositorio. No hace falta cambiar nada de la configuración.
4. **Variable de entorno.** Antes de desplegar, en *Environment Variables*, añade `GEMINI_API_KEY` con la clave del paso 1. Pulsa *Deploy*.
5. Vercel te da un enlace del tipo `nietos-digitales.vercel.app`. Ese es el enlace para abrirla en clase o compartirla.

Si Google cambia de modelo, añade otra variable `GEMINI_MODEL` con el nombre nuevo, por ejemplo `gemini-3.8-flash`, y vuelve a desplegar.

## Voz

- **Hablar** usa el reconocimiento de voz del propio navegador en español de España. Funciona en Chrome y Edge, en el ordenador y en Android. En iPhone depende de la versión de Safari, y si no está disponible el botón del micrófono no aparece y se puede escribir.
- **Escuchar** usa la voz del sistema en español de España, así que no tiene coste.

## Límites de este prototipo

- Los datos se guardan solo en el navegador de quien la usa. No hay cuentas, base de datos ni pagos reales.
- Las visitas, los nietos y los informes son datos de ejemplo.
