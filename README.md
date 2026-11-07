# Kalost

App de hábitos con temporizador de enfoque, el mapa de Valdera, los dos monstruos y **escudos** que bloquean sitios y apps mediante un filtro DNS (NextDNS). Funciona como web app instalable en Android y iPhone.

## Qué guarda cada parte

- **Progreso, misiones, diario:** en el navegador de cada dispositivo (localStorage). No se envía al servidor.
- **Escudos:** viven en tu perfil de NextDNS. El servidor de Kalost solo guarda las desactivaciones pendientes en `data/pending.json`.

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
5. **Mounts:** añade un volumen en `/app/data` para que las desactivaciones pendientes sobrevivan a un reinicio.
6. **Domains:** asigna tu dominio con HTTPS, puerto interno `3000`. HTTPS es necesario para instalarla como app.
7. Deploy.

## 4. Instalar en el teléfono

- **Android (Chrome):** abre tu dominio → menú ⋮ → *Instalar app*. Luego, en Kalost → Escudos, sigue los pasos de DNS privado.
- **iPhone (Safari):** abre tu dominio → Compartir → *Añadir a pantalla de inicio*. En Kalost → Escudos descarga el perfil y ve a Ajustes → Perfil descargado → Instalar.
- Comprueba que el filtro funciona abriendo https://test.nextdns.io en el teléfono.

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

Se generan con `node scripts/make-icons.js` (ya están incluidos en `public/icons`).
