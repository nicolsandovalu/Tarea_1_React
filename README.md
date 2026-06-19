# Tarea 1 - React: Galería de cartas

Este proyecto es una aplicación web interactiva construida con React que renderiza una galería de cartas dinámicas. Fue desarrollado como parte de los fundamentos de componentes, props, renderizado condicional y manejo del estado.

## Características implementadas

El proyecto cumple con los requerimientos base y añade mejoras de interfaz y experiencia de usuario (UX/UI):

- **Renderizado dinámico:** Iteración de arreglos de datos usando `.map()` asegurando la inyección de `keys` únicas.
- **Paso de props:** Desestructuración y transferencia de datos (nombre, tipo, poder, emoji) desde el componente padre hacia cada carta.
- **Renderizado condicional:** Evaluación lógica para mostrar el distintivo "⚡ LEGENDARIA" exclusivamente en cartas con poder superior a 80.
- **Manejo de eventos:** Uso de funciones flecha en atributos `onClick` para evitar ejecuciones automáticas y levantar un `alert` con los datos de la carta.
- **Desafío opcional (Estado):** Implementación del hook `useState` para crear un contador de "Likes" (❤️) individual y autónomo para cada carta.
- **UI/UX avanzada:** - Renderizado de un **Modal** superpuesto al hacer clic en "Ver carta" con efecto de desenfoque (`backdrop-filter`).
  - Paleta de colores dinámica inyectada a través de estilos en línea que cambia según el "Tipo" de la carta (Fuego, Agua, Tierra, etc.).
  - Efectos *hover* de escalado y sombreado para mejorar la interactividad visual.
