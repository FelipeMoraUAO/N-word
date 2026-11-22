# Proyecto N

## Carpetas

```text
index.html                 Portada lista para subir
sorpresa.html              Pregunta e invitación listas para subir
.htaccess                  Configuración del hosting
assets/
  audio/                   Canciones
  images/                  Imágenes de evidencias
  js/                      Aplicación y reproductor de música
  css/                     Estilos compilados
desarrollo/
  src/                     Componentes, estilos y datos editables
  app/                     HTML de desarrollo
  public/assets/           Canciones, imágenes y reproductor originales
  scripts/                 Actualización de los archivos publicados
  tests/                   Pruebas del calendario y progreso
  package.json             Dependencias y comandos
  package-lock.json        Versiones de dependencias
  vite.config.js           Configuración de compilación
  dev.cmd                  Inicio local
```

## Publicar en Hostinger

Copia `index.html`, `sorpresa.html`, `.htaccess` y **toda la carpeta `assets`** directamente a `public_html`. No necesitas ZIP, Node.js en Hostinger ni base de datos. `desarrollo` contiene el código editable y se queda en tu computador.

Si actualizas una publicación anterior, sube primero `assets` y después los dos HTML. Los archivos de música que estaban sueltos ahora viven en `assets/audio`; ambos HTML y el reproductor ya usan las rutas nuevas.

## Seguir editando

Con Node.js 22 instalado, abre una terminal en `desarrollo`:

```sh
npm install
npm run dev
```

Para compilar y actualizar automáticamente los archivos de la carpeta principal:

```sh
npm run build
```

`npm test` comprueba el calendario, la secuencia de pistas y la cuenta regresiva. También puedes abrir el index principal con Live Server para ver la versión compilada.

## Personalizar

- `desarrollo/src/data/config.js`: nombre, cumpleaños, código de la pregunta y foto de invitación.
- `desarrollo/src/data/clues.js`: pistas, fechas, respuestas y rutas de imágenes.
- `desarrollo/public/assets/images/`: originales de las cinco evidencias, numeradas del 1 al 5.
- `desarrollo/public/assets/audio/`: 22 (Acoustic Cover by KYURI) para la portada y Sparkle (piano) para la pregunta.
- `desarrollo/public/assets/js/background-music.js`: primer toque, reproducción en bucle y volumen inicial del 15 %.
- `desarrollo/src/styles/`: diseño responsive y animaciones.

La bienvenida muestra «Toca la página para comenzar». El toque inicia la música y abre el tablero. El progreso se guarda en localStorage del mismo navegador y dominio. «Reiniciar experiencia» lo borra.

Calendario 2026, a medianoche de Colombia (UTC-5): pistas el 8, 13, 18, 23 y 27 de noviembre; cumpleaños el 29. Cada pista requiere resolver la anterior.

La pregunta es independiente: se puede intentar desde ahora con el código **SORPRESA**, configurable en `invitationCode`. El código se solicita antes de entrar a `sorpresa.html`. Tras el primer toque y el inicio real de la música, aparece «Quería preguntarte» a los 2 segundos, la segunda frase a los 4 y «Mi cita» a los 12. A los 13,8 segundos aparece Continuar. La invitación se muestra dentro de la página y tiene Sí y No; No se desplaza y Sí celebra la respuesta.

Los códigos se validan en el frontend y no constituyen seguridad real. No se envían respuestas al creador. La fotografía de invitación está pendiente: configura `invitationImage` al añadirla.