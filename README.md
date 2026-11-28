
# Carrito de compras - VVS Unidad 3

**Estudiante:** Joel Grefa  
**Carrera:** Ingeniería de Software  
**Asignatura:** Verificación y Validación de Software  
**Unidad 3:** Desarrollo dirigido por pruebas (TDD)

## Descripción del proyecto

En este proyecto desarrollé un módulo de carrito de compras utilizando JavaScript, Vitest y la metodología de desarrollo dirigido por pruebas (TDD).

El objetivo es implementar las funcionalidades de un carrito de compras mediante pruebas unitarias que permitan verificar su comportamiento, detectar errores y mejorar la calidad del código.

Durante el desarrollo se aplicaron tres ciclos RED, GREEN y REFACTOR, utilizando Git para registrar los cambios y GitHub Actions para automatizar las pruebas.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Vitest
- Git y GitHub
- GitHub Actions
- Visual Studio Code

## Requisitos funcionales

| Código | Descripción |
|---|---|
| RF-01 | Agregar productos con ID, nombre, precio y cantidad. |
| RF-02 | Calcular el subtotal y total de la compra. |
| RF-03 | Aplicar descuentos entre 0 % y 100 %. |
| RF-04 | Actualizar cantidades y eliminar productos. |
| RF-05 | Validar los datos ingresados y controlar los errores. |

## Estructura del proyecto

```text
VVS_U3_Proyecto/
├── .github/
│   └── workflows/
│       └── ci.yml
├── scripts/
├── src/
│   └── carrito.js
├── tests/
│   └── carrito.test.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Instalación y ejecución

Para ejecutar el proyecto se necesita Node.js 22 o superior, npm y Git.

Clonar el repositorio:

```bash
git clone https://github.com/jgrefas06/VVS_U3_Proyecto.git
cd VVS_U3_Proyecto
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar las pruebas unitarias:

```bash
npm test
```

Generar el reporte de cobertura:

```bash
npm run coverage
```

## Aplicación de la metodología TDD

El proyecto cuenta con tres ciclos de desarrollo. En cada ciclo se verifica primero el fallo de las pruebas, posteriormente se implementa la funcionalidad y finalmente se mejora el código sin modificar su comportamiento.

| Ciclo | Funcionalidad | RED | GREEN | REFACTOR |
|---|---|---|---|---|
| 1 | Agregar y validar productos | 20 fallidas | 20 aprobadas | 20 aprobadas |
| 2 | Subtotal, total y descuentos | 12 fallidas | 32 aprobadas | 32 aprobadas |
| 3 | Actualizar y eliminar productos | 7 fallidas | 39 aprobadas | 39 aprobadas |

Las etapas se reprodujeron mediante el script de automatización TDD, generando nueve commits secuenciales y evidencias de las ejecuciones.

Para reproducir estos ciclos se debe utilizar una copia independiente del proyecto sin historial previo y ejecutar:

```bash
npm run tdd
```

## Casos de prueba

| Caso | Descripción | Resultado esperado |
|---|---|---|
| TC-01 | Agregar producto válido | Producto almacenado |
| TC-02 | Agregar producto con precio cero | Aceptado |
| TC-03 | Ingresar precio inválido | Error |
| TC-04 | Ingresar cantidad inválida | Error |
| TC-05 | Agregar ID repetido | Error |
| TC-06 | Ingresar ID inválido | Error |
| TC-07 | Ingresar nombre inválido | Error |
| TC-08 | Modificar una copia del producto | Estado protegido |
| TC-09 | Calcular carrito vacío | 0 |
| TC-10 | Calcular subtotal de productos | 7.50 |
| TC-11 | Aplicar descuentos válidos | Total correspondiente |
| TC-12 | Aplicar descuento inválido | Error |
| TC-13 | Calcular importes decimales | 0.30 |
| TC-14 | Actualizar cantidad | 7.50 |
| TC-15 | Eliminar un producto | Carrito vacío |
| TC-16 | Actualizar con cantidad inválida | Error |
| TC-17 | Buscar un ID inexistente | Error |

## Resultados obtenidos

Se definieron 17 casos de prueba que, incluyendo sus variantes, generaron un total de 39 pruebas unitarias ejecutadas satisfactoriamente.

| Indicador | Resultado |
|---|---|
| Pruebas ejecutadas | 39 |
| Pruebas aprobadas | 39 |
| Pruebas fallidas finales | 0 |
| Ciclos TDD completados | 3 |
| Commits TDD | 9 |

## Cobertura de código

La cobertura se configuró para evaluar específicamente el código fuente del carrito de compras.

| Indicador | Cobertura |
|---|---|
| Sentencias | 100 % |
| Ramas | 100 % |
| Funciones | 100 % |
| Líneas | 100 % |

Estos resultados permiten comprobar que las pruebas recorren todas las líneas, funciones y ramas del módulo evaluado, aunque no garantizan la ausencia total de errores.

## Decisiones de diseño

- Utilización de una clase Carrito con almacenamiento privado en memoria.
- Identificadores únicos para cada producto.
- Cantidades enteras y positivas.
- Validación de precios y descuentos.
- Redondeo de importes a dos decimales.
- Separación del código fuente y las pruebas unitarias.
- Reutilización de funciones mediante refactorización.

## Integración continua

Se configuró GitHub Actions mediante el archivo `.github/workflows/ci.yml` para automatizar la instalación de dependencias, la ejecución de pruebas y la generación de cobertura ante eventos push y pull_request.

## Conclusión

El desarrollo de este proyecto me permitió aplicar los conocimientos adquiridos sobre TDD, pruebas unitarias, refactorización e integración continua.

La ejecución de las pruebas facilitó la validación de los requisitos funcionales y permitió obtener un módulo organizado, verificable y mantenible.

## Autor

Joel Grefa

Ingeniería de Software - Universidad Politécnica Salesiana

2026
