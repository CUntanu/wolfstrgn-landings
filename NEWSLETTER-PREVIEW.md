# Suscripción | vista previa (no publicar todavía)

El formulario principal y el popup comparten el mismo componente y el POST local
`/api/newsletter`. Se mantiene el consentimiento explícito y no se envía el formulario
de tema de Shopify: esa ruta exige su propio CAPTCHA. No se toca su configuración.
El endpoint usa Vercel BotID en Basic (no activar Deep Analysis) y Shopify Admin GraphQL.
El email existente se reutiliza y la interfaz únicamente confirma después de leer
`SUBSCRIBED` desde Shopify. Una suscripción pendiente no se confirma ni se convierte
automáticamente. Ninguna clave debe estar en el código ni en variables públicas.

Antes de habilitar en Vercel Preview:
1. Comprueba en Shopify que la confirmación doble de marketing está desactivada.
   Si está activada, **no la desactives ni habilites este flujo**: se requiere
   una integración que envíe y confirme el opt-in doble, o un formulario nativo.
2. En el proyecto de Vercel que tiene el dominio go.wolfstrgn.com, guarda en
   **Preview** solamente: `SHOPIFY_NEWSLETTER_OPT_IN=single` y
   `SHOPIFY_ADMIN_ACCESS_TOKEN` de una app instalada para esta tienda con
   acceso autorizado a datos protegidos de clientes y scopes
   `read_customers` y `write_customers`. No pegar claves en chats ni GitHub.
   Para una credencial de corta duración, no promover a producción: habilitar
   su renovación segura primero.
3. Volver a desplegar la rama de prueba. Verificar que BotID Basic protege el
   endpoint (una petición sin verificación no escribe en Shopify).
4. Usar únicamente el correo de prueba expresamente autorizado. En la primera
   prueba registrar desde el formulario principal; verificar un único ID y
   `SUBSCRIBED` en Shopify. En el popup repetir con ese mismo correo y verificar
   que se conserva el ID. Comprobar ambos mensajes de confirmación, que al
   desmarcar el consentimiento no hay POST y que un fallo no redirige.
5. Presentar resultados y solicitar aprobación antes de publicar en producción.

GitHub Pages no ejecuta POST. Su workflow manual sigue generando `out/`, con el
registro desactivado solo en esa versión y sin modificar la producción de Vercel.
