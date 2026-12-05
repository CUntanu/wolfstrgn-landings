# Suscripción WOLFSTRGN | borrador sin publicar

Los dos botones usan exactamente una URL en `NEXT_PUBLIC_SHOPIFY_SIGNUP_URL`.
Solo se admiten páginas HTTPS de Shopify de WOLFSTRGN. Si falta la URL verificada,
la vista no recoge correos ni abre el popup. No hay POST a Shopify desde la landing,
registro automático, token inventado ni un mensaje de alta antes de confirmarla.

**Shopify Forms:** admite una página alojada en un tema compatible y una casilla de
consentimiento, pero la documentación consultada no confirma la doble confirmación
para email de esta app; sí documenta el estado pendiente para SMS. La guía de
Shopify advierte que algunas apps marcan como suscrito sin doble confirmación.
No instalar ni activar Shopify Forms sin verificar este requisito y contar con permiso.

**Alternativa sin app:** `newsletter-shopify.liquid` es un borrador de formulario
nativo para una plantilla de página del tema de Shopify. Según Shopify, el formulario
nativo de la tienda envía su propio correo si está habilitada la doble confirmación.
El navegador exige la casilla y el alta sigue requiriendo confirmar por correo.
El tema aporta la protección antispam; nunca simular ni desactivar sus controles.
No se ha instalado ni desplegado el fragmento en la tienda.

En una vista previa del tema que renderice la página, usar su URL real, comprobada,
solo en el entorno Preview de la landing. No publicar el tema ni la landing durante
las pruebas. Probar sin casilla, con email inválido y con el correo autorizado:
desde el primer enlace, anotar el ID único y el estado pendiente, verificar recepción,
confirmar el enlace y comprobar `SUBSCRIBED` en Shopify. Repetir desde el segundo
enlace y comprobar que el ID y el número de contactos no cambian. Registrar cualquier
fallo o desafío en lugar de simular un resultado.

Fuentes:
- https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/inline
- https://help.shopify.com/en/manual/promoting-marketing/create-marketing/forms-app/settings/all-forms
- https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management
- https://shopify.dev/docs/api/liquid/tags/form#form-customer
