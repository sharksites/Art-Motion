# Art & Motion · Auto Detail Studio

Demo comercial de alta estética automotriz. La marca, dirección, teléfono, horarios y precios son ficticios. Las fotografías son ilustrativas y no representan trabajos del estudio.

## Concepto visual

Una identidad oscura de inspiración automotriz, con acento rojo cálido, fotografías cinematográficas y títulos condensados en Barlow Condensed. Manrope se utiliza para lectura y navegación. Las fuentes y fotografías se incluyen localmente.

La marca utiliza un monograma AM. La portada incorpora movimiento sutil con el puntero en equipos compatibles. La navegación muestra el progreso de lectura y la sección activa.

## Archivos

- `index.html` contiene la página, estilos, animaciones y lógica de interacción.
- `config.js` concentra los datos personalizables.
- `assets/` contiene fotografías, fuentes y licencias.
- `.nojekyll` indica a GitHub Pages que sirva los archivos estáticos.

Puedes abrir `index.html` directamente en un navegador para ver la página. No necesitas instalar dependencias ni compilar.

## Personalizar

Abre `config.js` con un editor de texto y guarda los cambios en UTF-8.

1. Modifica `nombre`, `firma` y `descripcion`. Para usar un logo propio, coloca el archivo en `assets/` y escribe su ruta relativa en `logo`. Vacío conserva el símbolo integrado.
2. Ajusta `colores` con valores hexadecimales. Algunos degradados y detalles de contraste se definen en el CSS de `index.html`.
3. Actualiza `direccion`, `horarios` y `telefonoVisible`. Para una demo conserva los avisos de datos ficticios.
4. `whatsappNumero` está vacío de forma intencional. Los botones abren WhatsApp con el mensaje y el selector de contactos. Para dirigir solicitudes a un negocio real, escribe su número verificado con código de país y solo dígitos. Modifica `mensaje` para cambiar el texto inicial.
5. `mapsUrl` e `instagramUrl` abren las páginas generales de esos servicios. Sustituye las URL por enlaces del negocio cuando corresponda. Deja `""` para ocultar el enlace.
6. En `fotos`, cambia las rutas por archivos propios guardados en `assets/`. Se admiten rutas relativas al sitio. Usa imágenes horizontales de buena resolución para portada y cierre.
7. En `servicios`, cada elemento tiene un `id` único, nombre, descripción, clave de foto, categoría e icono. Las categorías disponibles son `limpieza`, `correccion` y `proteccion`. Puedes reutilizar claves de foto. Los iconos disponibles están definidos como símbolos `i-*` en `index.html`.
8. En `paquetes`, cambia nombre, subtítulo, precio, moneda y los identificadores de servicios incluidos. Los identificadores deben coincidir con los de `servicios`. Los precios siempre se muestran como ilustrativos.
9. En `galeria`, elige claves de `fotos` y títulos. Las imágenes de stock son independientes y no constituyen comparaciones verificadas de antes y después. Para mostrar casos reales, utiliza fotografías propias con autorización.

## Publicar en GitHub Pages

1. Entra en [GitHub](https://github.com/) e inicia sesión.
2. Crea un repositorio nuevo con **New repository**. Para usar Pages con GitHub Free, elige un repositorio público. Inicialízalo con un README si GitHub lo solicita.
3. En el repositorio selecciona **Add file → Upload files**.
4. Desde la carpeta de la demo, arrastra `index.html`, `config.js`, `README.md`, `.nojekyll` y la carpeta completa `assets`. Si ya existe un README, sustitúyelo con el de la demo. Los archivos deben quedar en la raíz del repositorio, con `assets` como subcarpeta.
5. Confirma la carga con **Commit changes**.
6. Abre **Settings → Pages**. En **Build and deployment → Source**, selecciona **Deploy from a branch**.
7. En **Branch**, elige la rama que contiene los archivos, normalmente `main`, y la carpeta `/(root)`. Pulsa **Save**.
8. Espera a que termine la publicación. En **Settings → Pages** aparecerá el enlace del sitio, habitualmente `https://usuario.github.io/repositorio/`.
9. Abre el enlace y comprueba la portada, el menú, las fotografías y los botones. Si modificas archivos, vuelve a confirmar los cambios en la misma rama.

Consulta la [guía oficial de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Pages publica el sitio en Internet. Revisa los datos antes de subirlos.

## Validación y límites

La demo incluye navegación adaptable, animaciones de entrada con respeto por movimiento reducido, galería ampliable y enlaces de contacto con texto prellenado. La cita requiere conversación y confirmación directa.

Para la revisión final, abre la página publicada desde un teléfono y una computadora. Prueba el menú, la navegación a cada sección, los botones de paquetes, las flechas y cierre de la galería y los enlaces externos. WhatsApp necesita una aplicación o sesión compatible. No se incluyen cuentas, paneles, pagos, bases de datos ni reservas automáticas.

## Fotografías y fuentes

Fotografías de [Unsplash](https://unsplash.com/license), incluidas para esta demostración. Revisa las condiciones aplicables antes de reutilizarlas en otros proyectos. No implican relación comercial con las marcas visibles.

La imagen del recubrimiento cerámico procede de [WAVYVISUALS en Pexels](https://www.pexels.com/photo/applying-car-cleaner-on-blue-sponge-20051453/), bajo la [licencia de Pexels](https://www.pexels.com/license/).

- [Portada y acabado · yokatan](https://unsplash.com/photos/HkvkOYbmGVc)
- [Proceso · Zac Nielson](https://unsplash.com/photos/CsZjHjFN3N8)
- [Interior · Muhammad Saad](https://unsplash.com/photos/_vmBjTG5L1g)
- [Motor · Nejc Soklič](https://unsplash.com/photos/W1Kwuc0n_0Y)
- [Habitáculo · Ajeet Panesar](https://unsplash.com/photos/hzk_a7NxcOY)
- [Suspensión](https://unsplash.com/photos/RDhXpNrafIU)
- [Lavado · Andre Tan](https://unsplash.com/photos/pRppMPh4Zho)
- [Pulido · Zac Nielson](https://unsplash.com/photos/q94A6k81lAQ)
- [Gotas · Tuomas Nylund](https://unsplash.com/photos/fi9zsbf3f5Y)
- [Preparación · Vladyslav Lytvyshchenko](https://unsplash.com/photos/9-muyFk7RC4)
- [Cierre · Tyler Casey](https://unsplash.com/photos/N--Yu_ZYTwk)

Barlow Condensed y Manrope se distribuyen bajo SIL Open Font License. Los textos de licencia están en `assets/barlow-OFL.txt` y `assets/manrope-OFL.txt`.
