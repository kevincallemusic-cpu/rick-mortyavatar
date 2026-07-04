# Rick and Morty Search App

Monorepo simple con dos proyectos independientes:

- `frontend/`: app React creada con Vite.
- `backend/`: API proxy en Node.js + Express.

## Requisitos

- Node.js 18 o superior.
- npm.

## Instalación

### Backend

```bash
cd backend
npm install
npm run dev
```

El backend corre por defecto en `http://localhost:3000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend corre por defecto en `http://localhost:5173`.

## Variables de entorno

### backend/.env

```env
PORT=3000
FRONTEND_ORIGIN=http://localhost:5173
RICK_AND_MORTY_API_BASE_URL=https://rickandmortyapi.com/api
```

### frontend/.env

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Funcionalidad

- Búsqueda de personajes con debounce de 300 ms.
- Paginación server-side.
- Detalle de personaje con botón para volver conservando el contexto.
- Manejo de estados de carga, vacío y error.
