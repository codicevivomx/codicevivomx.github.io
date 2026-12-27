# Separación: el agua que se queda en la arena (4 mL)

**Estado: supuesto, sin fuente** (27 dic 2026). No se mueve el límite de 90 % ni el valor hasta medirlo. Al alumno no se le dice «4 mL».

## Qué hace hoy la página
- `RETIENE_ML = 4` en `separacion.js`: con 10 g de arena, 4 mL de agua salada ya no gotean.
- El paso «Que termine de gotear» se cumple con menos de 1 mL en el vaso y hasta 0.2 mL por gotear. En el peor caso se quedan 5.2 mL de unos 52: cerca de 10 % de la sal.
- Por eso Guíame bien hecho termina en 89.8 a 89.9 % (4 de 4 en la PC) y la prueba, que pide 90, falla. Es una cuenta hecha con el código; no se midió por separado cuánto se pierde en cada lugar.

## Qué se buscó
| Fuente | Qué dice | ¿Sirve? |
|---|---|---|
| [Tarea de laboratorio de NYSED (1991)](https://pals.sri.com/tasks/9-12/WaterCapacity/directs.html) | 20 g de arena en embudo con papel, 150 mL de agua, 10 minutos | Da el método, no un resultado |
| [Rendimiento específico, Wikipedia, con datos de Johnson (USGS, 1967)](https://en.wikipedia.org/wiki/Specific_storage) | Lo que la arena suelta por gravedad en un acuífero: fina 21 %, media 26 % de su volumen | No: es un acuífero, no 10 g en un embudo |
| Reportes escolares de internet | Cantidades que no coinciden entre sí y con datos incompletos | No |
| Tablas de porosidad (Cuerpo de Ingenieros y Departamento de Agricultura de EE. UU.) | Los sitios no dejaron abrir los documentos | Sin leer |
| Papel filtro grado 1 | 87 g/m²; no dice cuánta agua absorbe | Incompleto |

## Una pista de que falta algo
Con los números que ya usa la página (1.6 g/mL la arena acomodada y 2.6 g/mL el grano, los dos «verificar»), en los huecos de 10 g de arena caben 10 ÷ 1.6 − 10 ÷ 2.6 = **2.4 mL**. Para llegar a 4 mL, el resto tendría que estar en el papel mojado. Puede ser, pero nadie lo ha medido.

## Cómo medirlo (unos 20 minutos, sin fuego)
Material: balanza de 0.1 g, embudo, el mismo papel filtro, 10.0 g de arena **seca**, 50 mL de agua sola.
1. Pesa el papel seco: **P**.
2. Dóblalo, ponlo en el embudo, mójalo y espera a que pasen 30 s sin gotear. Pésalo: **Pm**. El papel solo retiene Pm − P.
3. Con otro papel, pon los 10.0 g de arena y vierte los 50 mL. Espera a que pasen 30 s sin gotear.
4. Pesa el papel con la arena mojada en un vidrio de reloj ya pesado, y resta el vidrio: **T**.
5. Agua retenida = T − P − 10.0. Un gramo de agua es 1 mL.
6. Hazlo 5 veces. Anota el promedio, el menor, el mayor y si la arena es fina o gruesa.

## Qué se cambia después
- `RETIENE_ML` toma el promedio medido y su nota dice cómo y cuándo se midió.
- El límite de la prueba se calcula con el mayor valor medido más lo que deja el paso «gotear».
- Si sale cerca de 4 mL, recuperar unos 90 % es lo normal y lo que está mal es el límite de la prueba.
