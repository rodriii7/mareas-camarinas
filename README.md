# Mareas y luna · Camariñas

App web para el móvil con cuatro pantallas, elegidas desde el menú de arriba:

- **Mareas:** si sube o baja, la próxima pleamar o bajamar, la gráfica del día, las mareas de hoy y el coeficiente.
- **Semana:** mareas, coeficiente, luna y sol de los próximos 7 días.
- **Tiempo:** tiempo, viento, olas y temperatura del mar en directo, el sol y la previsión de la semana.
- **Luna:** fase, salida y puesta, próximas fases y calendario lunar.

El menú está arriba a propósito, lejos de los botones del sistema. El botón Atrás del móvil vuelve siempre a Mareas, y desde Mareas sale de la app.

## Archivos

- `index.html`: la app entera. Funciona sola.
- `manifest.webmanifest`, `sw.js` e iconos: para instalarla en la pantalla de inicio y que abra aunque no haya cobertura.

## Publicarla gratis en GitHub Pages

1. En GitHub, crea un repositorio público (por ejemplo `mareas-camarinas`).
2. Sube todos los archivos de esta carpeta a la raíz del repositorio (Add file → Upload files).
3. Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)` → Save.
4. En un par de minutos estará en `https://TU_USUARIO.github.io/mareas-camarinas/`.

Sirve cualquier servidor web con HTTPS (por ejemplo un VPS): copia la carpeta tal cual. Sin HTTPS no se puede instalar en el móvil.

## Ponerla en el móvil

- **Android (Chrome):** abre la dirección → menú ⋮ → *Añadir a pantalla de inicio* (o *Instalar aplicación*).
- **iPhone (Safari):** abre la dirección → botón Compartir → *Añadir a pantalla de inicio*.

Aparece un icono «Mareas» que abre la app a pantalla completa. Se actualiza sola: el tiempo cada 15 minutos y la marea cada minuto.

## De dónde salen los datos

- **Mareas:** tabla oficial de MeteoGalicia para la Ría de Camariñas. Si el navegador no puede leerla, la app calcula las mareas en el propio teléfono con las constantes armónicas del mareógrafo de A Coruña (TICON-4), ajustadas a esa tabla. Comprobado con dos meses de la tabla oficial: unos 3 minutos de diferencia media, casi siempre menos de 5, y alturas iguales al decímetro (±0,1 m). Debajo de «Mareas de hoy» pone cuál de las dos está usando.
- **Coeficiente:** calculado para Brest con el método del SHOM, como en las tablas de España y Francia. Coincide con los valores publicados (±1).
- **Luna y sol:** cálculo astronómico (Astronomy Engine) para Camariñas.
- **Tiempo, viento y olas:** Open-Meteo, gratis para uso no comercial y sin clave. Las olas son en mar abierto, fuera de la ría.

No sirve para navegar.

## Opcional: leer la tabla oficial a través de tu servidor

Si debajo de «Mareas de hoy» pone «Horas calculadas en el teléfono» aun con internet, es que MeteoGalicia no deja leer su tabla desde otra web. Con nginx en tu servidor puedes reenviarla:

```nginx
location /mareas-mg/ {
    proxy_pass https://servizos.meteogalicia.gal/mgrss/predicion/mareas/;
    proxy_ssl_server_name on;
    add_header Access-Control-Allow-Origin *;
}
```

Y en `index.html` cambia `URL_MG` por `https://TU_DOMINIO/mareas-mg/jsonMareas.action`.

## Licencias

Astronomy Engine y @neaps/tide-predictor (MIT), fuente Inter (SIL OFL), constantes TICON-4 (CC BY 4.0, Hart-Davis, Dettmering y Seitz, 2025), datos de Open-Meteo (CC BY 4.0).
