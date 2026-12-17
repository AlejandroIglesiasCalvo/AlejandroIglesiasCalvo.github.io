# Portfolio de Alejandro Iglesias Calvo

Sitio estático bilingüe en Jekyll. La portada en español se sirve en [/](https://alejandroiglesiascalvo.github.io/) y la inglesa en [/en/](https://alejandroiglesiascalvo.github.io/en/).

## Contenido

- `_data/portfolio.yml` contiene la presentación, las traducciones, los pasos del diagrama interactivo de facturación y la formación.
- `_data/focus.yml` define los seis enfoques. Los enlaces admiten `?focus=backend`, `lead`, `fullstack`, `platform`, `cloud` y `ai`. El valor histórico `architecture` abre `lead`. Un segundo toque en el mismo selector recupera la vista general. El cambio de idioma mantiene el enfoque y la sección.
- `_data/work.yml` recoge la trayectoria y las contribuciones que se destacan en cada enfoque. `_data/selected.yml` describe los casos de ingeniería y sus diagramas interactivos. `_data/products.yml` enlaza las webs en producción.
- La portada se define en `_layouts/default.html` y `_includes/architecture.svg`. Las imágenes sociales de 1200 × 630 píxeles y la tipografía local Manrope, con licencia OFL, se distribuyen en `assets/site/`.
- La [demo de movimiento](https://alejandroiglesiascalvo.github.io/?focus=ai&case=rocky#projects) se comparte entre Agentes y modelos y Robótica. El parámetro `case` conserva el caso al cambiar de idioma. La reproducción se inicia a petición del visitante. Si sustituyes el vídeo, conserva en `assets/site/` el MP4 sin pista de audio y su fotograma de portada en WebP.

Los únicos documentos descargables son los CV públicos generales de `assets/cv/{es,en}/Alejandro-Iglesias-Calvo-CV.pdf`. Antes de modificar esos dos ficheros, verifica el contenido, el idioma y sus enlaces. Los CV adaptados, los datos de las candidaturas y las fuentes de trabajo privadas quedan fuera del repositorio.

## Comprobaciones

Con Ruby, Bundler, `ffprobe` y `pdftotext` disponibles, instala las dependencias del fichero de bloqueo y comprueba el contenido público.

```bash
bundle install
bundle exec jekyll build --disable-disk-cache
ruby _scripts/check.rb _site
```

Para revisar el sitio en el navegador, ejecuta `bash instalacion_ejecucion.sh` y abre `http://127.0.0.1:4000/`. Comprueba en ambos idiomas los seis enlaces de enfoque, el cambio de idioma, los cinco nodos de la portada, los pasos de cada proyecto y las descargas. Prueba móvil y escritorio, teclado y movimiento reducido.

## Publicación

Tras revisar los cambios y subir las fuentes a `origin/master`, ejecuta `./_scripts/publish` desde `master` con el árbol limpio. El script compila en un directorio temporal, comprueba los enlaces locales, las variantes y el contenido básico de los dos PDF. Publica únicamente los archivos de la lista permitida, preserva el historial de `codex/pages` y omite publicaciones idénticas.

Comprueba la página publicada en ambos idiomas y compara las huellas SHA-256 de las dos descargas con las de los documentos locales.
