# Tutorial de Angular — Actividad 2 (Desarrollo de Aplicaciones en Red)

Este es el tutorial navegable de Angular que he construido con el propio
Angular: es a la vez el tutorial escrito y la aplicación de ejemplo de la
actividad.

## Ejecutar en local

```bash
npm install
npm start
```

Abro `http://localhost:4200`.

## Generar la build de producción

```bash
npm run build

```

El resultado me queda en `dist/angular-tutorial/browser`.

## Desplegar en GitHub Pages

1. Creo un repositorio **público** en GitHub (sin README, con `.gitignore` de
   Angular — ya lo tengo incluido en este proyecto).
2. Subo el proyecto:
   ```bash
   git init
   git add .
   git commit -m "Tutorial de Angular - Actividad 2"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```
3. Instalo y configuro el paquete de despliegue (una sola vez):
   ```bash
   npm install -g angular-cli-ghpages
   ng add angular-cli-ghpages
   ```
4. Despliego (el nombre tiene que coincidir EXACTAMENTE con el del
   repositorio):
   ```bash
   ng deploy --base-href=/TU-REPOSITORIO/
   ```
5. En GitHub: **Settings → Pages**, compruebo que la fuente es la rama
   `gh-pages`. La URL pública queda en
   `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.
6. Repito el paso 4 cada vez que quiero publicar cambios nuevos (trabajo
   siempre en `main`; la rama `gh-pages` no la toco a mano).

## Después de desplegar

Sustituyo las dos URLs de ejemplo (`https://TU-USUARIO.github.io/...` y
`https://github.com/TU-USUARIO/...`) por las reales en:

- `memoria.docx` / `memoria.pdf` (apartado 4, "Dónde está publicado").
- El PDF final que subo a la entrega.

## Estructura

```
src/app/
  app.ts, app.html, app.css      componente raíz y navegación general
  app.routes.ts                  tabla de rutas de las 6 secciones
  components/
    navbar/                      menú superior con el contador de progreso
    inicio/                      página de portada (ruta "/")
    justificacion/                apartado 1
    instalacion/                  apartado 2
    primeros-pasos/                apartado 3 (incluye la tarjeta-contador)
    utilizacion/                  apartado 4
    funcionamiento/               apartado 5
    conclusiones/                 apartado 6
    tarjeta-contador/             componente reutilizable de ejemplo
  services/
    progreso.ts                  servicio de progreso (signals + localStorage)
```
