# Sportium (Ionic Angular + Capacitor)

App Ionic con `ion-header` (arriba), `ion-tab-bar` (pie) y, entre ambos, la web parcial de Sportium España
(`hideHeader=1&hideFooter=1`, ver `src/app/sportium-url.ts`). Tabs en `src/app/tabs/tabs.config.ts`.

```
npm install
npm run build
npx cap sync android
npx cap open android      # Android Studio (requiere JDK 21)
```

## Cómo se muestra la web: webview nativo (no iframe)

`src/app/web-view/web-view.page.ts` abre un webview nativo (`@capgo/capacitor-inappbrowser`, `openWebView`)
con `x/y/width/height` iguales al rectángulo de `ion-content`, de modo que queda **dentro** del contenedor
entre el header y los tabs. Se cierra al salir del tab y se reposiciona (`updateDimensions`) al cambiar el tamaño.

### Comparativa y limitaciones

| Tema | iframe | webview nativo embebido (elegido) |
|---|---|---|
| CSP / X-Frame-Options | **Bloqueado**: sportium.es responde `content-security-policy: frame-ancestors 'self' *.sportium.es`. El origen de la app (`https://localhost` / `capacitor://localhost`) no está permitido. | No aplica: no es un iframe. |
| Cookies / sesión | Cookies de terceros (SameSite) bloqueadas en iframe. | Webview propio: cookies de primera parte, pero **aisladas** del webview de Ionic. El token temporal (caduca en ~5 min) hay que pasarlo por URL o con `executeScript`/`postMessage`. |
| Navegación | Enlaces dentro del iframe. | La navegación ocurre dentro del webview nativo; el botón atrás del sistema no lo controla Ionic. Los enlaces externos se abren en el mismo webview. |
| Scroll | Scroll del iframe dentro de `ion-content`. | Scroll propio de la web; `ion-content` no hace scroll. |
| Layout | Parte del DOM de Ionic. | Es una **capa nativa por encima** de la app: se coloca midiendo `ion-content`; cualquier overlay Ionic (modales, toasts) queda detrás. En rotación/teclado hay que reposicionar. |
| Navegador web (`ng serve`) | Bloqueado por CSP. | El plugin solo hace `window.open` (pestaña nueva); el embebido solo funciona en dispositivo/emulador. |

**Menú lateral (`ion-menu`)**: como el webview es una capa nativa, el menú quedaría detrás. Al abrir el menú se llama a
`sendToBack()` (el webview pasa detrás de la capa Ionic, que se vuelve transparente con la clase `web-view-behind`) y al cerrarlo a
`bringToFront()`. Así la página queda a su tamaño real y el menú se dibuja encima. Verificado solo en Android; en iOS no probado.

Alternativa solo-Android probada en teoría: `server.hostname = 'app.sportium.es'` en `capacitor.config.ts` haría que
el origen coincida con `*.sportium.es` y permitiría el iframe, pero en iOS el esquema no puede ser `https`, así que no es multiplataforma.

## Estado de verificación

- Android (emulador Pixel_10, Capacitor 8): header Ionic + web embebida + tabs visibles; cambio de tab navega a otra URL.
- iOS: **no verificado**. El plugin soporta `x/y/width/height` también en iOS.
