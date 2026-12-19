# ¿Quién usa Claude para investigar? El problema de contar sesiones

19 de diciembre de 2026 · [Registro C04](EVIDENCIA.md) · Análisis asistido por IA

De cada cien sesiones de investigación que entraron en la muestra principal de Anthropic, unas 38 correspondían a Claude Code. ¿Usaba esa herramienta el 38 % de los investigadores? Los datos agregados dejan abiertas respuestas muy distintas.

## El denominador

En [How scientists use Claude](https://www.anthropic.com/research/how-researchers-use-claude), Anthropic describe sesiones de planes de consumo del 2 de agosto al 30 de septiembre de 2026 a las que pudo asignar una disciplina y una tarea científica. La muestra suplementaria de Claude Science queda fuera de esta cuenta.

| Interfaz | Sesiones | Proporción |
| --- | ---: | ---: |
| Chat y Cowork | 128.914 | 62,26 % |
| Claude Code | 78.135 | 37,74 % |
| Total | 207.049 | 100,00 % |

La segunda proporción se obtiene dividiendo 78.135 por 207.049 y multiplicando por cien. Cada sesión pesa lo mismo. Una persona que inicia veinte sesiones aporta veinte veces el peso de quien inicia una sola.

## Dos poblaciones que producen la misma tabla

Imaginemos diez personas, cada una usuaria de una sola interfaz. En ambos escenarios contamos doce sesiones de Chat y Cowork y ocho de Claude Code. Cambia quién las inició.

| Escenario ficticio | Chat y Cowork | Claude Code | Personas que usaron Claude Code |
| --- | --- | --- | ---: |
| A | 4 personas con 2 sesiones y 4 con 1 | 2 personas con 4 sesiones | 20 % |
| B | 2 personas con 6 sesiones | 8 personas con 1 sesión | 80 % |

Claude Code reúne el 40 % de las sesiones en ambos casos. La proporción de personas se cuadruplica. Es un contraejemplo matemático, sin pretensión de estimar los hábitos reales. Si una misma persona alterna interfaces, además hay que descontar el solapamiento al calcular el total de usuarios.

## Qué dato cambiaría la respuesta

Para medir adopción bastaría publicar dos recuentos agregados en el mismo período y con los mismos filtros. Uno contaría personas distintas con al menos una sesión de Claude Code y el otro personas distintas en la unión de todas las interfaces. Si solo se pueden distinguir cuentas, la cifra resultante debe expresarse por cuenta. No hace falta divulgar identidades.

Incluso con esa información quedaría pendiente la productividad. Para estudiarla habría que definir una tarea comparable, medir tiempo y calidad y explicar cómo se asignó el acceso a la herramienta. El recuento de sesiones por sí solo admite tanto un trabajo más rápido como una tarea que requirió varios intentos.

[Comprobar los cálculos](cuadernos.test.mjs) · [Volver al índice](README.md)
