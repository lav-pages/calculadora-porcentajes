# Plan: Calculadora de Porcentajes

## Objetivo
Resolver cálculos de porcentaje comunes de forma inmediata:
- ¿Cuánto es `A%` de `X`?
- ¿Qué porcentaje representa `A` de `X`?
- Sumar/restar porcentaje (ej. IVA 21%).

## Alcance MVP (una sola página)
- Inputs numéricos simples.
- Selector de modo de cálculo.
- Resultado instantáneo y copiable.
- Botón limpiar.

## Flujo de usuario (1 paso)
1. Usuario ingresa valores y elige modo.
2. Ve resultado al instante.

## Requisitos funcionales
- Soportar decimales.
- Validar división por cero en modo porcentaje de X.
- Mostrar fórmula usada.

## Requisitos no funcionales
- Cálculo inmediato en cliente.
- Interfaz clara para usuarios no técnicos.
- Formato legible (redondeo configurable básico).

## Implementación sugerida
- Modos:
  - `A% de X = (A / 100) * X`
  - `% que representa A de X = (A / X) * 100`
  - `X ± A% = X * (1 ± A/100)`
- Utilidad de parseo numérico y formateo decimal.

## Criterios de aceptación
- Resultados correctos en ejemplos típicos (15% de 200, IVA 21%).
- Entradas inválidas muestran mensaje claro.
- Funciona en móvil y escritorio.

## Tareas de ejecución
1. Crear UI por modos.
2. Implementar fórmulas y validaciones.
3. Mostrar fórmula + resultado.
4. Agregar limpiar/copiar.
5. Probar casos con decimales y cero.

