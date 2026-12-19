# Ciencia con Claude — registro crítico

Guía independiente en español sobre resultados y conjeturas científicas comunicados por Anthropic. Última actualización del 19 de diciembre de 2026.

## Lecturas

1. [Cómo interpretar las conjeturas biológicas](articulos/conjeturas.md)
2. [Partículas vault y límites de la evidencia](articulos/vault.md)
3. [IA como instrumento de descubrimiento](articulos/ia-ciencia.md)

## Cuadernos de cálculo

4. [¿Quién usa Claude para investigar? El problema de contar sesiones](sesiones.md)
5. [¿Por qué el mismo brillo admite diámetros de 700 y 900 km?](diametro.md)

Los cuadernos desarrollan las entradas C04 y C05 del registro. Para comprobar las tablas y los ejemplos con Node.js 18 o posterior, ejecutá `node --test cuadernos.test.mjs`. Los cálculos usan los datos agregados publicados y supuestos explícitos.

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
