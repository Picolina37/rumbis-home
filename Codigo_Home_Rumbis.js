/* ================================================================
   RUMBIS · HOME COMPLETO · v2.7
   ----------------------------------------------------------------
   v2.7: velocidad. El segundo banner espera a que se lo necesite (antes
   bajaba junto con el primero y le sacaba velocidad a lo primero que
   se ve), el isotipo pasa a una versión liviana (de 285 KB a 25 KB) y
   los 4 banners pasan a WebP (casi la mitad de peso). Sale el botón
   flotante de WhatsApp propio: el tema ya pone uno y se veían dos.
   Cortina: si la etiqueta de GTM tapa la página mientras carga, el
   código la destapa (clase rh-on o rh-listo en <html>).
   v2.6: correcciones de la planilla "Diseño HOME". Arriba, al estilo
   Puck: menú hamburguesa a la izquierda y RUMBIS al centro, y el hero
   pasa a ser un carrusel de 2 banners (foto con el texto incluido,
   una versión 2.6:1 para compu y otra 3:4 para celular). Categorías
   en carrusel con fotos nuevas y solo el nombre abajo. Fondos blancos
   donde lo pide la planilla y los corales pasan a verde oscuro.
   Comparador en bordó con 4 productos (se suma la correa de 3 m).
   El cupón pasa a "dejá tu mail y recibí 10%". Pie de página blanco
   y más corto. 2 videos nuevos: los .mov se piden a Cloudinary como
   .mp4 para que anden en todos los celulares. La sección "Esto es
   Rumbis" queda apagada (se prende desde el panel).
   v2.5: el hero muestra el perrito del logo en grande (sale la foto
   de la chica corriendo) y el texto del hero ya no pega contra el
   borde en el celular. El pie de página nativo queda oculto de
   verdad: el tema lo volvía a mostrar con una regla CSS propia
   (display-when-content-ready) que le ganaba al ocultado anterior.
   v2.4: fotos nuevas de las 6 categorías (animales, formato 3:4).
   v2.3: las fotos de productos se leen en alta (antes tomaba la
   miniatura borrosa que Tiendanube usa mientras carga) y las fotos
   de categorías de Cloudinary se recortan solas a 3:4 y se optimizan.
   v2.2: "Rumbis en movimiento" pasa a ser un carrusel INFINITO con
   12 videos de Cloudinary, siempre en silencio y en loop. Se puede
   arrastrar, tiene botón de pausa y solo reproduce lo que está en
   pantalla. Cloudinary entrega una versión liviana (720p, sin audio)
   y la portada de cada video; si falla, usa el link original.
   v2.1: sin negros (pasan a borgoña oscuro #6E313C), header blanco
   con logo y elementos borgoña, y letra blanca sobre fondos oscuros.

   QUE ES ESTO
   Un solo archivo de JavaScript que reemplaza la home de rumbis.com.ar
   entera: barra de anuncios, header con menu lateral, banners,
   categorias, varios carruseles de productos, prueba social, bloques
   de marca, comparador, FAQ y pie de pagina nuevo.

   ESTRUCTURA
     anuncio > header > banners > categorias > sellos > favoritos >
     cinta > videos > numeros > mensajes de clientes > como elegimos >
     comparador > FAQ > mail con 10% > footer

   LO IMPORTANTE
   Los productos NO se cargan a mano: el archivo LEE los productos
   reales que Tiendanube ya muestra en tu home (foto, nombre, precio
   y link) y los reparte en cada carrusel segun palabras clave.
   Si cambias precios o subis productos nuevos, el home se actualiza
   solo. Si un carrusel no encuentra productos, no se dibuja.

   DONDE SE PEGA
   Se sube a tu GitHub (Picolina37/rumbis-home) y se llama desde la
   etiqueta "Home Rumbis" de Google Tag Manager (GTM-WMMD9WGG) por jsDelivr,
   fijada a un commit:
   https://cdn.jsdelivr.net/gh/Picolina37/rumbis-home@COMMIT/Codigo_Home_Rumbis.js
   Cada vez que subas una versión nueva, cambiá COMMIT en la etiqueta por el
   código corto del commit nuevo y publicá el contenedor.

   SEGURIDAD
   · Solo se activa en la home. En producto, categoria o carrito no
     hace nada.
   · Si el home propio no llega a dibujarse, a los 2 segundos vuelve
     solo el tema original. Nunca queda la tienda en blanco.
   ================================================================ */
