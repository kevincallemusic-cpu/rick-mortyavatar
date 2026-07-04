# NOTAS

- Frontend y backend se dejaron como proyectos separados dentro del mismo repo para facilitar el mantenimiento.
- El backend funciona como proxy para la API de Rick and Morty y centraliza validaciones, errores.
- El frontend se enfocó en una experiencia simple: búsqueda con debounce, paginación y detalle con regreso al contexto anterior.
- Asumí Node.js 18+ como entorno objetivo por el soporte nativo de `fetch` en el backend.
- No agregué autenticación ni persistencia porque el alcance es consumir una API pública.
- Con más tiempo, agregaría tests de integración en backend y tests de componentes en frontend.
- También mejoraría los estados de vacío, carga y error, y añadiría una captura o GIF de la app funcionando.