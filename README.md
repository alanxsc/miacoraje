# Miacoraje Servicios Generales

Sitio web de Miacoraje Servicios Generales, empresa de fumigación y control de plagas en Santa Cruz de la Sierra, Bolivia.

Es una sola página en HTML, CSS y JavaScript, sin dependencias ni compilación. El visitante elige plaga, lugar y zona, y se abre WhatsApp con el mensaje escrito.

Web en línea: https://alanxsc.github.io/miacoraje/

## Ver la web en su computadora

Hace falta un servidor local, porque la página usa módulos de JavaScript. Con Python instalado:

```
python -m http.server 8123 -d sitio
```

Después abra http://localhost:8123.

## Carpetas

- `sitio/`: la web completa, lista para subir a un alojamiento
- `pruebas/`: pruebas de los mensajes, las opciones y el plano

## Comandos

- `npm test`: ejecuta las pruebas (requiere Node.js)
- `npm run versionar`: actualiza la versión de los archivos; se usa después de cada cambio en `sitio/`

- `git subtree push --prefix sitio origin gh-pages`: publica la carpeta `sitio/` en la web en línea; antes hay que guardar los cambios en un commit

## Créditos

Las escenas con plagas se generaron con inteligencia artificial (Gemini). Las letras Archivo y Source Sans 3 usan la licencia SIL Open Font License 1.1, incluida en `sitio/fuentes/`.
