# VendIA — Instrucciones para publicar

## Qué es esto
Tu app completa: las 4 pantallas (Inicio, Cursos, Progreso, Perfil), el flujo de cuestionarios,
el sistema de rachas/XP, el diploma descargable, y los 7 videos reales de tu curso ya incluidos
(comprimidos para que carguen rápido).

## Paso 1: Subir a GitHub
1. Entrá a github.com con tu cuenta.
2. Creá un repositorio nuevo, público, llamado por ejemplo `vendia-app`.
3. Subí **todos los archivos y carpetas de esta entrega** (index.html, style.css, app.js,
   manifest.json, sw.js, la carpeta `icons/` y la carpeta `videos/`) manteniendo la misma
   estructura de carpetas — no los sueltes todos en la raíz sin las subcarpetas.
4. Andá a **Settings → Pages** en el repositorio.
5. En "Source", elegí la rama `main` y la carpeta `/ (root)`. Guardá.
6. GitHub te va a dar una URL pública, algo como:
   `https://tu-usuario.github.io/vendia-app/`
7. Esperá 1-2 minutos y abrí esa URL en el navegador — ahí ya tendrías que ver la app funcionando
   (con la barra de navegación, los videos, todo).

## Paso 2: Generar el instalable con PWABuilder
1. Entrá a pwabuilder.com
2. Pegá la URL de GitHub Pages del paso anterior.
3. PWABuilder va a analizar la app (debería tildar todo en verde: manifest, service worker, iconos).
4. Elegí "Android" / "Google Play" como destino.
5. Descargá el archivo `.aab` que te genera.

## Paso 3: Publicar en Google Play Console
1. Entrá a Play Console con tu cuenta de CarpeDiem Studio.
2. Creá una app nueva, completá la ficha (nombre "VendIA", descripción, capturas de pantalla,
   ícono — usá los que están en la carpeta `icons/` como base).
3. Subí el archivo `.aab` que descargaste de PWABuilder.
4. Mandala primero al **Tester Community** (ya tenés cuenta ahí) antes de la publicación pública,
   para probarla en un celular real antes de que la vea cualquiera.

## Cosas para revisar antes de publicar
- **Probá la app vos mismo primero**, abriendo la URL de GitHub Pages desde el celular, antes
  de pasar por PWABuilder. Fijate que los 7 videos carguen bien, que el cuestionario funcione,
  que el diploma se descargue.
- El progreso (rachas, XP, cuestionarios) se guarda en el celular de cada usuario (localStorage).
  Si alguien borra los datos de la app o cambia de celular, pierde su progreso — es una limitación
  conocida de este método, no un error.
- La suscripción paga (Google Play Billing) todavía no está conectada — se conecta recién cuando
  la app esté aprobada en producción, reusando el mismo código que se implemente en CutPanel Pro.

## Si algo no funciona
Sacale una captura de pantalla del error y traela al chat (o al chat paralelo si es un paso
técnico con muchas capturas), y lo resolvemos juntos.
