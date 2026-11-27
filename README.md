# Balance

App web personal para organizar ingresos, gastos, ahorro y gastos diarios por mes. Los datos se guardan en el propio dispositivo (localStorage); no hay servidor ni cuentas.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `balance`).
2. Sube todos los archivos de esta carpeta a la raíz del repositorio.
3. En el repositorio: Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, carpeta `/ (root)` → Save.
4. En un par de minutos la app queda en `https://TU-USUARIO.github.io/balance/`.

## Instalar en el iPhone

Abrir la dirección en Safari → Compartir → "Agregar a pantalla de inicio".

## Privacidad

Con una cuenta gratuita el repositorio de Pages es público. Por eso el código no incluye datos personales: los montos viven solo en el teléfono. No subas respaldos `.json` al repositorio.

## Actualizar

Cuando cambies el código, sube también el cambio de versión en `sw.js` (`balance-v1` → `balance-v2`) para que los teléfonos descarguen la versión nueva.
