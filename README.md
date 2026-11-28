# Carrito de compras – VVS Unidad 3

Proyecto de desarrollo dirigido por pruebas con JavaScript y Vitest. Implementa los requisitos RF-01 a RF-05 mediante una clase Carrito con almacenamiento privado en memoria.

## Instalación

Requisitos: Node.js 22 o superior, npm y Git. Abrir la carpeta en Visual Studio Code.

```bash
npm install
npm test
npm run coverage
```

## Ciclos TDD

Para reproducir el historial, utilizar una copia nueva del proyecto sin commits previos. Configurar primero Git con el nombre y correo propios. Después de instalar las dependencias, ejecutar `npm run tdd`. El script aplica las nueve etapas en orden, ejecuta Vitest en cada una, comprueba el resultado esperado y crea un commit por etapa. Los archivos de salida reales quedan en `evidencias/` (excluidos de Git). Las etapas son una reconstrucción reproducible, no un historial previo de ejecuciones.

| Ciclo | RED | GREEN | REFACTOR |
|---|---|---|---|
| 1 | Agregar y validar productos | Implementar almacenamiento | Extraer validación de cantidad |
| 2 | Subtotal, total y descuentos | Implementar cálculos | Extraer redondeo |
| 3 | Actualizar y eliminar | Implementar operaciones | Unificar búsqueda de productos |

## Decisiones

ID de texto único; cantidades enteras positivas; precio cero permitido; descuento predeterminado cero; importes redondeados a dos decimales; eliminación explícita en lugar de cantidad cero. No se utilizan bases de datos ni interfaz gráfica porque la actividad solicita un módulo JavaScript.

## Casos de prueba

| Caso | RF | Entrada / situación | Resultado esperado |
|---|---|---|---|
| TC-01 | 01 | Producto válido | Producto almacenado |
| TC-02 | 01 | Precio cero | Aceptado |
| TC-03 | 05 | Precio negativo o inválido | Error |
| TC-04 | 05 | Cantidad cero, negativa o inválida | Error |
| TC-05 | 01 | ID repetido | Error |
| TC-06 | 01 | ID inválido | Error |
| TC-07 | 01 | Nombre inválido | Error |
| TC-08 | 01 | Modificar copia | Estado intacto |
| TC-09 | 02 | Carrito vacío | 0 |
| TC-10 | 02 | Dos productos | 7.50 |
| TC-11 | 03 | 0, 20, 100, 99.99 % | 5, 4, 0, 0 |
| TC-12 | 05 | Descuento fuera de rango o inválido | Error |
| TC-13 | 02 | 0.1 por 3 | 0.30 |
| TC-14 | 04 | Cantidad actualizada a 3 | 7.50 |
| TC-15 | 04 | Eliminar único producto | Carrito vacío |
| TC-16 | 05 | Actualización inválida | Error y estado intacto |
| TC-17 | 04 | ID inexistente | Error |

## GitHub

Después de reproducir los ciclos, crear un repositorio vacío en GitHub, sin README inicial. Ejecutar:

```bash
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```

El workflow `.github/workflows/ci.yml` ejecuta instalación, pruebas y cobertura en push y pull_request. Revisar la pestaña Actions y conservar capturas de resultados para el informe.