(function () {
  "use strict";

  /* Carpeta de GitHub desde la que se cargó este archivo. Los banners
     se leen de ahí mismo, así no dependen de ningún sitio externo. */
  var REPO = (function () {
    var s = document.currentScript, m = /^(.*\/)Codigo_Home_Rumbis[^\/]*$/.exec((s && s.src || "").split("?")[0]);
    return m ? m[1] : "https://cdn.jsdelivr.net/gh/Picolina37/rumbis-home@main/";
  })();

  /* ==============================================================
     PANEL DE CONFIGURACION · EDITA SOLO ESTE BLOQUE
     ============================================================== */
  var CFG = {

    soloEnHome: true,
    ocultarTema: true,
    leerProductosDelTema: true,   /* true = usa tus productos reales */

    /* --- MARCA (datos reales de tu tienda) --------------------- */
    marca: {
      nombre: "RUMBIS",
      /* LOGOS. Vienen incrustados en el archivo, así que funcionan
         sin subir nada a ningún lado. Si algún día querés cambiarlos,
         borrá el texto largo que empieza con "data:image..." y pegá
         en su lugar el link de tu imagen (https://...). */
      isotipo: "https://i.ibb.co/nsQfYpQs/isotipo-blanco-1.webp",
      logo: "data:image/webp;base64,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",
      /* LOGO DEL HEADER: solo la palabra RUMBIS (sin la frase de abajo),
         en blanco y con fondo transparente. Para cambiarlo, mismo sistema
         que arriba: "data:image..." o un link https://... */
      logoHeader: "data:image/webp;base64,UklGRhAWAABXRUJQVlA4TAMWAAAvwUIkEM9GNG2T/5+eG1PT8z//AoISiUIAARCAhgNlAAAYKjeP3P3D8Lj9//qk///dxkZ3CCZht0/swCT0aYLddNgdL9GnWNjdSImELU/AQBFBQumJjO329wx93O7xeDDfGdH/CYD/N6HLX3Gni9624C+7Ptzavb6/a0863vRhG04Xf+nEX36vzDq2JFjfa3Meu3rvnbx/Gy34u00f8s6lRQY7ailHGidwUz+nnlxHrbrRgLRtTw6G+4K1gZuA8H+qkNb04tgGf10PDmqlt+fIQQ6egTsvVliQaX3hvjkBKqMThtgFZOlC4cmNtU/E8QJk2vX6+DoP4NV/6f1OZPr+5vohwLO3bPh2tHL6LQcPzvzDDxQZkc/mvN1L+3CEUjTWvX+TuGSEA2eDi+tq62rran5Z/aW6pvKptyTmvKmurVGcxtGEXQWtyN70NM6ZB/3UpFbksCJjHkeJKEeTsf304fiF4/x4Cr6ChMZkB37ctmWWmpDrd1ej/dXkly1Pdk/z5civEwk7QJIxSFnCzfxdL5DXF5tcmY078hU5/XJuMze3JNGzqe5Nzu3xfXmBYxSYAJw6RFz+hD2b+EHE96fm6tTGuuXAkj68DEJSgySWk7zgZPj2TuQ5dzGbwXs+IWI3H4h4ZT4nl6XS88/7m0Y7cnGFJImP0J0FRhS1NnOTXn0QMXtTCB9uiCZlFpBkNEkhF94b3iDnpsNDGETkISIakd/PO4ZycUZCiNh0PsyJgzskiTwErS1Csa+vcFAhxJod/XhwQVJZLCF5ycOQiyjgdw+yS9+R/9IwHq7LCRGNy5yYXRLDYzVK8MZYNUJsSODAXWYrSYo52NCCYq6nGfcMxTznze6CtBBrt+oYXRVi5UeUYne6rxphV+EEreW1rQUF/brLmWDaHRT19FAVQ3weIRU7gEEXUJov5qkR4ufNBk3llYkCpyqb9grFfT1SzbAx2VUiYLeiBCVae8ygRojbdBoq+CaK3LlfyaQcFPnVHDVDvD5FIttRspdHqhLe8tVMAVdQYBMirvm9YfkodslUVcP6UFkYcltkgzeHqhLmjNNI3lko+seo3/E+haIXjVE1/LhQDoF3UcIvZqgSvgjURO6nUPyiIb+xB8V/OErV8FO4DALvo5T/na1KWKWJ9qMMj/9qdK0E8LxB1bB8jHj2d5HH5tJbRxNWLw1fMD8yOm7vsbLvHODbsfyYZYJvHLXPOpRjpJUeoB2luE/d8KuTcDnI+uOZ8AAgtB8dm2thhJ/CuPksgKWNDlM0z/hXkrjnBNarUY71UZy1yQb3GATb2c7C3JoV7QkMvQb9U8EE7wRwUjt+bN8gf+YjRo4aGzoj/O/TWVXIuG2x1rmK7Lu+fSp7WfnleycbXGU1sopRV1vTi9cVVd8tzPC5F1dnxwb17e/PrV//4dOWJv4n82M7C4wWawmyvLUWmDsO2/KYBV7j5DXwbQict6uICT4J1jYpJibmTyXzQvvroWevGdsfvu2y6iYptNqF9O1lZ6OH6KBn54CQs/nNTPAUVztAzCEbr3+ke+wj0oBCus7rEc7ApW9CGQNcxUc1AOg5sh4Uc8jCANM1TZ9mZNhZmBAEyqP+8wWpowD6VJAV7HbXgVK3uUdfscDxPKUJAgAj0kqpcK9IGUiesxD49TlQT1c7kYv3IOSc2wyaxmkY3QGkb8+c7wW0o458J7oHkIDEzzf4Am1gcgWDXJ52iOEM1v6hVUS1fuL81UxVdTgIeDaMLifDMy481IoBvqnvyfBGgHaZ3UFmfhTvAwDgQAEw7dJPku4h8IymMs0LKHVgPXEzHUZzlCbGr/vtbCbBI+LkI3H1eCfgWQfQ79BPKnMiD/WCAEx5RYbztctRpDbfBbZeJ8wUuGKIieTxRGAb9ZnsFUfbxQLYWEvSKIwXEj8LBv4dDpmI8I0bB1XCgON1steaZbmFyrgMmI/4RlGZjpTpnsB6YA4VJvGTJhqMrqPAKCH0AC+IbjiCkNEWIrwmM/C9SPVjjlZJR+Kq5QZ2sLyCAMsJGtKdgf2YXKpretWAxZ8pTgoBMKiZ5ulUENOQRFXaX2bQ9wERPtQooZ+ITMuBywX1BJQH9cDjmBKipgXqAZspGh3F2IqkDX+BsOlEuFVq4PmRqMtbmxxA4iTgdB0PmYHA5/RaGswE0KuFLpMAxwjhm0WTBOI6XSR6Eiw1WPqVBhM0ifdrotPA7XF2WUHAox0AbKqn+dIfCGUFQxoJNgoxqZ7kgaNAMLSKpnud3OAwUaUmWYa0hf358Spk9W0ZgI6DHvfT4CYVgVSC20JsQsrmqSB0GA3el9zg5zQYqEUuE0UBxws72Fh264Hf4DKaXFcVcetU1iLEWZKTIPhdGuNYuUEs0RoN4ltGc8OOJ88LbN6FABi4gYU034eqCDzpVoQieOSSrBBtTDMJLpGc40OaSg0Si6QmHXAdwiYa+M5BNCvDQ2oyEpVPE6C/maIJhN9LUyM52EvT7KY9jtPcB751N1k8DeIs3oSUN9TEt1vZTAGGIOV98SKNJB0ukgv9QIKTNIdTIUn7HM5gGotY4NznMclbXxWBUmXzBJhIEiOe020SDJccZNLEaY7QBpIC4L6SrmMEb7CT5OccNbmkLEqAcJK+4sEamhOyW01zTXNsQtId/KXRXTVwN6eeAreryU5liwVYRQISHPyV5F/ZDftEUqnTGudJvo3jL4AuDLj3vk1yX01WK1sqwFZJwWWSbtnBLRL01hqlJNkgYBWVCQSMI/mqJvOVLRMgmeKHFFaQYF/ZHaIZqDWaSTJEOEdVJsI8ErRTkSkySKNoloAdjKSZLLtBNJs0RjCS+okwmipGBKghma4ic5RNFGAtBUoAwK2IJFl2fjRJGmMWjbsI/lSThCgmiVaRhcpGC7BMVnCe5IrsHFpIDmqMJJJKvQhQT/PDTYgTJEdVZLOyIAHmkjhI4STJW9nBC5ILGuMSyQ0QsoDmAwgZQ/JERY4qMvoKMI5klhQ2VncS3JXeFZIcjfGcJFWMMzTZYowi+aYi9xRVOAjQn+SkFBymTp00XPEk6R0geaMxGkkWiJFCc0IMZxJUD90HRddBAMdGiio3GbCWVQJJtcZA0uFiLKWJFQO6VG0kKt4uApRT4CqttpGkQQMFiDGLZokg7STOqrFY2Uohikmu6TVaNIlJWwygATEdaPqIYXeHZLJqtCsDIaJIMA1A11vo0hYhEjHQ+Imhu0UySy1CUfFrMcZ0k5SHgeRlFaN9xkrEjsZbDLhOEqUGDgCBD5RtFMM+lwSfTtFkq0g6tcV0iQCNpyBXSFaqAQBsReV9xIAkGiyYq8XWkRi1xQLZuQtykWSTOkx+o6wEBAk10mDpGg22haRNWyySnZsgmSTxqjA4FxWbokRxziTChvN9NFcCSYu2WCw7V0HOkSSpwfB7qDwfRIGJVIhvU7w0VjJJk7ZYop2SVcDtNCo37xIH3pMhfk9111TvSTK1xUqSVpk4CnKGZCcPOwWbX4qEl90FGvYV0UyEiCUxHtqphiTddrVdDLee3K5UI2HVdBAI9iPjm3vn+mkiuzaSVNvVbjF6nHYoD0ljQSj/i4hoYYCI34sORQ7XPMPMJEttV1sFsRux9mI10mY4iQWTypDLpg9Z+6IGaZjVSDrednXY18nAmd47ePSFvBqkvuMPgkHUv1z8+lXeuYTZA3Ta4xJJq4/tquF+YVFxJbcfa77/QLaFg0E4iG7g6ZeWsoLMxDn9NUQVSS3YriR7cxJIQL+0iL/ffH5n37KxHurngqQf/5C86QMyAIhoEafn+rI9i/up2haaRU7ap9kG8G0DMOQM4Gm3WD2/SBumVk73aMbDn4/2izNBIm5ryqyaxbK+vGO6kwpNQewkMHr98Wh/sAjYcgcwM7MR5diUnTZRrzb/IHYTFMAfjrad851BNgDTTrVLARFbbiT6WRnUYlIjkm79o9F49i/o0Uk24B5xwNKTWTBEfL5vCFDLKANpB/zRQPz0IGKCBzAWAwCmbLxZj5J8m+qvFivaaV7BHw5E7M5Z11dKAN4L9j9ulgJi4WoXdXiAtKl/QBCx6USwlKyHhRe2yABNu/3V4K6ZptZDE33p/SF23fCVlHW/vzMqhEPEkfKbZ0baq/CnBLFwtaO0erRLO3S1pNYs0ssNslvRhLRfF/xBwY7dflKz1geMCVt4K+d17U9lFh6wJkZeBgCIrELik3Y2rk65IF4ZDqCT2m+6Bk6YeSPrRU3Xrzj9sFJaABDbhMStYWDbytm0clXMWn7Xb4pNTN2x80OjhQ7vDgFKKf3aY8jk2UcycyuNnGDVXAC9nPwykPyCs41rGwjqPmXbEyrMGaoyv/QYtiB2XzsPmB8Cvy2PgGW5SP4mFGxcO0WxDplZTYMXPVXJWg/6SdseNbHCDCcZBT1AhqfA1pUiEgAsrSTBA6rVc5/lxxh9mcqq2JE7/9hyZHnfk8hBZqtJCnj4pNnSBANYWUuBM3pwUCvriAIWWM4qvy9P9n5zTrxHtu/CQH3W2FoMkTfNBHf6Wv22+gBMu9BBZ5zOCB9czr97n/mDrOy8otcfviD79aBC60ge2zIABl4mwDgAO7UDh8XPyDCHlVyTHNVoI0mebQNGHSXIDwKFKqQDgJA0MxX6qcc1oLeX2VaSLBsHGAqVmVJVr+e0OqpNqpHpwkAvs0SSu7YOCK1VhG902gA2dxA9UQnzqQBgaEejl0QKyXWbB8Qqw+kaAZJ/0rQ5qMM5YKqjsZdEGskV24fza2UJ2sAeHHNocJgaGNcAW7tPJBGSuEOynYd3vTyYh2hRYNQGADCwkma7CuROAtb/kqyTRDHJZhvIkDJUavbQCnCG5oz0OpMCgHkeyWE5ONSSRNhAYJ8inKoZ5hpJCiT35cRS4PAcyX05DETSkbaQacpSNINXCUml1KovhAOXKSRv5RBG42EL8epQdFczwEmSVnl1vdoz0R74XETSGSCFVBqwhcBrRVXaYSMJyir/9NQBYG3gYQKiWRkulIHuNkmDbeSaIrMUnOUwW0XeDwWeQxBNBDtk4FFK8so2ckwR8ma35SsSHnCWwgT+2sTBQq4MH5BUBtFImsRFRe8vTlkIZ7AAKWtBiv1IzGyS9sTt3M5897bbFgpTLE+QRRMogYM0UbaRWOGmkBhdpTCApItJhR74DHxIgZ2jedpBs1e8wGck3QNtI/HCDSbBcVIYTNLIpBx4nV9NgfkhHM2iqfURbh2SvgfbyDbh3OtJ1kphEkkpk2puIM5Cgekc+X8iwXDhrtNcsZEcEw6ekJzTySCG5IEE9AAuV0g6YviByzSXvAWbVUOzxkZyQ7x0ko8jZHCYJF0C1kMfUWDlTH420+AawR4iafMg24hDsXhrSHCtDB6QrGXSwI0TwFIzBd7WcTOb6JJYHkj7HmwjnuVoFm2OheSIBAyvSaYzqeIGAHTRJHiaG6cyGkwWqW8BUQwnZb2+GagcuIN2kobx4k35QaKXBegekXxZzgv8Q/R8rEBrkbYj1EayQ1mTADdJ8Ih4h5GyBqQBI0sosGIyL1N/0OAlgzDTK4iuOdhG3F8qeyxAJE3rMNEG1KGFIF0isPYHBWZ6cwI5RJgkimcuEv8NtpFFqPyAAB5dJHhYtK1IOk0m9rtI2jJ42UzVvEoMr3+QuNTXNuJynyBSALhC07FYrEEvSSz2MgGfhxTYHcpJUCkRViwUIh2p08A2shKVt/YTYTIN5nkLtQtJs0AqMP1fCiycygespcLPk/kbuLeT6kOIbWTkc4J3IAJ8pMFjXgItqqMJlwwkkOAeTnzIEBdzdxrJ74JtJBPRrKhYjD0mGlwojl0ekjbpZAMZJLiTD4in69znyJVbI5K3D+bnpWbbLYM+SUhoHCeGoZwIpwtTjrT7QTrD8kiq5/IRWEqGeGciP7qtb5D+CPR+UiVgOIyUJR5iwB6q5s382QFAyGGkrZolH5hjpMBSHy4gkQE2bvPnZNoFE9JX+fWCUsSyA4DRZ36QJIAg/Z4TYfki7gAg8BISp4OE9OtJ8D98+F5hgPgsRcdON+5oI7KMhl7QdrEAYEU5kpb1EwViuoiw41gf7pYVIHHlaBkB5JDgWi7gr88sEIsOhbLRzzzRhkyzoTeUKtjkqz+RdhsIoz9JhZgxki/fxBqkTgQ5jf6XpHoMBwaAXV1MEBtubR5jT2M3MOLQ/Q5k+3ZUryhJJI/AqzVI/GaYOBDaSIaV8T4cLX2C5M8CJAUrGinwTiA7APBIZ4SI7c9vTxnd1/H3xs3dklHcgayb1kCvaC+ATgzXaUerkX4RCATrvpEhFoz348N16NkaJH8TBrKCoyS4nwN7gNE1zHpurSy+d/X06XPXcssaO/GXZjbHoHd0yn9g0KBh/A4dOjJ0zuKVZ/PqkWk5CAU3qSyIiGWrnNnZRRYhy3SQl/4OCUaxs55YxoeAtw2cZWk2KT8dIJhLJtEvu25H2rPwWZttRKZ7QGKw4C3Js1lcQEyNlO4Egs2meQMIBnNymSBic+WyeWP9dUpcQ2bGxLabkPGl0VKDNT8pMNuLC4iSUVEg2Gxa40A4GFLLyPpn9bM7Z47GxcXHxyckJNx89KL6B3L4zh/k5nmBBHfzAZurpHMvGGw2pm0gAQh7zk7MnDEgORjyiOT7cj5gdZNk8saAzaY9zQnATjwIK5ZRVihIDyKMFPhuFB8QXimVOz5gs2nYAMT8wZh78rkQCCqg30iC1334gBm58ujY2w9sNgVLQBow7GSHXOr39QM1AHhPgls4gYD7sviZAOxtF8/6gkQA9knFGAfUJJ/E8nmJaFTWFsMJwKpmKdwdCRyuJsmWib0g50l2KLkiudIIYHiJJI4ZhJbJ48ZQ4KlOLFjRgJRZE3mBgcXfhatMDAAel5PkycRVkJskaUpOS61sozewvE6yhx3YH30nh/wt9sDVO8EcEhHRpKjtFjdgWFgg2IUZwOcqkpsy0QmSTrJTyQWJvds7GNheItnIAcCos53ivU0bBCxJagUD30dIGsMNQFDqK3EaMtcDr2tI8nQScRfkPMkOJWdl9bUksh+wvkayjQuAmVd/ivX1yHBgS/JWNJhXivjz98yI+HMCPwD9kl9ZhKi7ttgeuF2lzIx4EyTSR5CziBZlu5RkSKnq9pbhemB/VYnRKpkTgInnv4nzcscAYE3yVTiI6ULKO/05Aug///U37soPT3cFjtcrQ8RHMnEW5DJSHlJyUz7nd0UGAp9nlPSYyg2A35nCThGqLqW4AnuK7lI74fwzjRR4nBsHe7Dun/K8i6OvpWHBYG3HzSyS605C6By+WQh+DNCJcbyLYoWSNHm8f3Zz37IxHmAHPdqxcz1jUmSxtGwFPTcAhvCM0h98fbkVOxwAwGBgReoLmtFvVb6Ji8aLCxyBewNIdCQQBoKoeiB0VuIM6q0DQl/gfvy+fG6+p4V7QW9xVMzlzyyMX08s9YQ/rEFrr1Za2FRd2TDKAL1Nx6Cw6OsPn31q+Q1Ld+7VA2um9oE/tfb+g5P3Zea9b/0dY0PZw38SlsyG/6M5AA==",
      /* Color de fondo del header: blanco (logo, links e íconos en borgoña) */
      colorHeader: "#FFFFFF",
      /* Color de los destacados: palabras en cursiva de los títulos,
         textos chicos arriba de los títulos y etiquetas de descuento.
         Antes era coral; ahora verde oscuro. */
      colorDestacado: "#2F4A3A",
      claim: "Todo para la vida con perro: paseo, juego, cuidado y snacks. Envíos a todo el país con Correo Argentino.",
      whatsapp: "541151092098",
      whatsappFlotante: false,   /* v2.7: el botón verde flotante ya lo pone el tema; true = suma el propio */
      horario: "Lunes a viernes de 9 a 19 hs",
      instagram: "https://instagram.com/rumbis.ar",
      facebook: "https://www.facebook.com/profile.php?id=61575780800573",
      email: "hola@rumbis.com.ar",
      cuit: "27313274034"
    },

    /* --- BARRA DE ANUNCIOS ------------------------------------- */
    anuncios: [
      "ENVÍO GRATIS EN AMBA SUPERANDO LOS $120.000",
      "ENVÍO GRATIS AL RESTO DEL PAÍS SUPERANDO LOS $180.000",
      "6 CUOTAS SIN INTERÉS CON TODAS LAS TARJETAS",
      "CAMBIOS Y DEVOLUCIONES DENTRO DE LOS 30 DÍAS"
    ],

    /* --- MENU (categorias reales de tu tienda) ------------------ */
    menu: [
      { texto: "Paseos y Viajes", url: "/paseos-y-viajes/", subs: [
        { t: "Collares", u: "/paseos-y-viajes/collares/" },
        { t: "Arneses", u: "/paseos-y-viajes/arneses/" },
        { t: "Correas", u: "/paseos-y-viajes/correas/" },
        { t: "Transportadoras", u: "/paseos-y-viajes/transportadoras/" },
        { t: "Funda para auto y cinturón", u: "/paseos-y-viajes/funda-para-auto-cinturon-seguridad/" }
      ]},
      { texto: "Juguetes", url: "/juguetes/", subs: [
        { t: "Sogas", u: "/juguetes/sogas/" },
        { t: "Pelotas", u: "/juguetes/pelotas/" },
        { t: "Juguetes interactivos", u: "/juguetes/juguetes-interactivos/" },
        { t: "Peluches", u: "/juguetes/peluches/" },
        { t: "Para agua", u: "/juguetes/para-agua/" }
      ]},
      { texto: "Salud e Higiene", url: "/salud-e-higiene/", subs: [
        { t: "Pipetas y antiparasitarios", u: "/salud-e-higiene/pipetas-antiparasitarios-antipulgas-antigarrapatas/" },
        { t: "Cepillos y cardinas", u: "/salud-e-higiene/cepillos-y-cardinas/" },
        { t: "Cuidado dental", u: "/salud-e-higiene/cuidado-dental/" },
        { t: "Paños y pañales", u: "/salud-e-higiene/panos-y-panales/" },
        { t: "Shampoo y acondicionadores", u: "/salud-e-higiene/shampoo-y-acondicionadores/" },
        { t: "Bolsas y dispensadores", u: "/salud-e-higiene/bolsas-y-dispensadores/" }
      ]},
      { texto: "Snacks", url: "/snacks/", subs: [
        { t: "Huesos y orejas", u: "/snacks/huesos-y-orejas/" },
        { t: "Secos", u: "/snacks/secos/" },
        { t: "Húmedos", u: "/snacks/humedos/" },
        { t: "Entrenamiento", u: "/snacks/entrenamiento/" },
        { t: "Dentales", u: "/snacks/dentales/" }
      ]},
      { texto: "Accesorios", url: "/accesorios/", subs: [
        { t: "Camas y mantas", u: "/accesorios/camas-y-mantas/" },
        { t: "Comederos y bebederos", u: "/accesorios/comederos-y-bebederos/" }
      ]},
      { texto: "Cursos", url: "/cursos-capacitaciones/", subs: [] }
    ],

    /* --- BANNERS (carrusel de arriba) ----------------------------
       Cada banner es una foto con el texto ya incluido.
       · imgCompu = versión horizontal 2.6:1 (compu y tablet)
       · imgCelu  = versión vertical 3:4 (celular)
       · url      = adónde lleva al tocarlo ("" = a ningún lado)
       · alt      = lo que dice la foto. Lo leen Google y los lectores
                    de pantalla: si cambiás la foto, cambiá también esto.
       "segundos" = cada cuánto pasan solos (0 = no pasan solos). */
    banner: {
      titulo: "Lo que tu perro necesita de verdad",   /* título de la página para Google (no se ve) */
      segundos: 6,
      slides: [
        { imgCompu: REPO + "banner1-compu.webp",
          imgCelu: REPO + "banner1-celu.webp",
          url: "/paseos-y-viajes/arneses/",
          alt: "Esta Navidad regalá bienestar. Paseo, juego, cuidado, accesorios y snacks seleccionados por educadores caninos, pensando en su bienestar." },
        { imgCompu: REPO + "banner2-compu.webp",
          imgCelu: REPO + "banner2-celu.webp",
          url: "/productos/",
          alt: "Elegí tranquilo, del resto nos ocupamos nosotros. Envíos a todo el país, 6 cuotas sin interés y primer cambio gratis." }
      ]
    },

    /* --- TIRA DE SELLOS ----------------------------------------- */
    sellos: [
      { ico: "envio",  titulo: "Envío a todo el país", sub: "Con Correo Argentino" },
      { ico: "cuotas", titulo: "6 cuotas sin interés", sub: "Y transferencia con descuento" },
      { ico: "cambio", titulo: "Cambios en 30 días",   sub: "Desde que recibís el pedido" },
      { ico: "escudo", titulo: "Atención real",        sub: "WhatsApp de 9 a 19 hs" }
    ],

    /* --- CATEGORIAS (carrusel tipo Puck) -------------------------
       Foto y el nombre abajo. "proporcion" = forma de las fotos:
       "1/1" cuadradas, "4/5" o "3/4" verticales. */
    categorias: {
      titulo: "Categorías",
      proporcion: "1/1",
      items: [
        { nombre: "Paseos y Viajes", url: "/paseos-y-viajes/", img: "https://i.ibb.co/ynKSH7hH/Editorial-format-white-background-20260929142534-1.jpg" },
        { nombre: "Juguetes", url: "/juguetes/", img: "https://i.ibb.co/3yDcGB6K/WHITE-BACKGROUND-EDITORIAL-FORMAT-20260929142539-1.jpg" },
        { nombre: "Salud e Higiene", url: "/salud-e-higiene/", img: "https://i.ibb.co/cKrN4FFx/WHITE-BACKGROUND-EDITORIAL-FORMAT-20260929142547-1.jpg" },
        { nombre: "Snacks", url: "/snacks/", img: "https://i.ibb.co/4w31vxQt/Editorial-format-white-background-20260929155126-1.jpg" },
        { nombre: "Accesorios", url: "/accesorios/", img: "https://i.ibb.co/fGGrb72w/Editorial-format-white-background-20260929142552-1.jpg" },
        { nombre: "Cursos", url: "/cursos-capacitaciones/", img: "https://i.ibb.co/PvnFrRrZ/Editorial-format-white-background-20260929142549-1.jpg" }
      ]
    },

    /* --- CARRUSEL DE PRODUCTOS DESTACADOS ----------------------
       El archivo saca foto, precio y link de tu propia tienda. */
    filas: [
      { id: "fav", eyebrow: "LOS MÁS ELEGIDOS", titulo: "Los favoritos de <em>la manada</em>",
        sub: "Lo que más sale de nuestro depósito todas las semanas.",
        filtro: [], max: 12, fondo: "blanco",   /* "blanco" o "gris" */
        verTodo: { texto: "Ver todos los productos", url: "/productos/" } }
    ],

    /* --- CARRUSEL DE VIDEOS (infinito) -------------------------
       Los videos pasan solos en una cinta que no se termina nunca,
       SIEMPRE EN SILENCIO y en LOOP. El cliente puede arrastrarla con
       el dedo o el mouse; al soltar sigue sola.
       · src    = link directo al archivo .mp4 o .mov (los de Cloudinary
                  se piden siempre como .mp4 para que anden en todos lados)
       · poster = foto de portada opcional (se ve mientras carga).
                  Con videos de Cloudinary se saca sola del mismo video.
       Los lugares vacíos (sin src ni poster) no se dibujan.
       Si no queda ninguno, la sección no aparece. */
    videos: {
      eyebrow: "RUMBIS EN MOVIMIENTO",
      titulo: "Un rato <em>con nosotros</em>",
      sub: "",
      velocidad: 36,   /* px por segundo. Más alto = más rápido. 0 = quieta */
      optimizarCloudinary: true,   /* true = pide a Cloudinary una versión liviana (720p, sin audio) */
      items: [
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790639083/WhatsApp_Video_2026-09-20_at_17.43.07.mp4", poster: "" },   /* 01 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790706890/0929.mov", poster: "" },   /* 02 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790707036/0929_1.mov", poster: "" },   /* 03 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790639091/WhatsApp_Video_2026-09-28_at_20.30.44.mp4", poster: "" },   /* 04 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790639093/WhatsApp_Video_2026-09-28_at_20.30.44_1.mp4", poster: "" },   /* 05 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790639096/WhatsApp_Video_2026-09-28_at_20.30.57.mp4", poster: "" },   /* 06 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790639097/WhatsApp_Video_2026-09-28_at_20.30.44_2.mp4", poster: "" },   /* 07 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790639100/WhatsApp_Video_2026-09-28_at_20.31.41.mp4", poster: "" },   /* 08 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790639103/WhatsApp_Video_2026-09-28_at_20.30.45.mp4", poster: "" },   /* 09 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790639105/WhatsApp_Video_2026-09-28_at_20.31.43_1.mp4", poster: "" },   /* 10 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790639107/WhatsApp_Video_2026-09-28_at_20.30.45_1.mp4", poster: "" },   /* 11 */
        { src: "https://res.cloudinary.com/kbekt7pq/video/upload/v1790639109/WhatsApp_Video_2026-09-28_at_20.31.43.mp4", poster: "" }    /* 12 */
      ]
    },

    /* --- ESENCIA DE MARCA (manifiesto) -------------------------- */
    manifiesto: {
      activo: false,   /* v2.6: no está en la planilla. Ponelo en true para volver a mostrarla */
      eyebrow: "ESTO ES RUMBIS",
      titulo: "No vendemos accesorios.<br><em>Acompañamos la rutina.</em>",
      texto: "Rumbis nació entre paseos, mordidas y pruebas de talle. Somos un equipo chico que elige poco y bien: si no lo usaríamos con nuestros propios perros, no entra al catálogo.",
      firma: "El equipo de Rumbis",
      valores: [
        { t: "Probado en la calle", d: "Cada producto pasa semanas de uso real antes de entrar." },
        { t: "Catálogo corto", d: "Pocas cosas buenas antes que mil variantes iguales." },
        { t: "Atención de persona", d: "Del otro lado del WhatsApp hay alguien del equipo." }
      ]
    },

    /* --- HISTORIA DE LA MARCA ----------------------------------
       Tres hitos. Cambiá los años y los textos por los tuyos. */
    historia: {
      activo: false,   /* ponelo en true si algún día la querés mostrar */
      eyebrow: "DE DÓNDE VENIMOS",
      titulo: "La historia <em>de Rumbis</em>",
      sub: "Una marca que empezó adentro de casa y creció por el boca en boca.",
      items: [
        { anio: "2023", t: "Un perro que tiraba", d: "Empezamos probando correas y arneses para nuestro propio perro. Ninguno resolvía todo: o ahogaba, o se abría, o duraba dos meses." },
        { anio: "2024", t: "Nace Rumbis", d: "Armamos la marca con una sola idea: traer pocas cosas, probadas de verdad, y explicarlas bien antes de que alguien las compre." },
        { anio: "Hoy", t: "Una manada grande", d: "Miles de pedidos despachados a todo el país, catálogo elegido uno por uno y atención directa por WhatsApp con alguien del equipo." }
      ],
      cierre: "Seguimos siendo un equipo chico. Por eso cada pedido lo revisa una persona antes de salir."
    },

    /* --- MARQUEE ------------------------------------------------ */
    marquee: [
      "ENVÍOS A TODO EL PAÍS", "6 CUOTAS SIN INTERÉS", "CAMBIOS EN 30 DÍAS",
      "ATENCIÓN POR WHATSAPP", "PRODUCTOS PROBADOS POR NOSOTROS", "MARCAS QUE CONFIAMOS"
    ],

    /* --- CARRUSEL: COMO ELEGIMOS -------------------------------- */
    marcaSlides: {
      eyebrow: "NUESTRO CRITERIO",
      titulo: "Cómo elegimos <em>lo que vendemos</em>",
      sub: "",
      items: [
        { num: "01", tag: "LO PROBAMOS", titulo: "Primero lo usan nuestros perros",
          texto: "Ningún producto entra al catálogo sin pasar semanas de uso real: paseos largos, mordidas, lluvia y lavarropas.",
          img: "https://i.ibb.co/LDDwdyD8/4-1.webp" },
        { num: "02", tag: "HERRAJES Y COSTURAS", titulo: "Miramos donde nadie mira",
          texto: "Mosquetones con traba, costuras reforzadas en los puntos de carga y hebillas que no se abren solas. Ahí es donde falla lo barato.",
          img: "https://i.ibb.co/wFsry6WH/3-1.webp" },
        { num: "03", tag: "TALLES REALES", titulo: "Que se adapte a todos los cuerpos",
          texto: "4 puntos de ajuste para que realmente se amolde al cuerpo. Si dudás entre talles, nos preguntás y te asesoramos por WhatsApp.",
          img: "https://i.ibb.co/gM32tDTG/Edit-image-with-product-reference-20260929010850-1.jpg" },
        { num: "04", tag: "BIENESTAR PRIMERO", titulo: "Siempre priorizando lo que es mejor para ellos",
          texto: "Te brindamos herramientas, accesorios y enriquecimiento ambiental, porque sabemos lo que tu perro necesita de verdad.",
          img: "https://i.ibb.co/7dDH8Qxf/Achicar-arne-s-sin-perder-proporcio-n-20260929010951-1.jpg" }
      ]
    },

    /* --- NUMEROS ------------------------------------------------ */
    stats: [
      { valor: 4000, sufijo: "+", label: "Pedidos entregados" },
      { valor: 412,  sufijo: "",  label: "Opiniones de clientes" },
      { valor: 4.9,  sufijo: "",  label: "Puntuación promedio", decimal: true },
      { valor: 30,   sufijo: "",  label: "Días para cambios" }
    ],

    /* --- COMPARADOR (estilo Wild One) ---------------------------
       ⚠️ Revisá que los datos coincidan con tus fichas. */
    comparador: {
      eyebrow: "GUÍA RÁPIDA",
      titulo: "Conocé los <em>arneses y correas</em> Rumbis",
      sub: "",
      ayuda: "Deslizá la tabla para ver las cuatro opciones",   /* texto chico debajo de la tabla ("" = sin texto) */
      cols: [
        { nombre: "Arnés H Rumbis Balance", precio: "$69.000", url: "/productos/pretal-rumbis-balance-arnes-ergonomico-en-h-anti-tirones-18naf/", badge: "EL MÁS ELEGIDO" },
        { nombre: "Arnés Rumbis Fit Control", precio: "$50.540", url: "/productos/arnes-rumbis-fit-control-naranja-1ukh6/", badge: "" },
        { nombre: "Correa Multifunción 5 en 1", precio: "$52.700", url: "/productos/correa-multifuncion-rumbis-manos-libres-doble-agarre-y-sistema-antitirones-1qcdz/", badge: "" },
        { nombre: "Correa Rumbis de 3 Metros", precio: "$32.500", url: "/productos/correa-rumbis-3-metros-paseos-con-libertad-control-y-seguridad-tager/", badge: "" }
      ],
      filas: [
        { t: "Ideal para", v: ["Perros que tiran y necesitan reparto de fuerza", "Perros chicos y medianos, uso diario", "Sumar control y manos libres a cualquier arnés", "Paseos con más libertad en plazas y espacios abiertos"] },
        { t: "Formato", v: ["Arnés táctico en formato H", "Arnés ergonómico en formato H", "Correa 5 en 1", "Correa de 3 metros"] },
        { t: "Talles", v: ["M · L · XL", "XS · S · M", "Único", "S (1,5 cm) · L (2,5 cm)"] },
        { t: "Colores", v: ["Negro-Gris · Rosa-Celeste · Turquesa-Amarillo", "Naranja · Violeta · Turquesa", "Negro-Gris", "Naranja-Rojo · Rosa-Celeste · Turquesa-Amarillo · Fucsia-Violeta"] },
        { t: "Fuerte en", v: ["No ahoga el cuello", "Liviano y fácil de poner", "Manos libres y doble agarre", "Libertad con control"] }
      ]
    },

    /* --- MENSAJES DE CLIENTES (prueba social extra) -------------
       ⚠️ DE MUESTRA. Reemplazá por mensajes reales tuyos. */
    mensajes: {
      eyebrow: "Los que nos eligen",
      titulo: "Los mensajes que <em>nos llegan</em>",
      sub: "",
      items: [
        { txt: "Chicos llegó todo hoy, el arnés le queda perfecto 😍 gracias por la paciencia con los talles", nombre: "Vicky", hora: "10:42" },
        { txt: "El juguete lleva 3 semanas y sigue entero, récord absoluto en esta casa 😂", nombre: "Juan", hora: "18:07" },
        { txt: "Gracias por avisarme del cambio de dirección, llegó igual en fecha 🙌", nombre: "Romina", hora: "09:15" },
        { txt: "Compré de nuevo, esta vez los snacks de entrenamiento. Funcionan bárbaro", nombre: "Diego", hora: "20:31" },
        { txt: "Ya es la tercera compra, nunca fallaron. Recomiendo a todo el mundo ❤️", nombre: "Ana", hora: "13:58" }
      ]
    },

    /* --- FAQ ------------------------------------------------------ */
    faq: {
      titulo: "Preguntas <em>frecuentes</em>",
      items: [
        { q: "¿Hacen envíos a todo el país?",
          a: "Sí, con Correo Argentino. El envío es gratis superando los $120.000 en AMBA y los $180.000 en el resto del país." },
        { q: "¿Cuánto tarda en llegar?",
          a: "En AMBA entre 24 y 72 horas hábiles. Al interior, entre 3 y 6 días hábiles. Te mandamos el seguimiento apenas despachamos." },
        { q: "¿Puedo cambiar el talle?",
          a: "Sí, tenés 30 días corridos desde que recibís el pedido. Escribinos por WhatsApp y coordinamos el cambio." },
        { q: "¿Cómo sé qué talle le corresponde a mi perro?",
          a: "Está la guía de talles con las medidas de cada producto. Si dudás, mandanos el contorno de pecho y el peso por WhatsApp y te lo decimos nosotros." }
      ]
    },

    /* --- MAIL CON 10% EN LA PRIMERA COMPRA -------------------------
       El mail se suma a la lista de newsletter de tu Tiendanube y en
       el momento aparece el código en pantalla para copiarlo. */
    cupon: {
      activo: true,
      titulo: "Sumate a la manada",
      sub: "Dejanos tu mail y recibí un 10% OFF en tu primera compra.",
      placeholder: "Tu mail",
      boton: "Quiero mi 10%",
      exito: "¡Listo! Este es tu código de 10% para la primera compra:",
      error: "Ese mail no parece válido. Revisalo y probá de nuevo.",
      codigo: "RUMBIS10"
    },

    /* --- FOOTER ----------------------------------------------------- */
    footer: {
      /* v2.6: el pie arranca directo con logo y columnas. Para volver
         a mostrar estos bloques, pasalos a true. */
      mostrarCta: false,         /* franja "¿Dudas con el talle…?" */
      mostrarGarantias: false,   /* barra de envíos, cuotas y cambios */
      cta: {
        titulo: "¿Dudas con el talle o con qué elegir?",
        texto: "Escribinos por WhatsApp y te ayudamos antes de que compres. Contestamos de 9 a 19 hs.",
        boton: "Hablar por WhatsApp"
      },
      columnas: [
        { titulo: "Comprar", links: [
          { t: "Todos los productos", u: "/productos/" },
          { t: "Paseos y Viajes", u: "/paseos-y-viajes/" },
          { t: "Juguetes", u: "/juguetes/" },
          { t: "Salud e Higiene", u: "/salud-e-higiene/" },
          { t: "Snacks", u: "/snacks/" },
          { t: "Accesorios", u: "/accesorios/" },
          { t: "Cursos y Capacitaciones", u: "/cursos-capacitaciones/" }
        ]},
        { titulo: "Ayuda", links: [
          { t: "Guía de talles", u: "/guia-de-talles/" },
          { t: "Cambios, devoluciones y garantía", u: "/politica-de-cambios-y-devolucion/" },
          { t: "Preguntas frecuentes", u: "#rh-faq" },
          { t: "Contacto", u: "/contacto/" },
          { t: "Botón de arrepentimiento", u: "/contacto/?order_cancellation_without_id=true" }
        ]},
        { titulo: "Mi cuenta", links: [
          { t: "Iniciar sesión", u: "/account/login/" },
          { t: "Crear cuenta", u: "/account/register" },
          { t: "Seguir mi pedido", u: "/account/login/" },
          { t: "Defensa del consumidor", u: "https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario" }
        ]}
      ],
      /* barra de garantias arriba de las columnas */
      garantias: [
        { ico: "envio",  t: "Envíos a todo el país" },
        { ico: "cuotas", t: "6 cuotas sin interés" },
        { ico: "cambio", t: "30 días para cambios" },
        { ico: "escudo", t: "Sitio y pagos seguros" }
      ],
      pagos: ["Visa", "Mastercard", "American Express", "Cabal", "Naranja", "Maestro", "Mercado Pago", "Transferencia", "Pago Fácil", "Rapipago"],
      envios: ["Correo Argentino", "Envío a domicilio", "Retiro en sucursal"],
      legal: "Rumbis · CUIT 27313274034 · Buenos Aires, Argentina",
      legalLinks: [
        { t: "Términos y condiciones", u: "/terminos-y-condiciones/" },
        { t: "Política de privacidad", u: "/politica-de-privacidad/" },
        { t: "Cambios y devoluciones", u: "/politica-de-cambios-y-devolucion/" }
      ]
    }
  };

  if (window.RUMBIS_HOME_CONFIG) {
    for (var k in window.RUMBIS_HOME_CONFIG) {
      if (Object.prototype.hasOwnProperty.call(window.RUMBIS_HOME_CONFIG, k)) CFG[k] = window.RUMBIS_HOME_CONFIG[k];
    }
  }

  /* ==============================================================
     ⛔ DE ACA PARA ABAJO: NO TOCAR
     ============================================================== */

  var PREVIEW = !!window.RUMBIS_HOME_PREVIEW;

  /* ---- 1. ¿Estamos en la home? ------------------------------- */
  function esHome() {
    if (PREVIEW) return true;
    if (!CFG.soloEnHome) return true;
    var p = location.pathname.replace(/\/+$/, "");
    return p === "" || p === "/index" || p === "/home";
  }
  if (!esHome() || document.getElementById("rh-home")) return;

  /* ---- 2. Ayudantes ------------------------------------------ */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function css(txt) {
    var s = document.createElement("style");
    s.setAttribute("data-rh", "1");
    s.appendChild(document.createTextNode(txt));
    document.head.appendChild(s);
  }
  function star(fill) {
    return '<svg viewBox="0 0 24 24" width="14" height="14" fill="' + fill + '" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z"/></svg>';
  }
  function estrellas(n) {
    var h = "", i; n = n || 5;
    for (i = 0; i < 5; i++) h += star(i < n ? "#FFAF58" : "#E4E0DA");
    return h;
  }
  /* Foto con red de seguridad: si la imagen no carga, queda la placa */
  function foto(src, alt, i, clase, ex) {
    var n = String((i || 0) + 1); if (n.length < 2) n = "0" + n;
    var h = '<span class="rh-img ' + (clase || "") + '" data-n="' + n + '">';
    /* ex (opcional): set = versiones de distintos tamaños, fb = foto de
       respaldo si la principal no carga, sizes = ancho en pantalla */
    if (src) h += '<img src="' + esc(src) + '"' +
      (ex && ex.set ? ' srcset="' + esc(ex.set) + '" sizes="' + esc(ex.sizes || "100vw") + '"' : "") +
      (ex && ex.fb ? ' data-fb="' + esc(ex.fb) + '"' : "") +
      ' alt="' + esc(alt || "") + '" loading="lazy" decoding="async" onerror="' +
      "var f=this.getAttribute('data-fb');if(f){this.removeAttribute('data-fb');this.removeAttribute('srcset');this.src=f}else{this.style.display='none'}" +
      '">';
    return h + "</span>";
  }
  var ICO = {
    envio:  '<path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z"/><circle cx="7" cy="17" r="2"/><circle cx="17.5" cy="17" r="2"/>',
    cuotas: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    cambio: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 4v4h-4"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 20v-4h4"/>',
    escudo: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'
  };
  function ico(k) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICO[k] || "") + "</svg>";
  }
  function wa(txt) {
    return "https://wa.me/" + (CFG.marca.whatsapp || "") + "?text=" + encodeURIComponent(txt || "Hola Rumbis, tengo una consulta");
  }

  /* ---- 3. Tipografias ---------------------------------------- */
  if (!document.getElementById("rh-fonts")) {
    var lk = document.createElement("link");
    lk.id = "rh-fonts"; lk.rel = "stylesheet";
    lk.href = "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..800;1,9..144,400..700&family=Manrope:wght@300;400;500;600;700;800&display=swap";
    document.head.appendChild(lk);
  }

  ["https://i.ibb.co", "https://res.cloudinary.com"].forEach(function (origin) {
    if (document.querySelector('link[rel="preconnect"][href="' + origin + '"]')) return;
    var pc = document.createElement("link"); pc.rel = "preconnect"; pc.href = origin; pc.crossOrigin = "anonymous";
    document.head.appendChild(pc);
  });

  /* ---- 4. Estilos -------------------------------------------- */
  css([
    /* ---------- variables (misma paleta de tus landings) ------- */
    ":root{--rb-vino:#944654;--rb-vino-dk:#6E313C;--rb-vino-lt:#B96A76;",
    "--rb-hueso:#FDFCF7;--rb-gris:#EAEAEA;--rb-arena:#F0CDB7;",
    "--rb-arena-sf:rgba(240,205,183,.42);--rb-vino-sf:rgba(148,70,84,.07);",
    "--rb-tinta:#6E313C;--rb-negro:#6E313C;--rb-muted:#6F6A68;",
    "--rb-coral:#F9776A;--rb-amarillo:#FFAF58;--rb-ocre:#C77C43;--rb-ocre-dk:#B06836;",
    "--rb-line:rgba(110,49,60,.12);--rb-line2:rgba(110,49,60,.22);",
    "--rb-sombra:0 14px 34px rgba(110,49,60,.09);",
    "--rb-sans:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;",
    "--rb-display:'Fraunces',Georgia,serif;--rh-head:64px}",

    /* ---------- base ------------------------------------------- */
    "#rh-home *,#rh-home *:before,#rh-home *:after{box-sizing:border-box}",
    "#rh-home{width:100%;font-family:var(--rb-sans);color:var(--rb-tinta);background:var(--rb-hueso);",
    "-webkit-font-smoothing:antialiased;overflow-x:hidden;position:relative;z-index:2}",
    "#rh-home img{max-width:100%;display:block}",
    "#rh-home a{text-decoration:none;color:inherit}",
    /* botones: texto blanco sobre borgoña (le gana a la regla de arriba) */
    "#rh-home a.rh-cta,#rh-home .rh-prod a.pr-bt,#rh-home .rh-cp tfoot a{color:#fff}",
    "#rh-home a.rh-cta--gh{color:var(--rb-vino)}#rh-home a.rh-cta--gh:hover{color:#fff}",
    "#rh-home .rh-sec--vino a.rh-cta,#rh-home .rh-sec--tinta a.rh-cta,#rh-home .rh-ed a.rh-cta{color:var(--rb-vino)}",
    "#rh-home button{font-family:inherit}",
    "html.rh-lock,body.rh-lock{overflow:hidden}",

    /* ---------- bloques y titulos ------------------------------ */
    ".rh-sec{padding:74px 18px;position:relative}",
    ".rh-wrap{max-width:1180px;margin:0 auto}",
    ".rh-sec--gris{background:var(--rb-gris)}",
    ".rh-sec--arena{background:linear-gradient(180deg,#FDF6F0,#FBEDE4)}",
    ".rh-sec--vino{background:var(--rb-vino);color:#fff}",
    ".rh-sec--tinta{background:var(--rb-vino-dk);color:#fff}",
    ".rh-hd{max-width:660px;margin:0 0 34px}",
    ".rh-hd--c{margin-left:auto;margin-right:auto;text-align:center}",
    ".rh-eye{display:inline-flex;align-items:center;gap:9px;font-size:10.5px;font-weight:800;letter-spacing:.26em;",
    "text-transform:uppercase;color:var(--rb-coral);margin:0 0 14px;line-height:1}",
    ".rh-eye:before{content:'';width:20px;height:2px;border-radius:2px;background:currentColor}",
    ".rh-hd--c .rh-eye:after{content:'';width:20px;height:2px;border-radius:2px;background:currentColor}",
    ".rh-h2{font-family:var(--rb-display);font-weight:600;font-size:clamp(28px,6.4vw,46px);letter-spacing:-.015em;",
    "line-height:1.05;color:var(--rb-vino);margin:0}",
    ".rh-h2 em{font-style:italic;color:var(--rb-coral)}",
    ".rh-sub{font-size:clamp(14px,3.6vw,16.5px);line-height:1.7;color:var(--rb-muted);margin:15px 0 0}",
    ".rh-sec--vino .rh-h2,.rh-sec--tinta .rh-h2{color:#fff}",
    ".rh-sec--vino .rh-h2 em,.rh-sec--tinta .rh-h2 em{color:#fff}",
    ".rh-sec--vino .rh-sub,.rh-sec--tinta .rh-sub{color:#fff}",
    ".rh-sec--vino .rh-eye,.rh-sec--tinta .rh-eye{color:#fff}",

    /* ---------- botones ---------------------------------------- */
    ".rh-cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;border:0;border-radius:99px;",
    "padding:17px 32px;font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#fff;",
    "background:var(--rb-vino);cursor:pointer;box-shadow:0 12px 26px rgba(148,70,84,.28);transition:transform .18s ease,box-shadow .18s ease,background .18s ease}",
    ".rh-cta:hover{transform:translateY(-2px);background:var(--rb-vino-dk);box-shadow:0 16px 32px rgba(148,70,84,.34)}",
    ".rh-cta--gh{background:transparent;color:var(--rb-vino);box-shadow:none;border:1.5px solid var(--rb-line2)}",
    ".rh-cta--gh:hover{background:var(--rb-vino);color:#fff;border-color:var(--rb-vino)}",
    ".rh-sec--vino .rh-cta,.rh-sec--tinta .rh-cta{background:var(--rb-hueso);color:var(--rb-vino)}",

    /* ---------- barra de anuncios ------------------------------ */
    "#rh-bar{background:var(--rb-vino);color:#fff;text-align:center;font-size:11.5px;font-weight:700;",
    "letter-spacing:.12em;text-transform:uppercase;height:34px;display:flex;align-items:center;justify-content:center;",
    "overflow:hidden;position:relative;padding:0 46px}",
    "#rh-bar span{opacity:0;position:absolute;transition:opacity .45s ease,transform .45s ease;transform:translateY(8px);width:100%;padding:0 12px}",
    "#rh-bar span.on{opacity:1;transform:none}",

    /* ---------- header ----------------------------------------- */
    "#rh-head{position:sticky;top:0;z-index:9990;background:rgba(255,255,255,.92);backdrop-filter:blur(14px);",
    "-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--rb-line);transition:box-shadow .25s ease}",
    "#rh-head.sc{box-shadow:0 8px 26px rgba(110,49,60,.10)}",
    ".rh-nav{max-width:1180px;margin:0 auto;height:var(--rh-head);display:flex;align-items:center;gap:16px;padding:0 18px}",
    ".rh-logo{font-family:var(--rb-display);font-weight:700;font-size:23px;letter-spacing:.14em;color:var(--rb-vino);flex:0 0 auto}",
    ".rh-logo img{height:30px;width:auto}",
    ".rh-links{display:none;align-items:center;gap:26px;margin-left:22px;flex:1 1 auto}",
    ".rh-links a{font-size:13px;font-weight:700;letter-spacing:.02em;color:var(--rb-tinta);position:relative;padding:6px 0}",
    ".rh-links a:after{content:'';position:absolute;left:0;right:100%;bottom:0;height:2px;background:var(--rb-vino);transition:right .25s ease}",
    ".rh-links a:hover:after{right:0}",
    ".rh-acts{margin-left:auto;display:flex;align-items:center;gap:6px}",
    ".rh-ib{width:42px;height:42px;border-radius:50%;border:0;background:transparent;color:var(--rb-tinta);",
    "display:inline-flex;align-items:center;justify-content:center;cursor:pointer;position:relative;transition:background .2s ease}",
    ".rh-ib:hover{background:var(--rb-vino-sf)}",
    ".rh-ib b{position:absolute;top:5px;right:4px;min-width:17px;height:17px;border-radius:99px;background:var(--rb-coral);",
    "color:#fff;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 4px}",
    ".rh-burger{display:inline-flex}",
    "@media(min-width:900px){.rh-links{display:flex}.rh-burger{display:none}:root{--rh-head:74px}}",

    /* ---------- menu movil ------------------------------------- */
    "#rh-drawer{position:fixed;inset:0 auto 0 0;width:min(88vw,400px);height:100vh;height:100dvh;z-index:9995;background:var(--rb-hueso);transform:translateX(-105%);",
    "transition:transform .32s cubic-bezier(.4,0,.2,1);display:flex;flex-direction:column;padding:0;box-shadow:18px 0 48px rgba(110,49,60,.14)}",
    "#rh-drawer.on{transform:none}",
    "#rh-drawer .dr-top{display:flex;align-items:center;justify-content:space-between;flex:0 0 auto;margin:0;padding:12px 20px;background:#fff;border-bottom:1px solid var(--rb-line)}",
    "#rh-drawer nav{display:flex;flex:1 1 auto;min-height:0;flex-direction:column;gap:0;overflow-y:auto;padding:14px 20px 20px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}",
    "#rh-drawer nav>a{font-family:var(--rb-sans);font-size:15px;line-height:1.35;font-weight:800;letter-spacing:.01em;color:var(--rb-vino);padding:13px 0 10px;border-bottom:1px solid var(--rb-line)}",
    "#rh-drawer nav>a:first-child{font-size:14px;color:var(--rb-muted);padding-top:4px;padding-bottom:13px;margin-bottom:2px}",
    "#rh-drawer .dr-ft{flex:0 0 auto;margin-top:0;display:flex;flex-direction:column;gap:8px;padding:12px 20px max(16px,env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--rb-line)}",

    /* ---------- hero ------------------------------------------- */
    "#rh-hero{position:relative;background:linear-gradient(160deg,#FDF6F0 0%,#F7E6DA 55%,#F0CDB7 100%);overflow:hidden}",
    "#rh-hero .rh-wrap{display:grid;grid-template-columns:1fr;gap:30px;align-items:center;padding:56px 0 0}",
    "#rh-hero .he-tx{position:relative;z-index:2}",
    "#rh-hero h1{font-family:var(--rb-display);font-weight:600;font-size:clamp(34px,9vw,68px);line-height:1.02;",
    "letter-spacing:-.02em;color:var(--rb-vino);margin:0}",
    "#rh-hero h1 em{font-style:italic;color:var(--rb-coral)}",
    "#rh-hero .he-sub{font-size:clamp(14.5px,3.8vw,17.5px);line-height:1.65;color:var(--rb-tinta);opacity:.82;margin:18px 0 0;max-width:520px}",
    "#rh-hero .he-btns{display:flex;flex-wrap:wrap;gap:12px;margin:28px 0 0}",
    "#rh-hero .he-rate{display:flex;align-items:center;gap:10px;margin:24px 0 0;font-size:12.5px;color:var(--rb-tinta)}",
    "#rh-hero .he-rate b{font-weight:800}",
    "#rh-hero .he-ph{position:relative;z-index:1}",
    "#rh-hero .rh-img{aspect-ratio:4/5;border-radius:24px 24px 0 0;box-shadow:0 30px 60px rgba(110,49,60,.22)}",
    "@media(min-width:900px){#rh-hero .rh-wrap{grid-template-columns:1.05fr .95fr;gap:50px;padding:34px 0 0}",
    "#rh-hero .rh-img{aspect-ratio:3/4;border-radius:26px 26px 0 0}}",

    /* ---------- tira de sellos --------------------------------- */
    "#rh-sellos{background:var(--rb-vino-dk);color:#fff;padding:0}",
    "#rh-sellos .se-g{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:repeat(2,1fr)}",
    "#rh-sellos .se{display:flex;align-items:center;gap:12px;padding:18px 16px;border-right:1px solid rgba(255,255,255,.1);border-bottom:1px solid rgba(255,255,255,.1)}",
    "#rh-sellos .se i{color:var(--rb-arena);flex:0 0 auto}",
    "#rh-sellos .se b{display:block;font-size:12.5px;font-weight:800;line-height:1.2}",
    "#rh-sellos .se span{display:block;font-size:11px;margin-top:2px}",
    "@media(min-width:800px){#rh-sellos .se-g{grid-template-columns:repeat(4,1fr)}#rh-sellos .se{border-bottom:0}}",

    /* ---------- imagenes / placa de respaldo -------------------- */
    ".rh-img{display:block;position:relative;width:100%;overflow:hidden;background:",
    "linear-gradient(135deg,#F0CDB7 0%,#E3B49B 45%,#C77C43 100%)}",
    ".rh-img:before{content:attr(data-n);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;",
    "font-family:var(--rb-display);font-size:44px;font-weight:700;color:rgba(148,70,84,.4)}",
    ".rh-img:after{content:'RUMBIS';position:absolute;left:0;right:0;bottom:16px;text-align:center;font-size:9px;",
    "font-weight:800;letter-spacing:.3em;color:rgba(148,70,84,.45)}",
    ".rh-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:2;transition:transform .7s cubic-bezier(.2,.7,.2,1)}",

    /* ---------- carruseles genericos --------------------------- */
    ".rh-car{position:relative}",
    ".rh-track{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;",
    "padding:4px 0 20px;-ms-overflow-style:none;scrollbar-width:none;cursor:grab}",
    ".rh-track::-webkit-scrollbar{display:none}",
    ".rh-track.drag{cursor:grabbing;scroll-behavior:auto;scroll-snap-type:none}",
    ".rh-track>*{scroll-snap-align:start;flex:0 0 auto}",
    ".rh-ctr{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px}",
    ".rh-nav-b{width:44px;height:44px;border-radius:50%;border:1.5px solid var(--rb-line2);background:#fff;color:var(--rb-vino);",
    "display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s ease}",
    ".rh-nav-b:hover{background:var(--rb-vino);border-color:var(--rb-vino);color:#fff;transform:scale(1.06)}",
    ".rh-nav-b:disabled{opacity:.3;cursor:default;transform:none}",
    ".rh-dots{display:flex;gap:6px;align-items:center}",
    ".rh-dot{width:8px;height:8px;border-radius:99px;background:var(--rb-line2);border:0;padding:0;cursor:pointer;transition:all .25s ease}",
    ".rh-dot.on{background:var(--rb-vino);width:24px}",
    ".rh-sec--tinta .rh-nav-b,.rh-sec--vino .rh-nav-b{background:transparent;border-color:rgba(255,255,255,.3);color:#fff}",
    ".rh-sec--tinta .rh-nav-b:hover,.rh-sec--vino .rh-nav-b:hover{background:var(--rb-hueso);color:var(--rb-vino)}",
    ".rh-sec--tinta .rh-dot.on,.rh-sec--vino .rh-dot.on{background:var(--rb-arena)}",

    /* ---------- categorias ------------------------------------- */
    ".rh-cats{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}",
    ".rh-cat{position:relative;border-radius:20px;overflow:hidden;display:block;background:#fff;box-shadow:var(--rb-sombra)}",
    ".rh-cat .rh-img{aspect-ratio:3/4}",
    ".rh-cat .ct-tx{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:46px 16px 16px;color:#fff;",
    "background:linear-gradient(180deg,rgba(110,49,60,0) 0%,rgba(110,49,60,.82) 72%)}",
    ".rh-cat b{display:block;font-family:var(--rb-display);font-size:20px;font-weight:600;line-height:1.1}",
    ".rh-cat span{display:block;font-size:11.5px;margin-top:4px;line-height:1.4}",
    ".rh-cat i{display:inline-flex;align-items:center;gap:6px;font-style:normal;font-size:10px;font-weight:800;",
    "letter-spacing:.16em;text-transform:uppercase;margin-top:10px;color:#fff}",
    ".rh-cat:hover .rh-img img{transform:scale(1.06)}",
    "@media(min-width:900px){.rh-cats{grid-template-columns:repeat(4,1fr);gap:16px}}",

    /* ---------- tarjeta de producto ---------------------------- */
    ".rh-prod{width:clamp(230px,72vw,290px);background:#fff;border:1px solid var(--rb-line);border-radius:20px;overflow:hidden;",
    "display:flex;flex-direction:column;transition:transform .22s ease,box-shadow .22s ease}",
    ".rh-prod:hover{transform:translateY(-4px);box-shadow:var(--rb-sombra)}",
    ".rh-prod .rh-img{aspect-ratio:1/1}",
    ".rh-prod:hover .rh-img img{transform:scale(1.05)}",
    ".rh-prod .pr-bd{padding:15px 15px 17px;display:flex;flex-direction:column;flex:1 1 auto}",
    ".rh-prod .pr-st{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--rb-muted);font-weight:600}",
    ".rh-prod h3{font-size:15.5px;font-weight:800;line-height:1.25;margin:8px 0 3px;color:var(--rb-tinta)}",
    ".rh-prod p{font-size:12px;line-height:1.5;color:var(--rb-muted);margin:0 0 12px}",
    ".rh-prod .pr-pz{display:flex;align-items:baseline;gap:8px;margin-top:auto}",
    ".rh-prod .pr-pz b{font-size:20px;font-weight:800;color:var(--rb-vino)}",
    ".rh-prod .pr-pz s{font-size:12.5px;color:var(--rb-muted)}",
    ".rh-prod .pr-cu{font-size:11px;color:var(--rb-muted);margin:4px 0 12px}",
    ".rh-prod .pr-bt{display:block;text-align:center;border-radius:99px;background:var(--rb-vino);color:#fff;",
    "padding:13px;font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;transition:background .2s ease}",
    ".rh-prod .pr-bt:hover{background:var(--rb-vino-dk)}",
    ".rh-badge{position:absolute;top:11px;left:11px;z-index:4;background:var(--rb-coral);color:#fff;font-size:9px;",
    "font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:6px 10px;border-radius:99px}",

    /* ---------- marquee ---------------------------------------- */
    "#rh-mq{background:var(--rb-ocre);color:#fff;padding:14px 0;overflow:hidden;white-space:nowrap}",
    "#rh-mq .mq-in{display:inline-flex;gap:34px;align-items:center;animation:rh-slide 26s linear infinite;padding-right:34px}",
    "#rh-mq span{font-size:11.5px;font-weight:800;letter-spacing:.24em;text-transform:uppercase;display:inline-flex;align-items:center;gap:34px}",
    "#rh-mq span:after{content:'';width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.65)}",
    "@keyframes rh-slide{from{transform:translateX(0)}to{transform:translateX(-50%)}}",

    /* ---------- slides de marca -------------------------------- */
    ".rh-ms{width:clamp(268px,84vw,380px);background:#fff;border-radius:22px;overflow:hidden;border:1px solid var(--rb-line)}",
    ".rh-ms .rh-img{aspect-ratio:4/3}",
    ".rh-ms .ms-bd{padding:20px}",
    ".rh-ms .ms-n{font-family:var(--rb-display);font-size:30px;font-weight:700;color:var(--rb-arena);line-height:1}",
    ".rh-ms .ms-t{display:inline-block;font-size:9.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;",
    "color:var(--rb-vino);background:var(--rb-vino-sf);border-radius:99px;padding:6px 11px;margin:10px 0 10px}",
    ".rh-ms h3{font-family:var(--rb-display);font-size:21px;font-weight:600;color:var(--rb-vino);margin:0 0 8px;line-height:1.15}",
    ".rh-ms p{font-size:13.5px;line-height:1.65;color:var(--rb-muted);margin:0}",

    /* ---------- numeros ---------------------------------------- */
    ".rh-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;text-align:center}",
    ".rh-stats b{display:block;font-family:var(--rb-display);font-size:clamp(34px,9vw,54px);font-weight:700;line-height:1;color:#fff}",
    ".rh-stats span{display:block;font-size:11.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;",
    "margin-top:9px;line-height:1.4}",
    "@media(min-width:800px){.rh-stats{grid-template-columns:repeat(4,1fr)}}",

    /* ---------- comparativa ------------------------------------ */
    ".rh-cmp{background:#fff;border:1px solid var(--rb-line);border-radius:22px;overflow:hidden;box-shadow:var(--rb-sombra);max-width:760px;margin:0 auto}",
    ".rh-cmp .cp-h{display:grid;grid-template-columns:1fr 84px 84px;background:var(--rb-vino);color:#fff;",
    "font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}",
    ".rh-cmp .cp-h div{padding:14px 12px;text-align:center}",
    ".rh-cmp .cp-h div:first-child{text-align:left}",
    ".rh-cmp .cp-r{display:grid;grid-template-columns:1fr 84px 84px;align-items:center;border-top:1px solid var(--rb-line)}",
    ".rh-cmp .cp-r>div{padding:14px 12px;text-align:center}",
    ".rh-cmp .cp-r>div:first-child{text-align:left;font-size:13px;font-weight:600;color:var(--rb-tinta)}",
    ".rh-cmp .cp-si{color:var(--rb-vino);font-weight:800}",
    ".rh-cmp .cp-no{color:var(--rb-line2);font-weight:800}",

    /* ---------- reseñas ---------------------------------------- */
    ".rh-rev{width:clamp(262px,80vw,340px);background:#fff;border:1px solid var(--rb-line);border-radius:20px;padding:20px;",
    "display:flex;flex-direction:column;gap:12px}",
    ".rh-rev .rv-st{display:flex;gap:2px}",
    ".rh-rev h4{font-size:15px;font-weight:800;color:var(--rb-tinta);margin:0}",
    ".rh-rev p{font-size:13.5px;line-height:1.65;color:var(--rb-muted);margin:0;flex:1 1 auto}",
    ".rh-rev .rv-ft{display:flex;align-items:center;gap:11px;border-top:1px solid var(--rb-line);padding-top:13px}",
    ".rh-rev .rv-av{width:40px;height:40px;border-radius:50%;overflow:hidden;flex:0 0 auto}",
    ".rh-rev .rv-av .rh-img{width:40px;height:40px}",
    ".rh-rev .rv-av .rh-img:before{font-size:15px}.rh-rev .rv-av .rh-img:after{display:none}",
    ".rh-rev .rv-nm b{display:block;font-size:12.5px;font-weight:800}",
    ".rh-rev .rv-nm span{display:block;font-size:11px;color:var(--rb-muted)}",
    ".rh-rev .rv-ok{margin-left:auto;font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;",
    "color:var(--rb-vino);background:var(--rb-vino-sf);border-radius:99px;padding:5px 9px}",

    /* ---------- ugc -------------------------------------------- */
    ".rh-ugc{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}",
    ".rh-ugc a{position:relative;border-radius:14px;overflow:hidden;display:block}",
    ".rh-ugc .rh-img{aspect-ratio:1/1}",
    ".rh-ugc b{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:26px 10px 10px;color:#fff;font-size:11px;font-weight:700;",
    "background:linear-gradient(180deg,rgba(110,49,60,0),rgba(110,49,60,.75))}",
    ".rh-ugc a:hover .rh-img img{transform:scale(1.07)}",
    "@media(min-width:800px){.rh-ugc{grid-template-columns:repeat(6,1fr);gap:10px}}",

    /* ---------- antes / despues -------------------------------- */
    ".rh-ba{position:relative;max-width:560px;margin:0 auto;border-radius:22px;overflow:hidden;",
    "box-shadow:var(--rb-sombra);aspect-ratio:1/1;touch-action:none;user-select:none}",
    ".rh-ba .ba-l,.rh-ba .ba-r{position:absolute;inset:0}",
    ".rh-ba .ba-r{clip-path:inset(0 0 0 50%)}",
    ".rh-ba .rh-img{height:100%}",
    ".rh-ba .ba-h{position:absolute;top:0;bottom:0;left:50%;width:3px;background:#fff;z-index:6;box-shadow:0 0 12px rgba(110,49,60,.35)}",
    ".rh-ba .ba-h:after{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:44px;height:44px;",
    "border-radius:50%;background:#fff;box-shadow:0 6px 16px rgba(110,49,60,.3)}",
    ".rh-ba .ba-tag{position:absolute;bottom:14px;z-index:7;font-size:9.5px;font-weight:800;letter-spacing:.16em;",
    "text-transform:uppercase;color:#fff;background:rgba(110,49,60,.6);border-radius:99px;padding:6px 11px}",
    ".rh-ba .ba-a{left:14px}.rh-ba .ba-b{right:14px;background:var(--rb-vino)}",

    /* ---------- historia --------------------------------------- */
    ".rh-hist{display:grid;grid-template-columns:1fr;gap:26px;align-items:center}",
    ".rh-hist .rh-img{aspect-ratio:4/5;border-radius:22px}",
    ".rh-hist p{font-size:15px;line-height:1.8;color:var(--rb-muted);margin:16px 0 0}",
    ".rh-hist .hi-fi{display:block;font-family:var(--rb-display);font-style:italic;font-size:18px;color:var(--rb-ocre);margin-top:18px}",
    "@media(min-width:900px){.rh-hist{grid-template-columns:.9fr 1.1fr;gap:48px}}",

    /* ---------- faq -------------------------------------------- */
    ".rh-faq{max-width:720px;margin:0 auto}",
    ".rh-fq{border-bottom:1px solid var(--rb-line)}",
    ".rh-fq button{width:100%;background:none;border:0;display:flex;align-items:center;gap:14px;padding:19px 0;cursor:pointer;",
    "text-align:left;font-size:15px;font-weight:700;color:var(--rb-tinta)}",
    ".rh-fq .fq-ic{margin-left:auto;flex:0 0 auto;width:26px;height:26px;border-radius:50%;background:var(--rb-vino-sf);",
    "color:var(--rb-vino);display:flex;align-items:center;justify-content:center;font-size:17px;transition:transform .25s ease}",
    ".rh-fq.on .fq-ic{transform:rotate(45deg)}",
    ".rh-fq .fq-a{max-height:0;overflow:hidden;transition:max-height .3s ease}",
    ".rh-fq .fq-a p{font-size:14px;line-height:1.75;color:var(--rb-muted);margin:0;padding:0 0 20px}",

    /* ---------- cupon ------------------------------------------ */
    ".rh-cup{max-width:520px;margin:0 auto;text-align:center}",
    ".rh-cup .cu-box{display:flex;align-items:center;gap:10px;justify-content:center;margin-top:22px;flex-wrap:wrap}",
    ".rh-cup .cu-cod{font-family:var(--rb-display);font-size:24px;font-weight:700;letter-spacing:.14em;color:var(--rb-vino);",
    "background:#fff;border:2px dashed var(--rb-vino-lt);border-radius:14px;padding:13px 24px}",

    /* ---------- footer ----------------------------------------- */
    "#rh-foot{background:var(--rb-vino-dk);color:#fff;padding:56px 18px 30px}",
    "#rh-foot .ft-g{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:1fr;gap:34px}",
    "#rh-foot .ft-lg{font-family:var(--rb-display);font-size:24px;font-weight:700;letter-spacing:.14em;color:#fff}",
    "#rh-foot .ft-cl p{font-size:13px;line-height:1.7;margin:12px 0 0;max-width:330px}",
    "#rh-foot h5{font-size:10.5px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#fff;margin:0 0 14px}",
    "#rh-foot ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}",
    "#rh-foot ul a{font-size:13.5px;color:#fff}",
    "#rh-foot ul a:hover{text-decoration:underline}",
    "#rh-foot .ft-soc{display:flex;gap:9px;margin-top:16px}",
    "#rh-foot .ft-soc a{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.18);display:flex;",
    "align-items:center;justify-content:center;transition:all .2s ease}",
    "#rh-foot .ft-soc a:hover{background:var(--rb-hueso);color:var(--rb-vino-dk)}",
    "#rh-foot .ft-bt{max-width:1180px;margin:38px auto 0;padding-top:20px;border-top:1px solid rgba(255,255,255,.13);",
    "display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;font-size:11.5px}",
    "@media(min-width:900px){#rh-foot .ft-g{grid-template-columns:1.5fr 1fr 1fr 1fr;gap:40px}}",

    /* ---------- flotantes -------------------------------------- */
    "#rh-wa{position:fixed;right:16px;bottom:16px;z-index:9970;width:54px;height:54px;border-radius:50%;background:#25D366;",
    "color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(110,49,60,.25)}",
    "#rh-top{position:fixed;right:16px;bottom:80px;z-index:9970;width:44px;height:44px;border-radius:50%;border:0;",
    "background:var(--rb-vino);color:#fff;display:none;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 10px 24px rgba(110,49,60,.22)}",
    "#rh-top.on{display:flex}",

    /* ---------- aparicion suave -------------------------------- */
    ".rh-rv{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}",
    ".rh-rv.in{opacity:1;transform:none}",
    "@media(prefers-reduced-motion:reduce){.rh-rv{opacity:1;transform:none}#rh-mq .mq-in{animation:none}}"
  ].join(""));

  /* ---- 4b. Estilos que suma la v2 ---------------------------- */
  css([
    /* mega menu de escritorio */
    ".rh-li{position:relative}",
    ".rh-li>a{display:inline-flex;align-items:center;gap:5px}",
    ".rh-drop{position:absolute;top:100%;left:50%;transform:translate(-50%,8px);min-width:246px;background:#fff;",
    "border:1px solid var(--rb-line);border-radius:16px;box-shadow:0 20px 44px rgba(110,49,60,.14);padding:10px;",
    "opacity:0;visibility:hidden;transition:all .2s ease;z-index:20}",
    ".rh-li:hover .rh-drop{opacity:1;visibility:visible;transform:translate(-50%,4px)}",
    ".rh-drop a{display:block;padding:10px 12px;border-radius:10px;font-size:13px;font-weight:600;color:var(--rb-tinta)}",
    ".rh-drop a:after{display:none}",
    ".rh-drop a:hover{background:var(--rb-vino-sf);color:var(--rb-vino)}",
    ".rh-drop .dd-all{color:var(--rb-vino);font-weight:800;border-bottom:1px solid var(--rb-line);border-radius:10px 10px 0 0;margin-bottom:4px}",

    /* subcategorias del menu movil: lista clara, sin pastillas apretadas */
    "#rh-drawer .dr-sub{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:14px;row-gap:0;padding:3px 0 13px}",
    "#rh-drawer .dr-sub a{font-family:var(--rb-sans);font-size:13px;line-height:1.4;font-weight:500;color:#55494A;",
    "background:transparent;border:0;border-radius:0;padding:8px 2px;overflow-wrap:anywhere}",
    "#rh-drawer .dr-sub a:hover{color:var(--rb-vino);background:transparent}",
    "#rh-drawer nav{overflow-y:auto}",
    "#rh-drawer .dr-acc{padding:7px 0;font-size:13px;letter-spacing:.02em}",
    "#rh-drawer .dr-ft .rh-cta{min-height:48px;padding:13px 18px;border-radius:999px;font-size:13px;letter-spacing:.06em}",

    /* mega menu de escritorio en columnas, inspirado en la referencia */
    "#rh-desktop-nav{display:none;align-items:center;margin-left:28px}",
    "#rh-products{display:inline-flex;align-items:center;gap:8px;border:0;background:transparent;padding:12px 0;color:var(--rb-vino);font:800 13px var(--rb-sans);letter-spacing:.08em;text-transform:uppercase;cursor:pointer}",
    "#rh-products svg{width:13px;height:13px;transition:transform .2s ease}",
    "#rh-products[aria-expanded='true'] svg{transform:rotate(180deg)}",
    "#rh-mega{position:absolute;z-index:9991;top:100%;left:0;right:0;background:#fff;border-top:1px solid var(--rb-line);box-shadow:0 18px 32px rgba(70,38,42,.12);opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .18s ease,transform .18s ease,visibility .18s ease}",
    "#rh-mega.on{opacity:1;visibility:visible;transform:none}",
    "#rh-mega .mega-inner{max-width:1380px;margin:0 auto;padding:28px 34px 32px}",
    "#rh-mega .mega-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:24px 28px}",
    "#rh-mega .mega-col>a{display:block;margin:0 0 12px;color:#252122;font-size:13px;line-height:1.3;font-weight:800;letter-spacing:.08em;text-transform:uppercase}",
    "#rh-mega .mega-col .mega-sub{display:flex;flex-direction:column;gap:8px}",
    "#rh-mega .mega-col .mega-sub a{color:#3F3838;font-size:13px;line-height:1.4;font-weight:500}",
    "#rh-mega .mega-col a:hover{color:var(--rb-vino)}",
    "#rh-mega .mega-all{display:inline-block;margin:0 0 20px;color:var(--rb-vino);font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}",
    "@media(min-width:900px){#rh-desktop-nav{display:flex}#rh-mega .mega-inner{padding-left:38px;padding-right:38px}}",
    "@media(min-width:900px) and (max-width:1120px){#rh-mega .mega-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}}",
    "@media(max-width:899px){#rh-mega{display:none}}",

    /* bloque editorial ancho */
    ".rh-ed{position:relative;min-height:440px;display:flex;align-items:flex-end;border-radius:0;overflow:hidden}",
    ".rh-ed .rh-img{position:absolute;inset:0;height:100%}",
    ".rh-ed .rh-img:before{font-size:70px}",
    ".rh-ed .ed-tx{position:relative;z-index:4;width:100%;max-width:1180px;margin:0 auto;padding:40px 18px;color:#fff}",
    ".rh-ed:after{content:'';position:absolute;inset:0;z-index:3;background:linear-gradient(180deg,rgba(110,49,60,.05) 30%,rgba(110,49,60,.78) 100%)}",
    ".rh-ed h2{font-family:var(--rb-display);font-weight:600;font-size:clamp(27px,6.4vw,44px);line-height:1.05;margin:0;color:#fff}",
    ".rh-ed h2 em{font-style:italic;color:#fff}",
    ".rh-ed p{font-size:15px;line-height:1.7;margin:14px 0 22px;max-width:520px;color:#fff}",
    ".rh-ed .rh-eye{color:#fff}",
    ".rh-ed .rh-cta{background:var(--rb-hueso);color:var(--rb-vino)}",
    "@media(min-width:900px){.rh-ed{min-height:520px}.rh-ed .ed-tx{padding:56px 18px}}",

    /* comparador tipo tabla */
    ".rh-cp{overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:10px;scrollbar-width:none}",
    ".rh-cp::-webkit-scrollbar{display:none}",
    ".rh-cp table{border-collapse:separate;border-spacing:0;min-width:720px;width:100%;background:#fff;",
    "border:1px solid var(--rb-line);border-radius:20px;overflow:hidden}",
    ".rh-cp th,.rh-cp td{padding:14px 16px;text-align:left;vertical-align:top;font-size:13px;line-height:1.5;",
    "border-bottom:1px solid var(--rb-line)}",
    ".rh-cp thead th{background:var(--rb-hueso);vertical-align:bottom}",
    ".rh-cp thead th .cp-n{display:block;font-family:var(--rb-display);font-size:17px;font-weight:600;color:var(--rb-vino);line-height:1.15;margin:10px 0 4px}",
    ".rh-cp thead th .cp-p{display:block;font-size:15px;font-weight:800;color:var(--rb-tinta)}",
    ".rh-cp thead th .cp-b{display:inline-block;font-size:9px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;",
    "color:#fff;background:var(--rb-coral);border-radius:99px;padding:5px 9px}",
    ".rh-cp thead th .rh-img{aspect-ratio:1/1;border-radius:12px}",
    ".rh-cp tbody th{font-size:10.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--rb-muted);",
    "background:var(--rb-hueso);width:170px}",
    ".rh-cp td{font-weight:600;color:var(--rb-tinta)}",
    ".rh-cp tfoot td{border-bottom:0}",
    ".rh-cp tfoot a{display:block;text-align:center;border-radius:99px;background:var(--rb-vino);color:#fff;padding:12px;",
    "font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}",

    /* mensajes de clientes */
    ".rh-msg{width:clamp(250px,78vw,320px);background:#fff;border:1px solid var(--rb-line);border-radius:20px 20px 20px 6px;",
    "padding:17px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:var(--rb-sombra)}",
    ".rh-msg p{font-size:14px;line-height:1.6;color:var(--rb-tinta);margin:0}",
    ".rh-msg .mg-f{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--rb-muted)}",
    ".rh-msg .mg-f b{color:var(--rb-tinta);font-weight:800;font-size:12px}",
    ".rh-msg .mg-ok{margin-left:auto;color:#25D366;display:inline-flex}",

    /* ayuda rapida */
    ".rh-help{display:grid;grid-template-columns:1fr;gap:14px}",
    ".rh-help .hp{background:#fff;border:1px solid var(--rb-line);border-radius:20px;padding:24px;display:flex;flex-direction:column;gap:9px}",
    ".rh-help .hp i{color:var(--rb-vino);background:var(--rb-vino-sf);width:44px;height:44px;border-radius:50%;",
    "display:inline-flex;align-items:center;justify-content:center;margin-bottom:5px}",
    ".rh-help .hp b{font-size:16px;font-weight:800;color:var(--rb-tinta)}",
    ".rh-help .hp p{font-size:13.5px;line-height:1.6;color:var(--rb-muted);margin:0;flex:1 1 auto}",
    ".rh-help .hp a{font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--rb-vino);",
    "display:inline-flex;align-items:center;gap:6px}",
    "@media(min-width:800px){.rh-help{grid-template-columns:repeat(3,1fr);gap:18px}}",

    /* pagos y envios del footer */
    "#rh-foot .ft-pay{max-width:1180px;margin:30px auto 0;display:grid;grid-template-columns:1fr;gap:16px}",
    "#rh-foot .ft-pay div{font-size:12px;line-height:1.7}",
    "#rh-foot .ft-pay b{display:block;font-size:10px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;",
    "color:#fff;opacity:1;margin-bottom:7px}",
    "@media(min-width:800px){#rh-foot .ft-pay{grid-template-columns:1fr 1fr}}"
  ].join(""));

  /* ---- 4c. Estilos v2.1: resumen de opiniones y pie nuevo ----- */
  css([
    /* --- resumen de opiniones --- */
    ".rh-conf{display:grid;grid-template-columns:1fr;gap:16px}",
    ".rh-cf{background:#fff;border:1px solid var(--rb-line);border-radius:22px;padding:26px 22px}",
    ".rh-cf .cf-big{display:flex;align-items:center;gap:18px}",
    ".rh-cf .cf-num{font-family:var(--rb-display);font-size:60px;font-weight:700;line-height:.9;color:var(--rb-vino)}",
    ".rh-cf .cf-st{display:flex;gap:3px;margin-bottom:6px}",
    ".rh-cf .cf-tx{font-size:12.5px;color:var(--rb-muted);line-height:1.5}",
    ".rh-cf .cf-tx b{color:var(--rb-tinta);font-weight:800}",
    ".rh-cf .cf-sello{display:inline-flex;align-items:center;gap:6px;margin-top:16px;font-size:10px;font-weight:800;",
    "letter-spacing:.12em;text-transform:uppercase;color:var(--rb-vino);background:var(--rb-vino-sf);border-radius:99px;padding:8px 12px}",
    ".rh-cf .cf-kpi{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px;border-top:1px solid var(--rb-line);padding-top:18px}",
    ".rh-cf .cf-kpi b{display:block;font-family:var(--rb-display);font-size:30px;font-weight:700;color:var(--rb-ocre);line-height:1}",
    ".rh-cf .cf-kpi span{display:block;font-size:11px;color:var(--rb-muted);margin-top:5px;line-height:1.4}",
    ".rh-row{display:flex;align-items:center;gap:10px;margin:0 0 9px}",
    ".rh-row .rw-l{flex:0 0 auto;width:44px;display:flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;color:var(--rb-tinta)}",
    ".rh-row .rw-b{flex:1 1 auto;height:9px;border-radius:99px;background:var(--rb-gris);overflow:hidden}",
    ".rh-row .rw-b i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,var(--rb-vino),var(--rb-vino-lt));",
    "transition:width 1.1s cubic-bezier(.2,.7,.2,1)}",
    ".rh-row .rw-v{flex:0 0 auto;width:42px;text-align:right;font-size:11.5px;font-weight:700;color:var(--rb-muted)}",
    ".rh-cf h4{font-size:11px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--rb-muted);margin:0 0 16px}",
    ".rh-cf .cf-asp .rw-l{width:auto;flex:1 1 auto;font-size:13px;font-weight:600;color:var(--rb-tinta)}",
    ".rh-cf .cf-asp .rw-b{flex:0 0 120px}",
    ".rh-tags{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:26px}",
    ".rh-tags span{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--rb-vino);",
    "background:#fff;border:1px solid var(--rb-line);border-radius:99px;padding:9px 14px}",
    "@media(min-width:900px){.rh-conf{grid-template-columns:1fr 1fr;gap:18px}}",

    /* --- pie de pagina nuevo --- */
    "#rh-foot{padding:0 0 26px}",
    "#rh-foot .ft-cta{background:var(--rb-ocre);color:#fff;padding:26px 18px}",
    "#rh-foot .ft-cta .in{max-width:1180px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:16px}",
    "#rh-foot .ft-cta b{font-family:var(--rb-display);font-size:clamp(20px,4.6vw,27px);font-weight:600;line-height:1.15;display:block}",
    "#rh-foot .ft-cta p{font-size:13.5px;line-height:1.6;margin:7px 0 0;max-width:520px}",
    "#rh-foot .ft-cta .rh-cta{background:#fff;color:var(--rb-ocre-dk);margin-left:auto;box-shadow:0 10px 24px rgba(110,49,60,.18)}",
    "#rh-foot .ft-gar{max-width:1180px;margin:0 auto;padding:22px 18px;display:grid;grid-template-columns:repeat(2,1fr);gap:14px;",
    "border-bottom:1px solid rgba(255,255,255,.12)}",
    "#rh-foot .ft-gar div{display:flex;align-items:center;gap:10px;font-size:12px;font-weight:700}",
    "#rh-foot .ft-gar i{color:var(--rb-arena)}",
    "#rh-foot .ft-g{padding:38px 18px 0}",
    "#rh-foot .ft-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}",
    "#rh-foot .ft-chips span{font-size:10.5px;font-weight:700;border:1px solid rgba(255,255,255,.18);border-radius:7px;",
    "padding:6px 9px;background:rgba(255,255,255,.04)}",
    "#rh-foot .ft-pay{padding:0 18px}",
    "#rh-foot .ft-bt{padding:20px 18px 0;margin-top:26px;flex-direction:column;align-items:flex-start;gap:9px}",
    "#rh-foot .ft-legal{display:flex;flex-wrap:wrap;gap:14px}",
    "#rh-foot .ft-legal a{color:#fff}",
    "#rh-foot .ft-legal a:hover{opacity:1}",
    "@media(min-width:800px){#rh-foot .ft-gar{grid-template-columns:repeat(4,1fr)}",
    "#rh-foot .ft-bt{flex-direction:row;align-items:center;justify-content:space-between}}"
  ].join(""));

  /* ---- 4d. Estilos v3: videos, esencia de marca y logos ------- */
  css([
    /* --- carrusel de videos infinito (siempre en silencio y en loop) --- */
    "#rh-videos .rh-hd{margin-bottom:30px}",
    ".rh-vloop{--vl-w:clamp(186px,54vw,250px);--vl-gap:14px;position:relative;margin:0 -18px;overflow:hidden;",
    "touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;",
    "-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);",
    "mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}",
    ".rh-vloop.drag{cursor:grabbing}",
    ".rh-vloop .vl-track{position:relative;height:calc(var(--vl-w) * 16 / 9)}",
    ".rh-vd{position:absolute;left:0;top:0;width:var(--vl-w);border-radius:20px;overflow:hidden;background:var(--rb-vino);",
    "box-shadow:0 14px 34px rgba(0,0,0,.18);will-change:transform;transform:translate3d(-9999px,0,0)}",
    ".rh-vd .vd-box{position:relative;aspect-ratio:9/16;width:100%}",
    ".rh-vd video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:2;background:transparent;pointer-events:none}",
    ".rh-vd .rh-img{position:absolute;inset:0;height:100%}",
    ".rh-vd img,.rh-vd video{-webkit-user-drag:none}",
    ".rh-vl-ctl{display:flex;justify-content:center;margin:22px 0 0}",
    ".rh-vl-ctl button{width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,255,255,.45);background:transparent;",
    "color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:background .2s ease}",
    ".rh-vl-ctl button:hover{background:rgba(255,255,255,.14)}",
    ".rh-vl-ctl button:focus-visible{outline:2px solid #fff;outline-offset:3px}",
    ".rh-vl-ctl .i-play{display:none}.rh-vl-ctl button.off .i-play{display:block}.rh-vl-ctl button.off .i-pausa{display:none}",
    "@media(min-width:900px){.rh-vloop{--vl-gap:18px}}",

    /* --- esencia de marca --- */
    "#rh-esencia{position:relative;overflow:hidden}",
    "#rh-esencia .es-mk{position:absolute;right:-6%;top:50%;transform:translateY(-50%);font-family:var(--rb-display);",
    "font-size:clamp(150px,34vw,330px);font-weight:700;line-height:.8;color:rgba(255,255,255,.07);letter-spacing:-.04em;pointer-events:none}",
    "#rh-esencia .es-lg{height:54px;width:auto;margin-bottom:22px;filter:brightness(0) invert(1);opacity:.95}",
    "#rh-esencia .rh-wrap{position:relative;z-index:2;max-width:820px}",
    "#rh-esencia h2{font-family:var(--rb-display);font-weight:600;font-size:clamp(28px,6.6vw,46px);line-height:1.05;margin:0;color:#fff}",
    "#rh-esencia h2 em{font-style:italic;color:#fff}",
    "#rh-esencia .es-tx{font-size:15.5px;line-height:1.8;color:#fff;margin:18px 0 0}",
    "#rh-esencia .es-fi{display:block;font-family:var(--rb-display);font-style:italic;font-size:17px;color:#fff;margin-top:14px}",
    "#rh-esencia .es-v{display:grid;grid-template-columns:1fr;gap:16px;margin-top:34px;border-top:1px solid rgba(255,255,255,.18);padding-top:26px}",
    "#rh-esencia .es-v b{display:block;font-size:13.5px;font-weight:800;color:#fff;margin-bottom:5px}",
    "#rh-esencia .es-v span{display:block;font-size:12.5px;line-height:1.6;color:#fff}",
    "@media(min-width:800px){#rh-esencia .es-v{grid-template-columns:repeat(3,1fr);gap:26px}}",

    /* --- tira de logos --- */
    ".rh-lg{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}",
    ".rh-lg .lg{display:flex;align-items:center;justify-content:center;min-height:92px;background:#fff;",
    "border:1px solid var(--rb-line);border-radius:16px;padding:16px;transition:all .2s ease}",
    ".rh-lg a.lg:hover{border-color:var(--rb-vino-lt);transform:translateY(-2px);box-shadow:var(--rb-sombra)}",
    ".rh-lg .lg img{max-height:46px;width:auto;object-fit:contain}",
    ".rh-lg .lg .lg-ph{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}",
    ".rh-lg .lg .lg-ph b{font-size:12.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--rb-vino)}",
    ".rh-lg .lg .lg-ph i{font-style:normal;font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--rb-line2)}",
    "@media(min-width:800px){.rh-lg{grid-template-columns:repeat(6,1fr)}}",

    /* --- logo dentro de la cinta y sello en el hero --- */
    "#rh-mq img{height:16px;width:auto;filter:brightness(0) invert(1);opacity:.9}",
    "#rh-hero .he-sello{position:absolute;right:-30px;bottom:-30px;width:190px;height:190px;border-radius:50%;",
    "border:1px dashed rgba(148,70,84,.35);display:none;align-items:center;justify-content:center;z-index:3}",
    "#rh-hero .he-sello span{font-family:var(--rb-display);font-size:13px;font-weight:700;letter-spacing:.3em;color:var(--rb-vino);opacity:.5}",
    "@media(min-width:900px){#rh-hero .he-sello{display:flex}}"
  ].join(""));

  /* ---- 4e. Estilos v3.1: isotipo de marca --------------------- */
  css([
    "#rh-hero .he-iso{position:absolute;right:-18px;bottom:-18px;width:120px;height:120px;border-radius:50%;z-index:5;",
    "box-shadow:0 14px 30px rgba(110,49,60,.28);background:#fff;display:none}",
    "@media(min-width:900px){#rh-hero .he-iso{display:block;width:150px;height:150px;right:-26px;bottom:-26px}}",
    "#rh-esencia .es-iso{position:absolute;right:-14%;top:50%;transform:translateY(-50%);width:min(560px,78vw);",
    "height:auto;opacity:.12;pointer-events:none;z-index:1;border-radius:50%}",
    "@media(min-width:900px){#rh-esencia .es-iso{right:-4%;opacity:.16}}",
    "#rh-mq img{height:22px;border-radius:50%;filter:none;opacity:1}",
    "#rh-foot .ft-lg img{height:52px;width:auto;border-radius:50%}"
  ].join(""));

  /* ---- 4f. Estilos: historia de la marca ---------------------- */
  css([
    ".rh-hist2{display:grid;grid-template-columns:1fr;gap:14px;counter-reset:hi}",
    ".rh-hist2 .hi{position:relative;background:#fff;border:1px solid var(--rb-line);border-radius:20px;padding:24px 22px}",
    ".rh-hist2 .hi b{display:inline-block;font-family:var(--rb-display);font-size:15px;font-weight:700;letter-spacing:.08em;",
    "color:#fff;background:var(--rb-vino);border-radius:99px;padding:7px 14px;line-height:1}",
    ".rh-hist2 .hi h3{font-family:var(--rb-display);font-size:21px;font-weight:600;color:var(--rb-vino);margin:14px 0 8px;line-height:1.15}",
    ".rh-hist2 .hi p{font-size:13.5px;line-height:1.7;color:var(--rb-muted);margin:0}",
    ".rh-hist-ci{max-width:620px;margin:26px auto 0;text-align:center;font-family:var(--rb-display);font-style:italic;",
    "font-size:17px;line-height:1.5;color:var(--rb-ocre)}",
    "@media(min-width:800px){.rh-hist2{grid-template-columns:repeat(3,1fr);gap:18px}",
    ".rh-hist2 .hi:not(:last-child):after{content:'';position:absolute;top:34px;right:-13px;width:8px;height:8px;",
    "border-top:2px solid var(--rb-line2);border-right:2px solid var(--rb-line2);transform:rotate(45deg)}}"
  ].join(""));

  /* ---- 4g. Estilos: el logo en toda la pagina ---------------- */
  css([
    /* logo del header: sello + palabra */
    ".rh-logo{display:inline-flex;align-items:center;gap:10px}",
    ".rh-logo .lg-iso{height:40px;width:40px;border-radius:50%;flex:0 0 auto}",
    ".rh-logo .lg-tx{font-family:var(--rb-display);font-weight:700;font-size:21px;letter-spacing:.16em;color:var(--rb-vino);line-height:1}",
    "@media(min-width:900px){.rh-logo .lg-iso{height:46px;width:46px}.rh-logo .lg-tx{font-size:23px}}",
    "#rh-drawer .rh-logo .lg-iso{height:38px;width:38px}",

    /* separador con sello */
    ".rh-div{display:flex;align-items:center;justify-content:center;gap:18px;padding:34px 18px;background:var(--rb-hueso)}",
    ".rh-div img{width:56px;height:56px;border-radius:50%;box-shadow:0 8px 20px rgba(110,49,60,.18)}",
    ".rh-div .ln{flex:0 1 190px;height:1px;background:linear-gradient(90deg,transparent,var(--rb-line2),transparent)}",

    /* sello dentro de las placas cuando falta una foto */
    ".rh-img:before{background:var(--rh-iso) center/52% auto no-repeat;content:'';font-size:0}",
    ".rh-img:after{bottom:12px;font-size:8px}",
    ".rh-rev .rv-av .rh-img:before{background-size:100% auto}",

    /* logo vertical en la esencia */
    "#rh-esencia .es-lg--full{height:auto;width:clamp(110px,26vw,150px);filter:none;margin-bottom:18px;",
    "background:rgba(255,255,255,.94);border-radius:18px;padding:10px 14px}"
  ].join(""));
  css(":root{--rh-iso:url('" + (CFG.marca.isotipo || "") + "')}");

  /* ---- 4h. Header blanco con logo y elementos en borgoña ------- */
  css(":root{--rh-head-bg:" + (CFG.marca.colorHeader || "#FFFFFF") + "}");
  css([
    /* tipografia propia, sin depender del tema */
    "#rh-bar,#rh-head,#rh-drawer{font-family:var(--rb-sans)}#rh-head a,#rh-drawer a{text-decoration:none}",
    /* barra */
    "#rh-head{background:var(--rh-head-bg);backdrop-filter:none;-webkit-backdrop-filter:none;border-bottom:1px solid var(--rb-line)}",
    "#rh-head.sc{box-shadow:0 8px 24px rgba(110,49,60,.10)}",
    /* logo: el archivo del logo es blanco; este filtro lo pinta borgoña (#944654) */
    "#rh-head .rh-logo,#rh-drawer .dr-top .rh-logo{color:var(--rb-vino)}",
    ".rh-logo .lg-full{display:block;height:44px;width:auto;max-width:none}",
    "#rh-head .rh-logo .lg-full,#rh-drawer .dr-top .rh-logo .lg-full{filter:brightness(0) saturate(100%) invert(31%) sepia(67%) saturate(480%) hue-rotate(299deg) brightness(90%) contrast(86%)}",
    "@media(min-width:900px){#rh-head .rh-logo .lg-full{height:54px}}",
    "#rh-drawer .rh-logo .lg-full{height:42px}",
    "#rh-head .rh-logo .lg-tx,#rh-drawer .dr-top .lg-tx{color:var(--rb-vino)}",
    /* links del menu (solo el primer nivel; el desplegable sigue siendo una tarjeta blanca) */
    "#rh-head .rh-li>a{color:var(--rb-vino)}",
    "#rh-head .rh-li>a:after{background:var(--rb-vino)}",
    /* iconos: buscar, cuenta, carrito, menu */
    "#rh-head .rh-ib,#rh-drawer .dr-top .rh-ib{color:var(--rb-vino)}",
    "#rh-head .rh-ib:hover,#rh-drawer .dr-top .rh-ib:hover{background:var(--rb-vino-sf)}",
    "#rh-head .rh-ib b{background:var(--rb-vino);color:#fff}",
    /* foco de teclado visible */
    "#rh-head a:focus-visible,#rh-head button:focus-visible,#rh-drawer .dr-top button:focus-visible{outline:2px solid var(--rb-vino);outline-offset:3px}",
    /* menu movil: la franja de arriba repite el header */
    "#rh-drawer .dr-top{background:var(--rh-head-bg);margin:0;padding:11px 20px;border-bottom:1px solid var(--rb-line)}"
  ].join(""));

  /* ---- 4i. Estilos v2.5: perrito del logo en el hero ----------- */
  css([
    /* margen a los costados: en el celular el texto pegaba contra el borde */
    "#rh-hero{padding:0 18px}",
    "#rh-hero.he--pe .rh-wrap{padding:44px 0 56px;gap:40px}",
    "#rh-hero .he-pe{position:relative;z-index:1;display:flex;align-items:center;justify-content:center}",
    "#rh-hero .pe-c{position:relative;z-index:0;display:block;width:min(300px,74vw);aspect-ratio:1/1;border-radius:50%}",
    /* aro punteado alrededor, como un sello */
    "#rh-hero .pe-c:before{content:'';position:absolute;inset:-16px;border-radius:50%;",
    "border:1.5px dashed rgba(148,70,84,.32);pointer-events:none}",
    /* resplandor cálido detrás del perrito */
    "#rh-hero .pe-c:after{content:'';position:absolute;inset:-18%;z-index:-1;border-radius:50%;",
    "background:radial-gradient(closest-side,rgba(255,175,88,.38),rgba(255,175,88,0));pointer-events:none}",
    "#rh-hero .pe-c img{width:100%;height:100%;border-radius:50%;object-fit:cover;box-shadow:0 26px 54px rgba(110,49,60,.24)}",
    "@media(min-width:900px){#rh-hero.he--pe .rh-wrap{padding:64px 0 72px;gap:50px}",
    "#rh-hero .pe-c{width:min(430px,calc(100% - 48px))}#rh-hero .pe-c:before{inset:-22px}}"
  ].join(""));

  /* ---- 4j. Tema escondido de verdad -------------------------- */
  /* Tiendanube vuelve a mostrar algunas piezas por su cuenta: el pie de
     página trae "display-when-content-ready", una regla del tema con
     display:block!important que le ganaba al ocultado. Estas reglas
     ganan siempre, pero solo mientras el home propio está montado
     (la clase rh-on se saca si hay que devolver el tema). */
  css([
    "html.rh-on body [data-rh-hid][data-rh-hid]{display:none!important}",
    "html.rh-on body footer[data-store='footer'],html.rh-on body .js-footer-legal{display:none!important}"
  ].join(""));

  /* ---- 4k. Estilos v2.6: correcciones de la planilla ---------- */
  /* los destacados (antes coral) toman el color del panel */
  css(":root{--rb-verde:" + (CFG.marca.colorDestacado || "#2F4A3A") + ";--rb-coral:var(--rb-verde)}");
  css([
    /* fondo blanco y texto solo para Google / lectores de pantalla */
    ".rh-sec--blanco{background:#fff}",
    ".rh-div{background:#fff}",
    ".rh-sr{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",

    /* header: hamburguesa izquierda, logo al centro, iconos a la derecha */
    "#rh-head .rh-nav{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;padding:0 10px}",
    "#rh-head .nv-l{justify-self:start;display:flex;align-items:center}",
    "#rh-head .rh-logo{justify-self:center}",
    "#rh-head .rh-acts{justify-self:end;margin-left:0;gap:0}",
    "#rh-head .rh-burger{display:inline-flex}",
    "#rh-head .rh-logo .lg-full,#rh-drawer .rh-logo .lg-full{height:26px;width:auto;max-width:42vw;object-fit:contain}",
    "#rh-drawer .rh-logo .lg-full{height:34px;max-width:60vw}",
    "#rh-head .rh-logo .lg-iso,#rh-drawer .rh-logo .lg-iso{height:36px;width:36px;border-radius:0;object-fit:contain}",
    "#rh-head .ib-acc{display:none}",
    "@media(min-width:600px){#rh-head .ib-acc{display:inline-flex}#rh-head .rh-acts{gap:4px}}",
    "@media(min-width:900px){#rh-head .rh-nav{display:flex;justify-content:flex-start;gap:28px;padding:0 28px}#rh-head .nv-l{display:none}#rh-head .rh-logo{margin-right:4px}#rh-head .rh-logo .lg-full{height:34px}#rh-head .rh-logo .lg-iso{height:36px;width:36px}#rh-head .rh-acts{margin-left:auto}}",

    /* menu lateral: sale desde la izquierda; en compu es un panel */
    "#rh-drawer{transform:translateX(-100%);visibility:hidden;transition:transform .32s cubic-bezier(.4,0,.2,1),visibility 0s linear .32s}",
    "#rh-drawer.on{transform:none;visibility:visible;transition:transform .32s cubic-bezier(.4,0,.2,1),visibility 0s}",
    "#rh-drawer .dr-acc{display:block;text-align:center;font-size:13px;font-weight:800;letter-spacing:.06em;color:var(--rb-vino);padding:8px 0;text-decoration:none}",
    "#rh-dr-bg{position:fixed;inset:0;z-index:9994;background:rgba(110,49,60,.42);opacity:0;visibility:hidden;transition:opacity .3s ease,visibility .3s ease}",
    "#rh-dr-bg.on{opacity:1;visibility:visible}",
    "@media(min-width:600px) and (max-width:899px){#rh-drawer{right:auto;width:min(420px,88vw)}#rh-drawer.on{box-shadow:24px 0 60px rgba(110,49,60,.2)}}",
    "@media(min-width:900px){#rh-head .rh-burger{display:none}}",

    /* banners: la foto entera, sin recortar */
    "#rh-banner{position:relative;background:#fff}",
    "#rh-banner .bn-track{display:flex;align-items:flex-start;overflow-x:auto;scroll-snap-type:x mandatory;",
    "-ms-overflow-style:none;scrollbar-width:none;overscroll-behavior-x:contain}",
    "#rh-banner .bn-track::-webkit-scrollbar{display:none}",
    "#rh-banner .bn-s{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always}",
    "#rh-banner .bn-s a{display:block}",
    "#rh-banner .bn-img{display:block;width:100%;height:auto;aspect-ratio:auto 3/4;background:var(--rb-hueso);-webkit-user-drag:none}",
    "@media(min-width:700px){#rh-banner .bn-s{display:flex;justify-content:center}#rh-banner .bn-s>a{display:block;width:100%;text-align:center}#rh-banner .bn-img{width:100%;height:min(38.4615vw,calc(100svh - 108px));max-height:calc(100svh - 108px);aspect-ratio:auto 2.6/1;object-fit:contain;margin:0 auto}#rh-banner .bn-dots{position:absolute;left:0;right:0;bottom:8px;padding:0}}",
    "#rh-banner .bn-dots{display:flex;justify-content:center;align-items:center;gap:6px;padding:14px 0 2px}",
    "#rh-banner .rh-dot:focus-visible{outline:2px solid var(--rb-vino);outline-offset:3px}",

    /* categorias: carrusel tipo Puck, foto y nombre abajo */
    "#rh-categorias .rh-hd{margin-bottom:26px}",
    ".rh-catc{display:block;width:72%}",
    ".rh-catc .rh-img{aspect-ratio:var(--ct-ar,1/1);border-radius:14px;background:#F2F2F2}",
    ".rh-catc b{display:block;font-size:15.5px;font-weight:700;line-height:1.3;color:var(--rb-tinta);margin-top:12px}",
    ".rh-catc:hover .rh-img img{transform:scale(1.04)}",
    ".rh-catc:focus-visible{outline:2px solid var(--rb-vino);outline-offset:4px;border-radius:14px}",
    "@media(min-width:600px){.rh-catc{width:44%}}",
    "@media(min-width:900px){.rh-catc{width:calc(25% - 12px)}}",

    /* comparador: fondo bordo, tabla blanca, 4 productos */
    ".rh-cp table{min-width:860px}",
    ".rh-cp thead th,.rh-cp tbody th{background:#fff}",
    ".rh-hint{text-align:center;font-size:12px;color:var(--rb-muted);margin:12px 0 0}",
    ".rh-sec--tinta .rh-hint,.rh-sec--vino .rh-hint{color:#fff}",
    "@media(min-width:900px){.rh-hint{display:none}}",   /* en compu la tabla entra entera */

    /* mail con 10% */
    ".rh-cup form{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:24px}",
    ".rh-cup input[type=email]{flex:1 1 240px;max-width:340px;min-width:0;border:2px solid transparent;border-radius:99px;",
    "background:#fff;padding:15px 22px;font-family:var(--rb-sans);font-size:16px;color:var(--rb-tinta);outline:none}",
    ".rh-cup input[type=email]::placeholder{color:var(--rb-muted)}",
    ".rh-cup input[type=email]:focus{border-color:var(--rb-arena)}",
    ".rh-cup .cu-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}",
    ".rh-cup .cu-msg{font-size:13px;line-height:1.5;color:#fff;margin:12px 0 0;min-height:1.5em}",
    ".rh-cup .cu-ok p{font-size:15px;line-height:1.6;color:#fff;margin:0}",
    ".rh-cup [hidden]{display:none!important}",
    ".rh-cup .rh-cta:focus-visible{outline:2px solid #fff;outline-offset:3px}",

    /* pie de pagina blanco */
    "#rh-foot{background:#fff;color:var(--rb-tinta);border-top:1px solid var(--rb-line)}",
    "#rh-foot a{text-decoration:none}",
    "#rh-foot .ft-g{padding-top:44px}",
    "#rh-foot .ft-lg{color:var(--rb-vino)}",
    "#rh-foot h5,#rh-foot .ft-pay b{color:var(--rb-vino)}",
    "#rh-foot ul a,#rh-foot .ft-legal a{color:var(--rb-tinta)}",
    "#rh-foot ul a:hover,#rh-foot .ft-legal a:hover{color:var(--rb-vino);text-decoration:underline}",
    "#rh-foot .ft-soc a{border-color:var(--rb-line2);color:var(--rb-vino)}",
    "#rh-foot .ft-soc a:hover{background:var(--rb-vino);border-color:var(--rb-vino);color:#fff}",
    "#rh-foot .ft-chips span{border-color:var(--rb-line2);background:var(--rb-vino-sf)}",
    "#rh-foot .ft-bt{border-top-color:var(--rb-line)}"
  ].join(""));

  /* ---- 5. Piezas de HTML ------------------------------------- */
  /* logo del header y del menu movil (si falla la imagen, queda el nombre) */
  function logoHeaderHTML() {
    var m = CFG.marca.logoHeader;
    if (!m) return logoHTML();
    var iso = CFG.marca.isotipo;
    return (iso ? '<img class="lg-iso" src="' + esc(iso) + '" alt="" onerror="this.remove()">' : "") +
      '<img class="lg-full" src="' + esc(m) + '" alt="' + esc(CFG.marca.nombre) + '" ' +
      'onerror="this.nextSibling.style.display=\'inline\';this.remove()">' +
      '<span class="lg-tx" style="display:none">' + esc(CFG.marca.nombre) + "</span>";
  }
  function logoHTML() {
    var m = CFG.marca.isotipo;
    return (m ? '<img class="lg-iso" src="' + esc(m) + '" alt="" onerror="this.remove()">' : "") +
      '<span class="lg-tx">' + esc(CFG.marca.nombre) + "</span>";
  }
  /* separador con el sello de la marca */
  function secDivisor() {
    var m = CFG.marca.isotipo;
    if (!m) return "";
    return '<div class="rh-div rh-rv"><span class="ln"></span>' +
      '<img src="' + esc(m) + '" alt="' + esc(CFG.marca.nombre) + '" onerror="this.remove()">' +
      '<span class="ln"></span></div>';
  }
  function svg(d, w) {
    return '<svg viewBox="0 0 24 24" width="' + (w || 21) + '" height="' + (w || 21) + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>";
  }
  var FLECHA = '<path d="M5 12h14M13 6l6 6-6 6"/>';
  function flechas(id) {
    return '<div class="rh-ctr"><button class="rh-nav-b" data-car="' + id + '" data-dir="-1" aria-label="Anterior">' +
      svg('<path d="M15 18l-6-6 6-6"/>', 19) + "</button>" +
      '<div class="rh-dots" data-dots="' + id + '"></div>' +
      '<button class="rh-nav-b" data-car="' + id + '" data-dir="1" aria-label="Siguiente">' +
      svg('<path d="M9 18l6-6-6-6"/>', 19) + "</button></div>";
  }
  function head2(eye, tit, sub, centro) {
    return '<div class="rh-hd' + (centro ? " rh-hd--c" : "") + ' rh-rv">' +
      (eye ? '<p class="rh-eye">' + esc(eye) + "</p>" : "") +
      '<h2 class="rh-h2">' + tit + "</h2>" +
      (sub ? '<p class="rh-sub">' + esc(sub) + "</p>" : "") + "</div>";
  }

  /* --- barra de anuncios + header ------------------------------
     v2.6: menú hamburguesa a la izquierda, RUMBIS al centro y
     buscar, mi cuenta y carrito a la derecha (compu y celular). */
  function secHeader() {
    var an = (CFG.anuncios || []).map(function (t, i) {
      return '<span class="' + (i === 0 ? "on" : "") + '">' + esc(t) + "</span>";
    }).join("");
    return '<div id="rh-bar">' + an + "</div>" +
      '<header id="rh-head"><div class="rh-nav">' +
        '<div class="nv-l"><button class="rh-ib rh-burger" id="rh-burger" type="button" aria-label="Menú" aria-controls="rh-drawer" aria-expanded="false">' + svg('<path d="M4 7h16M4 12h16M4 17h16"/>') + "</button></div>" +
        '<a class="rh-logo" href="/">' + logoHeaderHTML() + "</a>" +
        '<nav id="rh-desktop-nav" aria-label="Navegación principal"><button id="rh-products" type="button" aria-controls="rh-mega" aria-expanded="false">Productos' + svg('<path d="m6 9 6 6 6-6"/>') + "</button></nav>" +
        '<div class="rh-acts">' +
          '<button class="rh-ib" id="rh-search" type="button" aria-label="Buscar">' + svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>') + "</button>" +
          '<a class="rh-ib ib-acc" href="/account/login/" aria-label="Mi cuenta">' + svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>') + "</a>" +
          '<a class="rh-ib" id="rh-cart" href="/carrito" aria-label="Carrito">' + svg('<path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z"/><path d="M9 7a3 3 0 0 1 6 0"/>') + '<b style="display:none">0</b></a>' +
        "</div></div>" + desktopMega() + "</header>";
  }
  function desktopMega() {
    var cols = (CFG.menu || []).map(function (m) {
      var subs = (m.subs || []).map(function (x) { return '<a href="' + esc(x.u) + '">' + esc(x.t) + "</a>"; }).join("");
      return '<section class="mega-col"><a href="' + esc(m.url) + '">' + esc(m.texto) + '</a><div class="mega-sub">' + subs + "</div></section>";
    }).join("");
    return '<div id="rh-mega" aria-label="Categorías de productos"><div class="mega-inner"><a class="mega-all" href="/productos/">Todos los productos</a><div class="mega-grid">' + cols + "</div></div></div>";
  }
  function drawer() {
    var li = (CFG.menu || []).map(function (m) {
      var s = (m.subs || []).map(function (x) { return '<a href="' + esc(x.u) + '">' + esc(x.t) + "</a>"; }).join("");
      return '<a href="' + esc(m.url) + '">' + esc(m.texto) + "</a>" + (s ? '<div class="dr-sub">' + s + "</div>" : "");
    }).join("");
    return '<div id="rh-dr-bg"></div>' +
      '<div id="rh-drawer" role="dialog" aria-label="Menú"><div class="dr-top"><span class="rh-logo">' + logoHeaderHTML() + "</span>" +
      '<button class="rh-ib" id="rh-close" type="button" aria-label="Cerrar">' + svg('<path d="M6 6l12 12M18 6L6 18"/>') + "</button></div>" +
      '<nav><a href="/productos/">Todos los productos</a>' + li + "</nav>" +
      '<div class="dr-ft"><a class="dr-acc" href="/account/login/">Mi cuenta</a>' +
      '<a class="rh-cta" href="' + esc(wa("Hola Rumbis, tengo una consulta")) + '" target="_blank" rel="noopener">Escribinos por WhatsApp</a>' +
      '<p style="font-size:12px;color:var(--rb-muted);margin:0;text-align:center">' + esc(CFG.marca.horario) + "</p></div></div>";
  }

  /* --- banners (carrusel de arriba) ---------------------------
     Cada banner es una foto con el texto incluido: 2.6:1 en compu y
     3:4 en celular. Se muestran enteras, sin recortar. */
  function secBanner() {
    var b = CFG.banner;
    if (!b || !b.slides) return "";
    var sl = b.slides.filter(function (x) { return x && (x.imgCompu || x.imgCelu); });
    if (!sl.length) return "";
    var g = sl.map(function (x, i) {
      var com = cldFoto(x.imgCompu || x.imgCelu), cel = cldFoto(x.imgCelu || x.imgCompu);
      var pic = "<picture>" + (cel !== com ? '<source media="(max-width: 699px)" srcset="' + esc(cel) + '">' : "") +
        '<img class="bn-img" src="' + esc(com) + '" alt="' + esc(x.alt || "") + '"' +
        (i === 0 ? ' loading="eager" fetchpriority="high"' : ' loading="lazy" fetchpriority="low"') + ' decoding="async"></picture>';
      return '<div class="bn-s" role="group" aria-roledescription="banner" aria-label="' + (i + 1) + " de " + sl.length + '">' +
        (x.url ? '<a href="' + esc(x.url) + '">' + pic + "</a>" : pic) + "</div>";
    }).join("");
    return '<section id="rh-banner" aria-label="Destacados">' +
      (b.titulo ? '<h1 class="rh-sr">' + esc(b.titulo) + "</h1>" : "") +
      '<div class="bn-track">' + g + "</div>" +
      (sl.length > 1 ? '<div class="bn-dots"></div>' : "") + "</section>";
  }

  function secSellos() {
    var g = (CFG.sellos || []).map(function (s) {
      return '<div class="se"><i>' + ico(s.ico) + "</i><div><b>" + esc(s.titulo) + "</b><span>" + esc(s.sub) + "</span></div></div>";
    }).join("");
    return '<section id="rh-sellos"><div class="se-g">' + g + "</div></section>";
  }

  /* --- categorias (carrusel tipo Puck: foto y nombre abajo) ---- */
  function secCats() {
    var c = CFG.categorias;
    if (!c || !c.items || !c.items.length) return "";
    var ar = /^\s*\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?\s*$/.test(c.proporcion || "") ? c.proporcion.replace(/\s/g, "") : "1/1";
    var g = c.items.map(function (x, i) {
      var src = cldFoto(x.img, ar.replace("/", ":"), 900);
      return '<a class="rh-catc" href="' + esc(x.url) + '">' +
        foto(src, x.nombre, i, "", { fb: src !== x.img ? x.img : "" }) +
        "<b>" + esc(x.nombre) + "</b></a>";
    }).join("");
    return '<section class="rh-sec rh-sec--blanco" id="rh-categorias" style="--ct-ar:' + ar + '"><div class="rh-wrap">' +
      head2(c.eyebrow || "", c.titulo, c.sub || "", true) +
      '<div class="rh-car rh-rv"><div class="rh-track" id="car-cats">' + g + "</div>" + flechas("car-cats") + "</div>" +
      "</div></section>";
  }

  /* --- tarjeta de producto ------------------------------------- */
  function cardProd(x, i) {
    return '<article class="rh-prod">' +
      '<a href="' + esc(x.url) + '" style="position:relative;display:block">' +
        (x.badge ? '<span class="rh-badge">' + esc(x.badge) + "</span>" : "") +
        foto(x.img, x.nombre, i, "", { set: x.imgSet, fb: x.imgFb, sizes: "(min-width: 420px) 290px, 72vw" }) + "</a>" +
      '<div class="pr-bd">' +
        "<h3>" + esc(x.nombre) + "</h3>" +
        (x.sub ? "<p>" + esc(x.sub) + "</p>" : "") +
        '<div class="pr-pz"><b>' + esc(x.precio || "") + "</b>" + (x.anterior ? "<s>" + esc(x.anterior) + "</s>" : "") + "</div>" +
        '<div class="pr-cu">6 cuotas sin interés · Envío a todo el país</div>' +
        '<a class="pr-bt" href="' + esc(x.url) + '">Ver producto</a>' +
      "</div></article>";
  }

  /* --- fila de productos (se llena con productos reales) -------- */
  function secFila(f, items) {
    if (!items.length) return "";
    var fondo = f.fondo === "gris" ? " rh-sec--gris" : f.fondo === "blanco" ? " rh-sec--blanco" : "";
    return '<section class="rh-sec' + fondo + '" id="rh-' + esc(f.id) + '"><div class="rh-wrap">' +
      head2(f.eyebrow, f.titulo, f.sub, true) +
      '<div class="rh-car rh-rv"><div class="rh-track" id="car-' + esc(f.id) + '">' +
        items.map(cardProd).join("") + "</div>" + flechas("car-" + f.id) + "</div>" +
      (f.verTodo ? '<div style="text-align:center;margin-top:22px"><a class="rh-cta rh-cta--gh" href="' + esc(f.verTodo.url) + '">' + esc(f.verTodo.texto) + "</a></div>" : "") +
      "</div></section>";
  }

  function secMarquee() {
    var mk = CFG.marca.isotipo || CFG.marca.logo;
    var lg = mk ? '<img src="' + esc(mk) + '" alt="" onerror="this.remove()">' : "";
    var uno = (CFG.marquee || []).map(function (t) { return "<span>" + esc(t) + lg + "</span>"; }).join("");
    return '<section id="rh-mq"><div class="mq-in">' + uno + uno + "</div></section>";
  }

  /* --- como elegimos ------------------------------------------- */
  function secMarca() {
    var m = CFG.marcaSlides;
    var g = (m.items || []).map(function (x, i) {
      return '<article class="rh-ms">' + foto(x.img, x.titulo, i) +
        '<div class="ms-bd"><div class="ms-n">' + esc(x.num) + "</div>" +
        '<span class="ms-t">' + esc(x.tag) + "</span><h3>" + esc(x.titulo) + "</h3><p>" + esc(x.texto) + "</p></div></article>";
    }).join("");
    return '<section class="rh-sec rh-sec--blanco" id="rh-marca"><div class="rh-wrap">' +
      head2(m.eyebrow || "", m.titulo, m.sub, true) +
      '<div class="rh-car rh-rv"><div class="rh-track" id="car-marca">' + g + "</div>" + flechas("car-marca") + "</div>" +
      "</div></section>";
  }

  function secStats() {
    var g = (CFG.stats || []).map(function (s) {
      return '<div class="rh-rv"><b data-n="' + esc(s.valor) + '" data-suf="' + esc(s.sufijo || "") + '" data-dec="' + (s.decimal ? 1 : 0) + '">0</b><span>' + esc(s.label) + "</span></div>";
    }).join("");
    return '<section class="rh-sec rh-sec--tinta" id="rh-stats"><div class="rh-wrap"><div class="rh-stats">' + g + "</div></div></section>";
  }

  /* --- comparador tipo tabla ----------------------------------- */
  function secCmp() {
    var c = CFG.comparador;
    if (!c || !c.cols || !c.cols.length) return "";
    var th = c.cols.map(function (x, i) {
      return "<th>" + (x.badge ? '<span class="cp-b">' + esc(x.badge) + "</span>" : "") +
        '<span class="cp-n">' + esc(x.nombre) + "</span>" +
        '<span class="cp-p">' + esc(x.precio) + "</span></th>";
    }).join("");
    var body = (c.filas || []).map(function (f) {
      return "<tr><th>" + esc(f.t) + "</th>" + (f.v || []).map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("") + "</tr>";
    }).join("");
    var foot = c.cols.map(function (x) {
      return '<td><a href="' + esc(x.url) + '">Ver producto</a></td>';
    }).join("");
    return '<section class="rh-sec rh-sec--tinta" id="rh-comparador"><div class="rh-wrap">' +
      head2(c.eyebrow, c.titulo, c.sub, true) +
      '<div class="rh-cp rh-rv"><table><thead><tr><th></th>' + th + "</tr></thead>" +
      "<tbody>" + body + "</tbody><tfoot><tr><td></td>" + foot + "</tr></tfoot></table></div>" +
      (c.ayuda ? '<p class="rh-hint">' + esc(c.ayuda) + "</p>" : "") +
      "</div></section>";
  }

  /* --- mensajes de clientes ------------------------------------- */
  function secMsg() {
    var m = CFG.mensajes;
    if (!m || !m.items || !m.items.length) return "";
    var tic = svg('<path d="M20 6L9 17l-5-5"/>', 14);
    var g = m.items.map(function (x) {
      return '<article class="rh-msg"><p>' + esc(x.txt) + "</p>" +
        '<span class="mg-f"><b>' + esc(x.nombre) + "</b> · " + esc(x.hora) + '<span class="mg-ok">' + tic + "</span></span></article>";
    }).join("");
    return '<section class="rh-sec rh-sec--arena" id="rh-mensajes"><div class="rh-wrap">' +
      head2(m.eyebrow || "", m.titulo, m.sub, true) +
      '<div class="rh-car rh-rv"><div class="rh-track" id="car-msg">' + g + "</div>" + flechas("car-msg") + "</div>" +
      "</div></section>";
  }

  /* --- carrusel de videos infinito (siempre en silencio y en loop) --- */
  /* Cloudinary: versión liviana del video (720p, calidad automática,
     sin audio) y portada automática sacada del mismo video. Si la
     versión liviana falla, se usa el link original. */
  var CLD = /^(https?:\/\/res\.cloudinary\.com\/[^\/]+\/video\/upload\/)(v\d+\/.+)$/;
  /* los .mov (y otros formatos) se piden como .mp4: así se ven en
     cualquier celular y navegador */
  function aMp4(p) { return p.replace(/\.(mov|qt|m4v|avi|mkv|3gp)$/i, ".mp4"); }
  function cldVideo(u) {
    var m = CLD.exec(u || "");
    if (!m) return u;
    return CFG.videos.optimizarCloudinary !== false ? m[1] + "q_auto,vc_auto,ac_none,c_limit,h_720/" + aMp4(m[2]) : m[1] + aMp4(m[2]);
  }
  /* respaldo si la versión liviana falla: el mismo video, sin achicar */
  function cldOrig(u) {
    var m = CLD.exec(u || "");
    return m ? m[1] + aMp4(m[2]) : u;
  }
  function cldPortada(u) {
    var m = CLD.exec(u || "");
    return m ? m[1] + "so_0.5,q_auto,c_limit,h_720/" + m[2].replace(/\.[a-z0-9]+$/i, "") + ".jpg" : "";
  }
  function secVideos() {
    var v = CFG.videos;
    if (!v || !v.items) return "";
    var its = v.items.filter(function (x) { return x && (x.src || x.poster); });
    if (!its.length) return "";
    var g = its.map(function (x, i) {
      var src = x.src || "", opt = cldVideo(src), org = cldOrig(src), por = x.poster || cldPortada(src);
      return '<article class="rh-vd"><div class="vd-box">' + foto(por, "", i) +
        (src ? '<video data-src="' + esc(opt) + '"' + (opt !== org ? ' data-orig="' + esc(org) + '"' : "") +
          ' muted playsinline loop preload="none" disablepictureinpicture disableremoteplayback></video>' : "") +
        "</div></article>";
    }).join("");
    var PAUSA = svg('<path d="M9 6v12M15 6v12"/>', 17), PLAY = svg('<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>', 16);
    return '<section class="rh-sec rh-sec--tinta" id="rh-videos"><div class="rh-wrap">' +
      head2(v.eyebrow, v.titulo, v.sub, true) + "</div>" +
      '<div class="rh-vloop rh-rv" role="region" aria-label="Videos de Rumbis"><div class="vl-track">' + g + "</div></div>" +
      '<div class="rh-vl-ctl"><button type="button" aria-label="Pausar videos" aria-pressed="false">' +
        '<span class="i-pausa">' + PAUSA + '</span><span class="i-play">' + PLAY + "</span></button></div>" +
      "</section>";
  }

  /* --- esencia de marca ---------------------------------------- */
  function secEsencia() {
    var m = CFG.manifiesto;
    if (!m || m.activo === false) return "";
    var v = (m.valores || []).map(function (x) {
      return "<div><b>" + esc(x.t) + "</b><span>" + esc(x.d) + "</span></div>";
    }).join("");
    var lg = CFG.marca.logo ? '<img class="es-lg" src="' + esc(CFG.marca.logo) + '" alt="' + esc(CFG.marca.nombre) + '" onerror="this.remove()">' : "";
    lg = lg.replace('class="es-lg"', 'class="es-lg es-lg--full"');
    var fondo = CFG.marca.isotipo
      ? '<img class="es-iso" src="' + esc(CFG.marca.isotipo) + '" alt="" onerror="this.remove()">'
      : '<span class="es-mk">R</span>';
    return '<section class="rh-sec rh-sec--vino" id="rh-esencia">' + fondo + '<div class="rh-wrap rh-rv">' +
      lg + (m.eyebrow ? '<p class="rh-eye">' + esc(m.eyebrow) + "</p>" : "") +
      "<h2>" + m.titulo + '</h2><p class="es-tx">' + esc(m.texto) + "</p>" +
      '<span class="es-fi">' + esc(m.firma) + "</span>" +
      '<div class="es-v">' + v + "</div></div></section>";
  }

  /* --- historia de la marca ----------------------------------- */
  function secHistoria() {
    var h = CFG.historia;
    if (!h || h.activo === false || !h.items || !h.items.length) return "";
    var g = h.items.map(function (x) {
      return '<div class="hi rh-rv"><b>' + esc(x.anio) + "</b><h3>" + esc(x.t) + "</h3><p>" + esc(x.d) + "</p></div>";
    }).join("");
    return '<section class="rh-sec rh-sec--arena" id="rh-historia"><div class="rh-wrap">' +
      head2(h.eyebrow, h.titulo, h.sub, true) +
      '<div class="rh-hist2">' + g + "</div>" +
      (h.cierre ? '<p class="rh-hist-ci rh-rv">' + esc(h.cierre) + "</p>" : "") +
      "</div></section>";
  }

  /* --- faq ------------------------------------------------------- */
  function secFAQ() {
    var f = CFG.faq;
    var g = (f.items || []).map(function (x) {
      return '<div class="rh-fq"><button type="button">' + esc(x.q) + '<span class="fq-ic">+</span></button>' +
        '<div class="fq-a"><p>' + esc(x.a) + "</p></div></div>";
    }).join("");
    return '<section class="rh-sec rh-sec--blanco" id="rh-faq"><div class="rh-wrap">' +
      head2("DUDAS", f.titulo, "", true) + '<div class="rh-faq rh-rv">' + g + "</div></div></section>";
  }

  /* --- mail con 10% en la primera compra ----------------------- */
  function secCupon() {
    var c = CFG.cupon;
    if (!c || !c.activo) return "";
    var ph = c.placeholder || "Tu mail";
    return '<section class="rh-sec rh-sec--vino" id="rh-cupon"><div class="rh-wrap"><div class="rh-cup rh-rv">' +
      '<h2 class="rh-h2">' + esc(c.titulo) + "</h2>" +
      '<p class="rh-sub">' + esc(c.sub) + "</p>" +
      '<form id="rh-news" novalidate>' +
        '<label class="rh-sr" for="rh-news-mail">' + esc(ph) + "</label>" +
        '<input type="email" id="rh-news-mail" name="email" autocomplete="email" inputmode="email" required placeholder="' + esc(ph) + '">' +
        '<span class="cu-hp" aria-hidden="true"><input type="text" name="rh-hp" tabindex="-1" autocomplete="off"></span>' +
        '<button class="rh-cta" type="submit">' + esc(c.boton || "Quiero mi 10%") + "</button>" +
      "</form>" +
      '<p class="cu-msg" role="status" aria-live="polite"></p>' +
      '<div class="cu-ok" hidden><p>' + esc(c.exito) + "</p>" +
        '<div class="cu-box"><span class="cu-cod" id="rh-cod">' + esc(c.codigo) + "</span>" +
        '<button class="rh-cta" type="button" id="rh-copy">Copiar código</button></div></div>' +
      "</div></div></section>";
  }

  /* --- footer ---------------------------------------------------- */
  function secFooter() {
    var f = CFG.footer;
    var cols = (f.columnas || []).map(function (c) {
      var li = (c.links || []).map(function (l) {
        var ext = /^https?:/.test(l.u) ? ' target="_blank" rel="noopener"' : "";
        return '<li><a href="' + esc(l.u) + '"' + ext + ">" + esc(l.t) + "</a></li>";
      }).join("");
      return "<div><h5>" + esc(c.titulo) + "</h5><ul>" + li + "</ul></div>";
    }).join("");
    var gar = (f.garantias || []).map(function (g) {
      return "<div><i>" + ico(g.ico) + "</i>" + esc(g.t) + "</div>";
    }).join("");
    var chips = function (arr) {
      return '<div class="ft-chips">' + (arr || []).map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>";
    };
    var leg = (f.legalLinks || []).map(function (l) { return '<a href="' + esc(l.u) + '">' + esc(l.t) + "</a>"; }).join("");

    return '<footer id="rh-foot">' +
      (f.cta && f.mostrarCta !== false ? '<div class="ft-cta"><div class="in"><div><b>' + esc(f.cta.titulo) + "</b><p>" + esc(f.cta.texto) + "</p></div>" +
        '<a class="rh-cta" href="' + esc(wa("Hola Rumbis, tengo una consulta")) + '" target="_blank" rel="noopener">' + esc(f.cta.boton) + "</a></div></div>" : "") +
      (gar && f.mostrarGarantias !== false ? '<div class="ft-gar">' + gar + "</div>" : "") +
      '<div class="ft-g">' +
        '<div class="ft-cl"><div class="ft-lg">' +
          (CFG.marca.isotipo ? '<img src="' + esc(CFG.marca.isotipo) + '" alt="' + esc(CFG.marca.nombre) + '" onerror="this.parentNode.textContent=\'' + esc(CFG.marca.nombre) + '\'">' : esc(CFG.marca.nombre)) +
          "</div><p>" + esc(CFG.marca.claim) + "</p>" +
          '<p style="margin-top:8px">' + esc(CFG.marca.horario) + "<br>" + esc(CFG.marca.email) + "</p>" +
          '<div class="ft-soc"><a href="' + esc(CFG.marca.instagram) + '" target="_blank" rel="noopener" aria-label="Instagram">' +
            svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>') + "</a>" +
          '<a href="' + esc(CFG.marca.facebook) + '" target="_blank" rel="noopener" aria-label="Facebook">' +
            svg('<path d="M14 9h3V5h-3a4 4 0 0 0-4 4v2H8v4h2v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1z"/>') + "</a>" +
          '<a href="' + esc(wa("Hola Rumbis!")) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' +
            svg('<path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/><path d="M8.5 9.5c0 4 2 6 6 6 1-.2 1.5-.8 1.5-1.5l-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2c-.7 0-1.3.5-2 1z"/>') + "</a></div></div>" +
        cols + "</div>" +
      '<div class="ft-pay"><div class="ft-pay-g" style="max-width:1180px;margin:26px auto 0;display:grid;gap:18px">' +
        "<div><b>Medios de pago</b>" + chips(f.pagos) + "</div>" +
        "<div><b>Medios de envío</b>" + chips(f.envios) + "</div></div></div>" +
      '<div class="ft-bt"><span>' + esc(f.legal) + "</span>" +
      '<span class="ft-legal">' + leg + "</span></div></footer>";
  }

  function flotantes() {
    /* v2.7: el botón flotante de WhatsApp ya lo pone el tema de Tiendanube en toda la tienda;
       el propio quedaba duplicado. whatsappFlotante:true en marca lo vuelve a mostrar */
    return (CFG.marca.whatsappFlotante ? '<a id="rh-wa" href="' + esc(wa("Hola Rumbis, tengo una consulta")) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' +
      svg('<path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/><path d="M8.5 9.5c0 4 2 6 6 6 1-.2 1.5-.8 1.5-1.5l-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2c-.7 0-1.3.5-2 1z"/>', 25) + "</a>" : "") +
      '<button id="rh-top" aria-label="Volver arriba">' + svg('<path d="M12 19V5M6 11l6-6 6 6"/>', 19) + "</button>";
  }

  /* ---- 6. Buscador ------------------------------------------- */
  css([
    "#rh-find{position:fixed;inset:0;z-index:9996;background:rgba(110,49,60,.55);backdrop-filter:blur(6px);",
    "display:none;align-items:flex-start;justify-content:center;padding:14vh 18px 0}",
    "#rh-find.on{display:flex}",
    "#rh-find form{width:100%;max-width:560px;background:var(--rb-hueso);border-radius:18px;padding:10px 10px 10px 18px;display:flex;gap:10px;align-items:center}",
    "#rh-find input{flex:1 1 auto;border:0;background:none;font-family:var(--rb-sans);font-size:16px;color:var(--rb-tinta);outline:none}",
    "#rh-find button{border:0;border-radius:12px;background:var(--rb-vino);color:#fff;padding:13px 18px;font-size:12px;",
    "font-weight:800;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}"
  ].join(""));
  function buscador() {
    return '<div id="rh-find"><form action="/buscar" method="get">' +
      '<input type="search" name="q" placeholder="Buscar arneses, juguetes, snacks..." aria-label="Buscar">' +
      '<button type="submit">Buscar</button></form></div>';
  }

  /* ---- 7. Productos reales de la tienda ----------------------- */
  /* Respaldo: solo se usa si no se pueden leer los productos del tema */
  var RESPALDO = [
    { nombre: "Arnés H - Rumbis Balance", precio: "$69.000", anterior: "$82.500", badge: "16% OFF", url: "/productos/pretal-rumbis-balance-arnes-ergonomico-en-h-anti-tirones-18naf/" },
    { nombre: "Arnes Rumbis Fit Control", precio: "$50.540", anterior: "$57.400", badge: "12% OFF", url: "/productos/arnes-rumbis-fit-control-naranja-1ukh6/" },
    { nombre: "Correa Multifunción 5 en 1", precio: "$52.700", anterior: "", badge: "", url: "/productos/correa-multifuncion-rumbis-manos-libres-doble-agarre-y-sistema-antitirones-1qcdz/" },
    { nombre: "Correa Rumbis de 3 Metros", precio: "$32.500", anterior: "", badge: "", url: "/productos/correa-rumbis-3-metros-paseos-con-libertad-control-y-seguridad-tager/" },
    { nombre: "Correa Retráctil 5m LED Rumbis", precio: "$64.350", anterior: "$78.500", badge: "18% OFF", url: "/productos/correa-retractil-5m-led-rumbis/" },
    { nombre: "Rumbis Cinturón de Seguridad", precio: "$27.400", anterior: "", badge: "", url: "/productos/rumbis-cinturon-de-seguridad-jh07s/" },
    { nombre: "Alfombra de Olfato", precio: "$42.600", anterior: "", badge: "", url: "/productos/alfombra-de-olfato-6bbt7/" },
    { nombre: "Gigwi Duraspike Mamut", precio: "$39.400", anterior: "", badge: "", url: "/productos/gigwi-duraspike-mamut/" },
    { nombre: "Gigwi Wild Hunter Cocodrile", precio: "$31.800", anterior: "", badge: "", url: "/productos/gigwi-wild-hunter-cocodrile/" },
    { nombre: "GiGwi Ball 3", precio: "$25.480", anterior: "", badge: "", url: "/productos/gigwi-ball-3-triple-diversion-para-tu-perro/" },
    { nombre: "Soga trenzada reforzada", precio: "$21.000", anterior: "", badge: "", url: "/productos/soga-trenzada-reforzada-1aomi/" },
    { nombre: "Palito Glow In The Dark", precio: "$18.990", anterior: "", badge: "", url: "/productos/palito-glow-in-the-dark/" },
    { nombre: "Pelota Rugby con Correa", precio: "$10.990", anterior: "", badge: "", url: "/productos/pelota-rugby-con-correa/" },
    { nombre: "Action Baseball Con Soga Larga", precio: "$7.990", anterior: "", badge: "", url: "/productos/action-baseball-con-soga-larga/" },
    { nombre: "Flamenco para Snacks", precio: "$28.900", anterior: "", badge: "", url: "/productos/flamenco-para-snacks/" },
    { nombre: "Paños Higiénicos CanCat", precio: "$9.500", anterior: "", badge: "", url: "/productos/panos-higienicos-cancat-8wepw/" },
    { nombre: "Golocan Training Snack", precio: "$5.100", anterior: "", badge: "", url: "/productos/golocan-training-snack/" },
    { nombre: "Golocan Bocaditos Húmedos", precio: "$2.800", anterior: "", badge: "", url: "/productos/golocan-bocaditos-humedos/" },
    { nombre: "Golomiau Granja y Mar", precio: "$1.700", anterior: "$1.800", badge: "6% OFF", url: "/productos/golomiau-granja-y-mar/" },
    { nombre: "Cama Rectangular de Algodón", precio: "$75.600", anterior: "", badge: "", url: "/productos/cama-rectangular-de-algodon-cipres-mustang/" }
  ];

  function limpiaTxt(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
  function plano(s) {
    return limpiaTxt(s).toLowerCase().normalize ? limpiaTxt(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : limpiaTxt(s).toLowerCase();
  }
  function numPrecio(t) {
    t = String(t || "").replace(/[^\d.,]/g, "");
    if (!t) return 0;
    t = t.replace(/\./g, "").replace(",", ".");
    var v = parseFloat(t); return isNaN(v) ? 0 : v;
  }
  /* Foto del producto en alta calidad. Tiendanube muestra primero una
     miniatura borrosa y guarda las versiones buenas en srcset /
     data-srcset. Se juntan todas las versiones de la MISMA foto y se usa
     la más grande; el navegador elige la justa para cada pantalla. Si
     el tema solo trae una chica, se pide la de 640 px (con respaldo). */
  var TN_TAM = /-(\d+)-(\d+)\.(webp|jpe?g|png)(\?.*)?$/i;
  function baseFoto(u) { return u.replace(TN_TAM, ""); }
  function fotoDe(b) {
    var cand = [], vistos = {}, base0 = "";
    function add(u, w) {
      u = String(u || "").trim();
      if (!u || /placeholder|data:image|empty-placeholder/i.test(u)) return;
      if (u.indexOf("//") === 0) u = "https:" + u;
      if (!base0) base0 = baseFoto(u);
      if (baseFoto(u) !== base0 || vistos[u]) return;
      vistos[u] = 1;
      if (!w) { var m = TN_TAM.exec(u); w = m ? parseInt(m[1], 10) : 0; }
      cand.push({ u: u, w: w || 0 });
    }
    Array.prototype.slice.call(b.querySelectorAll("img")).forEach(function (im) {
      if (/secondary|hover/i.test(im.className || "") && base0) return;
      ["data-srcset", "srcset"].forEach(function (a) {
        String(im.getAttribute(a) || "").split(",").forEach(function (p) {
          var t = p.trim().split(/\s+/);
          if (t[0]) add(t[0], parseInt(t[1], 10) || 0);
        });
      });
      ["data-src", "src"].forEach(function (a) { add(im.getAttribute(a)); });
    });
    if (!cand.length) return { src: "", set: "", fb: "" };
    cand.sort(function (a, c) { return a.w - c.w; });
    var top = cand[cand.length - 1], src = top.u, fb = "";
    var set = cand.filter(function (c) { return c.w >= 240; }).map(function (c) { return c.u + " " + c.w + "w"; });
    if (top.w && top.w < 640 && TN_TAM.test(src)) {
      fb = src;
      src = src.replace(TN_TAM, "-640-0.$3$4");
      set.push(src + " 640w");
    }
    return { src: src, set: set.join(", "), fb: fb };
  }
  /* Fotos de Cloudinary: formato y calidad automáticos; con "ar" se
     recortan a esa proporción (centrando lo importante). */
  function cldFoto(u, ar, ancho) {
    var m = /^(https?:\/\/res\.cloudinary\.com\/[^\/]+\/image\/upload\/)(v\d+\/.+)$/.exec(u || "");
    if (!m) return u;
    return m[1] + "f_auto,q_auto" + (ar ? ",c_fill,g_auto,ar_" + ar : "") + (ancho ? ",w_" + ancho : "") + "/" + m[2];
  }
  function leerProductos() {
    if (!CFG.leerProductosDelTema || PREVIEW) return [];
    var cajas = document.querySelectorAll(".js-item-product, .js-product-table-item, [class*='item-product']");
    if (cajas.length < 3) cajas = document.querySelectorAll("[data-store^='product-item'], .js-product-container, .item");
    var out = [], vistos = {};
    Array.prototype.slice.call(cajas).forEach(function (b) {
      var a = b.querySelector("a[href*='/productos/']");
      if (!a) return;
      var url = a.getAttribute("href") || "";
      if (!url || /\/productos\/?(\?|$)/.test(url)) return;
      var clave = url.split("?")[0];
      if (vistos[clave]) return;

      var nom = b.querySelector(".js-item-name, [class*='item-name'], .item-title, h2, h3");
      nom = limpiaTxt(nom ? nom.textContent : (a.getAttribute("title") || ""));
      var img = b.querySelector("img"), fo = fotoDe(b);
      if (!nom && img) nom = limpiaTxt(img.getAttribute("alt"));
      if (!nom) return;

      var p = b.querySelector(".js-price-display, [class*='price-display']:not([class*='compare'])");
      var pa = b.querySelector(".js-compare-price-display, [class*='compare-price']");
      var precio = limpiaTxt(p ? p.textContent : "");
      var ant = limpiaTxt(pa ? pa.textContent : "");
      if (!precio) {
        var m = limpiaTxt(b.textContent).match(/\$\s?[\d.]+(,\d{2})?/g);
        if (m && m.length) precio = m[m.length - 1];
      }
      if (numPrecio(precio) <= 0) return;
      if (numPrecio(ant) <= numPrecio(precio)) ant = "";

      var of = b.querySelector("[class*='offer'], [class*='discount']");
      var badge = of ? limpiaTxt(of.textContent) : "";
      if (!/%/.test(badge) || /^0\s?%/.test(badge)) badge = "";

      vistos[clave] = 1;
      out.push({ nombre: nom, precio: precio, anterior: ant, badge: badge, url: url, img: fo.src, imgSet: fo.set, imgFb: fo.fb });
    });
    return out;
  }
  function filtrar(lista, palabras, max) {
    var r = lista;
    if (palabras && palabras.length) {
      var ps = palabras.map(plano);
      r = lista.filter(function (x) {
        var n = plano(x.nombre);
        for (var i = 0; i < ps.length; i++) if (n.indexOf(ps[i]) !== -1) return true;
        return false;
      });
    }
    return r.slice(0, max || 10);
  }

  /* ---- 7b. Newsletter de Tiendanube ------------------------- */
  /* Suma el mail a la lista de newsletter de la tienda. Usa el
     formulario de newsletter del propio tema (queda escondido en la
     página) para mandar los mismos datos que manda Tiendanube; si no
     lo encuentra, arma el pedido estándar de la plataforma. */
  function suscribir(mail) {
    try {
      var tf = document.querySelector("[data-store='newsletter-form'], form.js-newsletter, form[class*='newsletter']");
      if (tf && tf.tagName !== "FORM") tf = tf.querySelector("form") || (tf.closest ? tf.closest("form") : null);
      if (!tf) {
        var tp = document.querySelector("form input[name='type'][value='newsletter']");
        tf = tp ? tp.form : null;
      }
      var fd, url = location.pathname || "/";
      if (tf) {
        fd = new FormData(tf);
        var em = tf.querySelector("input[type='email'], input[name='email']");
        fd.set(em && em.name ? em.name : "email", mail);
        var sb = tf.querySelector("[type='submit'][name]");
        if (sb) fd.set(sb.name, sb.value || "");
        var ac = tf.getAttribute("action") || "";
        if (ac && !/winnie-pooh/i.test(ac)) url = ac;
      } else {
        fd = new FormData();
        fd.set("email", mail);
        fd.set("name", "Sin nombre");
        fd.set("message", "Pedido de inscripción a newsletter");
        fd.set("type", "newsletter");
        fd.set("winnie-pooh", "");
      }
      var body = window.URLSearchParams ? new URLSearchParams(fd) : fd;
      if (window.fetch) fetch(url, { method: "POST", body: body, credentials: "same-origin" }).catch(function () {});
    } catch (er) {}
  }

  /* ---- 8. Armado --------------------------------------------- */
  var CAPA = document.createElement("div");
  CAPA.id = "rh-wrapall";

  function construir() {
    var LISTA = leerProductos();
    if (LISTA.length < 3) LISTA = RESPALDO.slice(0);

    var F = {};
    (CFG.filas || []).forEach(function (f) { F[f.id] = secFila(f, filtrar(LISTA, f.filtro, f.max)); });

    return secHeader() +
    '<div id="rh-home">' +
      secBanner() +
      secCats() +
      secSellos() +
      secEsencia() +
      (F.fav || "") +
      secMarquee() +
      secVideos() +
      secStats() +
      secMsg() +
      secHistoria() +
      secMarca() +
      secDivisor() +
      secCmp() +
      secFAQ() +
      secDivisor() +
      secCupon() +
    "</div>" +
    secFooter() + drawer() + buscador() + flotantes();
  }

  /* ---- 9. Esconder el tema (sin borrarlo) -------------------- */
  var MANTENER = /modal|cart|carrito|popup|toast|overlay|whats|gtm|google|facebook|notif|drawer|nube|iframe|cookie/i;
  var temaDevuelto = false;
  function ocultarTema() {
    /* si ya se devolvió el tema (el home propio no se dibujó), no se
       vuelve a esconder: antes la pasada de los 2,5 s lo tapaba de nuevo */
    if (!CFG.ocultarTema || PREVIEW || temaDevuelto) return;
    document.documentElement.classList.add("rh-on");
    Array.prototype.slice.call(document.body.children).forEach(function (el) {
      if (el === CAPA || el.id === "rh-wrapall") return;
      var t = el.tagName;
      if (t === "SCRIPT" || t === "STYLE" || t === "NOSCRIPT" || t === "LINK" || t === "IFRAME" || t === "TEMPLATE") return;
      if (MANTENER.test((el.id || "") + " " + (el.className || ""))) return;
      if (el.getAttribute("data-rh-hid")) return;
      el.setAttribute("data-rh-hid", "1");
      el.setAttribute("data-rh-disp", el.style.display || "");
      el.style.setProperty("display", "none", "important");
    });
  }
  function devolverTema() {
    temaDevuelto = true;
    document.documentElement.classList.remove("rh-on");
    document.documentElement.classList.add("rh-listo");   /* v2.7: saca la cortina de la etiqueta de GTM */
    CAPA.style.display = "none";   /* sin header ni pie propios encima del tema */
    Array.prototype.slice.call(document.querySelectorAll("[data-rh-hid]")).forEach(function (el) {
      el.style.display = el.getAttribute("data-rh-disp") || "";
      el.removeAttribute("data-rh-hid");
    });
  }

  function montar() {
    if (document.getElementById("rh-wrapall")) return;
    CAPA.innerHTML = construir();
    document.body.insertBefore(CAPA, document.body.firstChild);
    ocultarTema();
    [400, 1200, 2500].forEach(function (ms) { setTimeout(ocultarTema, ms); });
    setTimeout(function () {
      var h = document.getElementById("rh-home");
      if (!h || h.offsetHeight < 400) devolverTema();
    }, 2000);
    arrancar();
  }

  /* ---- 10. Interacciones ------------------------------------- */
  function arrancar() {

    /* barra de anuncios */
    var av = Array.prototype.slice.call(document.querySelectorAll("#rh-bar span")), ai = 0;
    if (av.length > 1) setInterval(function () {
      av[ai].classList.remove("on");
      ai = (ai + 1) % av.length;
      av[ai].classList.add("on");
    }, 4000);

    /* header y boton de volver arriba */
    var head = document.getElementById("rh-head"), top = document.getElementById("rh-top");
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (head) head.classList.toggle("sc", y > 12);
      if (top) top.classList.toggle("on", y > 700);
    }
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    if (top) top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    /* menu movil */
    var dr = document.getElementById("rh-drawer"), drBg = document.getElementById("rh-dr-bg");
    function abrir(v) {
      if (!dr) return;
      dr.classList.toggle("on", v);
      if (drBg) drBg.classList.toggle("on", v);
      var bb = document.getElementById("rh-burger");
      if (bb) bb.setAttribute("aria-expanded", v ? "true" : "false");
      document.documentElement.classList.toggle("rh-lock", v);
      document.body.classList.toggle("rh-lock", v);
    }
    var bg = document.getElementById("rh-burger"), cl = document.getElementById("rh-close");
    if (bg) bg.addEventListener("click", function () { abrir(true); });
    if (cl) cl.addEventListener("click", function () { abrir(false); });
    if (drBg) drBg.addEventListener("click", function () { abrir(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dr && dr.classList.contains("on")) abrir(false); });
    if (dr) Array.prototype.slice.call(dr.querySelectorAll("a")).forEach(function (a) {
      a.addEventListener("click", function () { abrir(false); });
    });

    /* menu desplegable de productos en escritorio */
    var productos = document.getElementById("rh-products"), mega = document.getElementById("rh-mega"), headMenu = document.getElementById("rh-head");
    function abrirMega(v) {
      if (!productos || !mega) return;
      mega.classList.toggle("on", v);
      productos.setAttribute("aria-expanded", v ? "true" : "false");
    }
    if (productos && mega) {
      productos.addEventListener("click", function (e) { e.stopPropagation(); abrirMega(!mega.classList.contains("on")); });
      if (headMenu) headMenu.addEventListener("mouseleave", function () { abrirMega(false); });
      mega.addEventListener("click", function (e) { e.stopPropagation(); });
      document.addEventListener("click", function (e) {
        if (!mega.contains(e.target) && !productos.contains(e.target)) abrirMega(false);
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") abrirMega(false); });
    }

    /* buscador */
    var find = document.getElementById("rh-find"), sb = document.getElementById("rh-search");
    if (sb && find) {
      sb.addEventListener("click", function () {
        find.classList.add("on");
        var i = find.querySelector("input"); if (i) setTimeout(function () { i.focus(); }, 60);
      });
      find.addEventListener("click", function (e) { if (e.target === find) find.classList.remove("on"); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") find.classList.remove("on"); });
    }

    /* numero del carrito del tema */
    function cart() {
      var n = document.querySelector(".js-cart-widget-amount,[data-store='cart-widget-amount'],.js-cart-item-count");
      var b = document.querySelector("#rh-cart b");
      if (!n || !b) return;
      var v = parseInt((n.textContent || "").replace(/\D/g, ""), 10) || 0;
      b.textContent = v; b.style.display = v > 0 ? "flex" : "none";
    }
    cart(); setInterval(cart, 1500);

    /* carruseles */
    Array.prototype.slice.call(document.querySelectorAll(".rh-track")).forEach(function (tr) {
      var id = tr.id;
      var dots = document.querySelector('[data-dots="' + id + '"]');
      var cards = Array.prototype.slice.call(tr.children);
      if (!cards.length) return;
      var paso = function () { return cards[0].offsetWidth + 16; };

      function pintar() {
        var i = Math.round(tr.scrollLeft / paso());
        if (dots) Array.prototype.slice.call(dots.children).forEach(function (d, k) { d.classList.toggle("on", k === i); });
        Array.prototype.slice.call(document.querySelectorAll('[data-car="' + id + '"]')).forEach(function (b) {
          var dir = parseInt(b.getAttribute("data-dir"), 10);
          b.disabled = dir < 0 ? tr.scrollLeft < 6 : tr.scrollLeft > tr.scrollWidth - tr.clientWidth - 6;
        });
      }
      if (dots) cards.forEach(function (c, k) {
        var d = document.createElement("button");
        d.className = "rh-dot" + (k === 0 ? " on" : "");
        d.setAttribute("aria-label", "Ir a " + (k + 1));
        d.addEventListener("click", function () { tr.scrollTo({ left: paso() * k, behavior: "smooth" }); });
        dots.appendChild(d);
      });
      Array.prototype.slice.call(document.querySelectorAll('[data-car="' + id + '"]')).forEach(function (b) {
        b.addEventListener("click", function () {
          tr.scrollBy({ left: paso() * parseInt(b.getAttribute("data-dir"), 10), behavior: "smooth" });
        });
      });
      tr.addEventListener("scroll", function () {
        window.clearTimeout(tr._t); tr._t = window.setTimeout(pintar, 90);
      }, { passive: true });
      pintar();

      var down = false, x0 = 0, l0 = 0, movio = false;
      tr.addEventListener("mousedown", function (e) { down = true; movio = false; x0 = e.pageX; l0 = tr.scrollLeft; tr.classList.add("drag"); });
      window.addEventListener("mouseup", function () { if (down) { down = false; tr.classList.remove("drag"); pintar(); } });
      tr.addEventListener("mousemove", function (e) {
        if (!down) return; e.preventDefault(); movio = true; tr.scrollLeft = l0 - (e.pageX - x0);
      });
      tr.addEventListener("click", function (e) { if (movio) { e.preventDefault(); e.stopPropagation(); movio = false; } }, true);
    });

    /* videos: carrusel infinito, siempre en silencio y en loop.
       Cada tarjeta se reubica sola al salir por la izquierda, así la
       cinta no tiene fin. Solo se reproducen los videos que están en
       pantalla (ahorra datos y batería); al volver, siguen en loop. */
    (function () {
      var box = document.querySelector("#rh-videos .rh-vloop");
      if (!box) return;
      var track = box.querySelector(".vl-track");
      var base = Array.prototype.slice.call(track.children);
      if (!base.length) return;
      var btn = document.querySelector("#rh-videos .rh-vl-ctl button");
      var vel = parseFloat((CFG.videos || {}).velocidad); if (isNaN(vel)) vel = 36;
      var cards = [], W = 0, paso = 0, total = 0, off = 0;
      var enVista = false, pausa = false, encima = false, down = false, arrastra = false;
      var ult = 0, reanudar = 0, x0 = 0, o0 = 0, pid = null, chequeo = 0;

      function prep(c) {
        var v = c.querySelector("video");
        c._v = v; c._on = false;
        if (v) {
          v.muted = true; v.defaultMuted = true; v.setAttribute("muted", ""); v.loop = true; v.playsInline = true;
          /* si la versión liviana falla, prueba con el link original */
          v.addEventListener("error", function () {
            var o = v.getAttribute("data-orig");
            if (!o) return;
            v.removeAttribute("data-orig"); v.setAttribute("src", o); v.muted = true;
            if (c._on) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          });
        }
        cards.push(c);
      }
      base.forEach(prep);

      function medir() {
        W = box.clientWidth;
        var gap = parseFloat(getComputedStyle(box).getPropertyValue("--vl-gap")) || 14;
        paso = base[0].offsetWidth + gap;
        /* si hay pocos videos, se repiten hasta cubrir la pantalla */
        var n = 0;
        while (cards.length * paso < W + paso * 2 && n++ < 12) {
          base.forEach(function (c) {
            var k = c.cloneNode(true); k.setAttribute("aria-hidden", "true");
            track.appendChild(k); prep(k);
          });
        }
        total = cards.length * paso;
      }
      function video(c, on) {
        var v = c._v;
        if (!v || on === c._on) return;
        c._on = on;
        if (on) {
          if (!v.getAttribute("src")) { v.setAttribute("src", v.getAttribute("data-src")); v.muted = true; }
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else v.pause();
      }
      function pintar() {
        for (var i = 0; i < cards.length; i++) {
          var x = ((i * paso - off) % total + total) % total - paso;
          cards[i].style.transform = "translate3d(" + x.toFixed(1) + "px,0,0)";
          video(cards[i], enVista && !pausa && x < W + paso * 0.25 && x > -paso * 1.25);
        }
      }
      /* ¿la sección está en pantalla? (solo se reproduce lo que se ve) */
      function mirar(t) {
        if (t - chequeo < 250) return;
        chequeo = t;
        var r = box.getBoundingClientRect(), h = window.innerHeight || document.documentElement.clientHeight;
        enVista = r.bottom > -120 && r.top < h + 120;
      }
      /* la cinta avanza siempre (salvo pausa, arrastre o mouse encima) */
      function tick(t) {
        mirar(t);
        var dt = ult ? Math.min(64, t - ult) : 16; ult = t;
        if (!pausa && !down && !encima && t > reanudar) off += vel * dt / 1000;
        pintar();
        requestAnimationFrame(tick);
      }

      medir(); off = -paso; pintar();   /* arranca con el video 01 pegado a la izquierda */
      window.addEventListener("resize", function () {
        clearTimeout(box._rz); box._rz = setTimeout(function () { medir(); pintar(); }, 120);
      });

      requestAnimationFrame(tick);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) cards.forEach(function (c) { video(c, false); });
      });

      /* arrastrar con el dedo o el mouse */
      box.addEventListener("dragstart", function (e) { e.preventDefault(); });
      box.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        down = true; arrastra = false; x0 = e.clientX; o0 = off; pid = e.pointerId;
      });
      box.addEventListener("pointermove", function (e) {
        if (!down || e.pointerId !== pid) return;
        var dx = e.clientX - x0;
        if (!arrastra && Math.abs(dx) > 5) {
          arrastra = true; box.classList.add("drag");
          try { box.setPointerCapture(pid); } catch (er) {}
        }
        if (arrastra) off = o0 - dx;
      });
      function soltar() {
        if (!down) return;
        down = false; arrastra = false; box.classList.remove("drag");
        reanudar = (window.performance ? performance.now() : 0) + 1400;
      }
      box.addEventListener("pointerup", soltar);
      box.addEventListener("pointercancel", soltar);
      box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") encima = true; });
      box.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") encima = false; });

      /* botón pausar / seguir (frena la cinta y los videos) */
      if (btn) btn.addEventListener("click", function () {
        pausa = !pausa;
        btn.classList.toggle("off", pausa);
        btn.setAttribute("aria-pressed", pausa ? "true" : "false");
        btn.setAttribute("aria-label", pausa ? "Reproducir videos" : "Pausar videos");
        pintar();
      });
    })();

    /* banners: pasan solos, se pueden deslizar y tienen puntitos.
       Se frenan si el cliente los toca o pasa el mouse por encima. */
    (function () {
      var sec = document.getElementById("rh-banner");
      if (!sec) return;
      var tr = sec.querySelector(".bn-track"), dots = sec.querySelector(".bn-dots");
      var sl = Array.prototype.slice.call(tr.children), n = sl.length, i = 0, quieto = 0, encima = false;
      if (n < 2) return;
      function marcar() {
        if (dots) Array.prototype.slice.call(dots.children).forEach(function (d, k) {
          d.classList.toggle("on", k === i);
          d.setAttribute("aria-current", k === i ? "true" : "false");
        });
      }
      function ir(k, suave) {
        i = (k + n) % n;
        tr.scrollTo({ left: tr.clientWidth * i, behavior: suave === false ? "auto" : "smooth" });
        marcar();
      }
      if (dots) sl.forEach(function (x, k) {
        var d = document.createElement("button");
        d.type = "button";
        d.className = "rh-dot" + (k === 0 ? " on" : "");
        d.setAttribute("aria-label", "Ver banner " + (k + 1));
        d.addEventListener("click", function () { quieto = Date.now() + 12000; ir(k); });
        dots.appendChild(d);
      });
      marcar();
      tr.addEventListener("scroll", function () {
        clearTimeout(tr._t);
        tr._t = setTimeout(function () {
          var k = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
          if (k !== i) { i = k; marcar(); }
        }, 80);
      }, { passive: true });
      ["pointerdown", "touchstart", "wheel"].forEach(function (ev) {
        tr.addEventListener(ev, function () { quieto = Date.now() + 9000; }, { passive: true });
      });
      sec.addEventListener("mouseenter", function () { encima = true; });
      sec.addEventListener("mouseleave", function () { encima = false; });
      sec.addEventListener("focusin", function () { quieto = Date.now() + 12000; });
      window.addEventListener("resize", function () { ir(i, false); });
      var seg = parseFloat((CFG.banner || {}).segundos);
      var calma = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (seg > 0 && !calma) setInterval(function () {
        if (encima || document.hidden || Date.now() < quieto) return;
        var r = sec.getBoundingClientRect();
        if (r.bottom < 0 || r.top > (window.innerHeight || 800)) return;
        ir(i + 1);
      }, seg * 1000);
    })();

    /* mail con 10%: se suma a la newsletter y aparece el código */
    var nf = document.getElementById("rh-news");
    if (nf) nf.addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = nf.querySelector("input[type=email]");
      var box = nf.parentNode, msg = box.querySelector(".cu-msg"), ok = box.querySelector(".cu-ok");
      var hp = nf.querySelector("input[name=rh-hp]");
      if (hp && hp.value) return;
      var mail = String(inp.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) {
        if (msg) msg.textContent = (CFG.cupon || {}).error || "";
        inp.setAttribute("aria-invalid", "true");
        inp.focus();
        return;
      }
      inp.removeAttribute("aria-invalid");
      if (msg) msg.textContent = "";
      suscribir(mail);
      nf.hidden = true;
      if (ok) ok.hidden = false;
      var bc = document.getElementById("rh-copy");
      if (bc) bc.focus();
    });

    /* preguntas frecuentes */
    Array.prototype.slice.call(document.querySelectorAll(".rh-fq button")).forEach(function (b) {
      b.addEventListener("click", function () {
        var fq = b.parentNode, caja = fq.querySelector(".fq-a"), ab = fq.classList.contains("on");
        Array.prototype.slice.call(document.querySelectorAll(".rh-fq.on")).forEach(function (o) {
          o.classList.remove("on"); o.querySelector(".fq-a").style.maxHeight = "0px";
        });
        if (!ab) { fq.classList.add("on"); caja.style.maxHeight = caja.scrollHeight + "px"; }
      });
    });

    /* cupon */
    var cp = document.getElementById("rh-copy");
    if (cp) cp.addEventListener("click", function () {
      var t = (document.getElementById("rh-cod") || {}).textContent || "";
      var lbl = cp.textContent;
      var ok = function () { cp.textContent = "¡Copiado!"; setTimeout(function () { cp.textContent = lbl; }, 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, ok);
      else ok();
    });

    /* aparicion suave */
    var obs = null;
    if (window.IntersectionObserver) {
      obs = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add("in"); obs.unobserve(e.target);
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
      Array.prototype.slice.call(document.querySelectorAll(".rh-rv")).forEach(function (el) { obs.observe(el); });
    } else {
      Array.prototype.slice.call(document.querySelectorAll(".rh-rv")).forEach(function (el) { el.classList.add("in"); });
    }

    /* barras del resumen de opiniones */
    Array.prototype.slice.call(document.querySelectorAll(".rh-row .rw-b i")).forEach(function (bar) {
      var w = bar.getAttribute("data-w") || "0";
      function pintar() { setTimeout(function () { bar.style.width = w + "%"; }, 120); }
      if (window.IntersectionObserver) {
        var o3 = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { pintar(); o3.disconnect(); } });
        }, { threshold: 0.3 });
        o3.observe(bar);
      } else pintar();
    });

    /* numeros que suben */
    Array.prototype.slice.call(document.querySelectorAll(".rh-stats b")).forEach(function (b) {
      var fin = parseFloat(b.getAttribute("data-n")) || 0,
          suf = b.getAttribute("data-suf") || "",
          dec = b.getAttribute("data-dec") === "1", hecho = false;
      function correr() {
        if (hecho) return; hecho = true;
        var t0 = null, dur = 1400;
        function paso(t) {
          if (!t0) t0 = t;
          var p = Math.min(1, (t - t0) / dur), v = fin * (1 - Math.pow(1 - p, 3));
          b.textContent = (dec ? v.toFixed(1) : Math.round(v).toLocaleString("es-AR")) + suf;
          if (p < 1) requestAnimationFrame(paso);
        }
        requestAnimationFrame(paso);
      }
      if (window.IntersectionObserver) {
        var o2 = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { correr(); o2.disconnect(); } });
        }, { threshold: 0.4 });
        o2.observe(b);
      } else correr();
    });

    /* links internos suaves */
    Array.prototype.slice.call(document.querySelectorAll('a[href^="#rh-"]')).forEach(function (a) {
      a.addEventListener("click", function (e) {
        var d = document.querySelector(a.getAttribute("href"));
        if (!d) return;
        e.preventDefault();
        window.scrollTo({ top: d.getBoundingClientRect().top + window.pageYOffset - 80, behavior: "smooth" });
      });
    });
  }

  /* ---- 11. Arranque ------------------------------------------ */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();

})();
