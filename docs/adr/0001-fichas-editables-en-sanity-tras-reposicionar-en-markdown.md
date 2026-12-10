---
status: accepted
---

# Fichas editables en Sanity, tras reposicionar primero en Markdown

Raúl tiene que poder crear, editar y retirar sus áreas de actuación y sus fichas sin depender de un desarrollador, por lo que el catálogo pasará a Sanity. El reposicionamiento hacia causas complejas se hace antes, todavía en las colecciones Markdown de Astro, para publicarlo cuanto antes y revisarlo con Raúl sin esperar al CMS; a cambio, el contenido Markdown ya adopta el modelo que tendrá Sanity (tipo de asunto, doble lado y entradas), de forma que la migración sea un traslado de datos y no un rediseño.

## Consequences

- Mientras conviva el Markdown, ningún comportamiento de la web puede depender del nombre o el slug de un área concreta: todo se decide por sus campos, porque Raúl podrá crear áreas nuevas.
