# ¿Por qué el mismo brillo admite diámetros de 700 y 900 km?

19 de diciembre de 2026 · [Registro C05](EVIDENCIA.md) · Análisis asistido por IA

En [A new dwarf planet, hidden in public data](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data), Nolan Koblischke relata cómo su búsqueda y la de un equipo del MIT coincidieron en un candidato a planeta enano. El relato da un diámetro estimado de 700 a 900 km. Una de las incógnitas es cuánta luz refleja la superficie.

## La cuenta que se puede hacer sin conocer el diámetro

El [estimador del JPL de la NASA](https://cneos.jpl.nasa.gov/tools/ast_size_est.html) relaciona la magnitud absoluta visual, el albedo geométrico y el diámetro de una esfera equivalente. Usamos esa relación fotométrica como ilustración. No estamos aplicando una clasificación de asteroides al candidato.

Si mantenemos fija la magnitud absoluta, el producto del albedo geométrico visual por el cuadrado del diámetro permanece constante en este modelo. El área proyectada crece con el cuadrado del diámetro. Una superficie mayor puede compensar un albedo menor.

Tomemos el extremo de 700 km como referencia. Para cualquier diámetro D, el albedo relativo necesario es `(700 / D)²`.

| Diámetro supuesto | Albedo relativo al de 700 km |
| ---: | ---: |
| 700 km | 1,000 |
| 800 km | 0,766 |
| 900 km | 0,605 |

En el escenario de 900 km bastaría aproximadamente el 60,5 % del albedo del escenario de 700 km. El valor 0,605 representa una razón entre dos albedos. Interpretarlo como una medición de la reflectividad del objeto introduciría un dato que no figura en la fuente.

## Qué explica el intervalo

Para comprobar la cuenta en sentido inverso, multiplicá 900² por 0,605. El resultado es 490.050, muy próximo a 700², que da 490.000. La diferencia proviene de redondear a tres decimales. El [archivo de pruebas](cuadernos.test.mjs) usa también la razón sin redondear.

La fuente presenta un rango condicionado por la reflectividad. No le asigna en ese pasaje una probabilidad del 95 %. Tampoco hay motivo para preferir 800 km solo porque ocupa el centro de la tabla. Haría falta una restricción independiente sobre el tamaño o el albedo para elegir entre estos escenarios.

Este cálculo explica una ambigüedad de la luz reflejada. No reconstruye las observaciones originales, no determina la forma del cuerpo y deja abierta su clasificación.

[Volver al índice](README.md)
