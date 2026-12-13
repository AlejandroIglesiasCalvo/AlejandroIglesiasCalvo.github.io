# Alejandro Iglesias Calvo

[Portfolio en español](https://alejandroiglesiascalvo.github.io/) · [Portfolio in English](https://alejandroiglesiascalvo.github.io/en/)

Arquitectura de sistemas distribuidos, liderazgo técnico y desarrollo backend con C# y .NET en Azure.

## Contenido

Las fuentes Jekyll se mantienen en `master`. GitHub Pages sirve la raíz de `codex/pages` con los archivos estáticos y `.nojekyll`. Las dos páginas utilizan la misma plantilla en `_layouts/default.html` y los recursos de `assets/site/`.

- `_data/portfolio.yml` contiene la presentación, los textos de navegación y la formación.
- `_data/work.yml` recoge las experiencias con dos enfoques. Para enlazar directamente al de desarrollo, añade `?focus=backend#experience` a la URL del idioma.
- `_data/selected.yml` y `_data/technologies.yml` contienen los proyectos y las tecnologías.

La web enlaza al [catálogo de formación](https://github.com/AlejandroIglesiasCalvo/Awesome-CV/tree/master/Certifications). El CV se solicita por correo.

Tipografía Manrope distribuida con la [licencia OFL](assets/site/manrope-OFL.txt).

## Publicación

Con Ruby y Bundler instalados, ejecuta `./instalacion_ejecucion.sh` para revisar los dos idiomas en `http://127.0.0.1:4000/`. Para generar únicamente los archivos locales, usa `bundle exec jekyll build`.

Tras revisar los cambios y subir las fuentes a `origin/master`, ejecuta `./_scripts/publish` desde `master`. El script compila la web en un directorio temporal y publica únicamente las páginas, los recursos de diseño y los archivos de indexación. Conserva el historial de `codex/pages` y omite la publicación si el contenido es idéntico.

Comprueba las dos páginas públicas y el selector de experiencia una vez que GitHub Pages haya terminado el despliegue.
