# Kalost

App de hábitos con temporizador de enfoque, el mapa de Magnar, los dos monstruos y **escudos** que bloquean sitios y apps mediante un filtro DNS (NextDNS). Funciona como web app instalable en Android y iPhone.

## Qué guarda cada parte

- **Progreso, misiones, diario:** en el navegador de cada dispositivo (localStorage). No se envía al servidor.
- **Escudos:** viven en tu perfil de NextDNS. El servidor de Kalost solo guarda las desactivaciones pendientes en `data/pending.json`.
- **Recordatorios:** si los activas, el servidor guarda en `data/push.json` la suscripción del dispositivo, tu zona horaria, las horas elegidas, el texto de la misión principal y cuántas misiones hay hechas. Nunca recibe nada del Diario. Las claves de envío están en `data/vapid.json`.

## 1. Preparar NextDNS

1. Crea una cuenta gratis en https://nextdns.io.
2. Copia el **id del perfil** (6 caracteres, aparece en la pestaña Setup).
3. En https://my.nextdns.io/account copia la **clave de API** (abajo del todo).

## 2. Subir a GitHub

```bash
git init
git add .
git commit -m "Kalost: primera versión"
gh repo create kalost --private --source . --push
```

## 3. Desplegar en Easypanel

1. Crea un proyecto y dentro un servicio **App**.
2. **Source:** GitHub, repositorio `kalost`, rama `main`.
3. **Build:** Dockerfile (ruta `Dockerfile`).
4. **Environment:** copia las variables de `.env.example` con tus valores:
   - `NEXTDNS_PROFILE`, `NEXTDNS_API_KEY`
   - `KALOST_PIN`: obligatorio. Sin él la API de escudos no se abre.
   - `UNLOCK_DELAY_MINUTES`: minutos que tarda en quitarse un escudo (por defecto 20).
   - `VAPID_SUBJECT`: `mailto:` con un correo tuyo. Los servicios de avisos (sobre todo el de Apple) lo usan como contacto.
5. **Mounts:** añade un volumen en `/app/data` para que las desactivaciones pendientes, las suscripciones a avisos y las claves de envío sobrevivan a un reinicio. Si se pierden las claves, la app lo detecta al abrirse y vuelve a suscribir el dispositivo; mientras tanto no llegan avisos.
6. **Domains:** asigna tu dominio con HTTPS, puerto interno `3000`. HTTPS es necesario para instalarla como app.
7. Deploy.

## 4. Instalar en el teléfono

- **Android (Chrome):** abre tu dominio → menú ⋮ → *Instalar app*. Luego, en Kalost → Escudos, sigue los pasos de DNS privado.
- **iPhone (Safari):** abre tu dominio → Compartir → *Añadir a pantalla de inicio*. En Kalost → Escudos descarga el perfil y ve a Ajustes → Perfil descargado → Instalar.
- Comprueba que el filtro funciona abriendo https://test.nextdns.io en el teléfono.
- **Recordatorios:** en Hoy → Recordatorios → *Activar recordatorios*. En iPhone solo funcionan con Kalost añadida a la pantalla de inicio (iOS 16.4 o superior). Hay hasta tres avisos al día (mañana, tarde y noche), cada uno con su hora, y nunca mencionan el reto privado.

## Probar en local

```bash
NEXTDNS_PROFILE=abc123 NEXTDNS_API_KEY=xxx KALOST_PIN=1234 node server.js
```

Abre http://localhost:3000.

## Límites

- El filtro DNS se puede quitar desde los ajustes del teléfono. Para que cueste más, deja la contraseña de NextDNS a otra persona y activa *Bloquear VPN y proxies*.
- Bloquea por dominio: no limita el tiempo de uso de una app.
- La API de NextDNS está en beta y puede cambiar sin aviso.

## Iconos

El icono de la app sale de la ilustración `design/icon-kalost.png`:

```bash
node scripts/make-icons-from-art.js design/icon-kalost.png
```

Los iconos anteriores (el Portal) están en `public/icons/legacy/`, y `scripts/make-icons.js` todavía puede regenerarlos.

## Recursos gráficos

Los personajes, los iconos y los lugares se extraen de las láminas de `references/`. Esa carpeta no se sube a git: se copia desde el kit.

```bash
node scripts/extract-assets.js
node scripts/validate-assets.js
```

El resultado queda en `public/assets/` con `asset-manifest.json`. El inventario, el método y los límites están en `docs/ASSET_INVENTORY.md`, y la vista previa en `docs/asset-contact-sheet.webp`.

## Avisos de novedades
Para avisar de una actualización, cambia `version`, `title`, `push` e `items` en `public/novedades.json` y despliega.
- **En el teléfono.** Unos 45 segundos después de arrancar, el servidor manda un aviso push con el texto de `push`. Lo reciben solo los dispositivos que tienen activado «Novedades de Kalost» en Recordatorios.
- **Una vez por versión.** El servidor guarda la última versión anunciada en `data/push-news.json`. Si `version` no cambia, no vuelve a avisar.
- **En la app.** Al abrir Hoy aparece un panel con `items` hasta que la persona toca «Entendido».
