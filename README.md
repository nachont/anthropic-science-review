# Ciencia con Claude — registro crítico

Guía independiente en español sobre resultados y conjeturas científicas comunicados por Anthropic. Corte documental del 18 de diciembre de 2026.

## Lecturas

1. [Cómo interpretar las conjeturas biológicas](articulos/conjeturas.md)
2. [Partículas vault y límites de la evidencia](articulos/vault.md)
3. [IA como instrumento de descubrimiento](articulos/ia-ciencia.md)

## Registro y verificación

El [índice de evidencia](EVIDENCIA.md) y el archivo [evidencia.json](evidencia.json) relacionan afirmaciones con fuentes públicas y su estado. Las categorías describen lo comunicado por la fuente; no certifican replicación independiente.

Para comprobar la integridad del registro con Node.js 18 o posterior:

```sh
node --test tests/registro.test.js
```

Las pruebas verifican identificadores, enlaces declarados y referencias cruzadas. No evalúan la validez experimental ni comprueban disponibilidad en línea.

## Alcance

Este proyecto sintetiza información pública con redacción propia. No está afiliado a Anthropic. No contiene protocolos, secuencias ni instrucciones experimentales. Las afirmaciones pueden cambiar con nueva evidencia.

## Contribuciones

Consultá [CONTRIBUTING.md](CONTRIBUTING.md) para proponer correcciones documentadas.
