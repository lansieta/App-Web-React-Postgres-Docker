# App-Web-React-Postgres-Docker

Plantilla base full-stack completamente dockerizada, lista para clonar y empezar a desarrollar inmediatamente tanto en el **Frontend** como en la **API REST**.

## Stack Tecnológico

- **Frontend:** React + Vite (con Hot Reload)
- **Backend:** Node.js + Express + Morgan + CORS (con `node --watch`)
- **Base de Datos:** PostgreSQL 18 (Alpine)
- **Infraestructura:** Docker & Docker Compose

---

## Requisitos previos

- [Docker](https://www.docker.com/) y Docker Compose instalados.

---

## Cómo empezar a trabajar

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/lansieta/App-Web-React-Postgres-Docker
   cd App-Web-React-Postgres-Docker
   ```

2. **Configurar las variables de entorno:**
   ```bash
   cp .env.example .env
   ```

3. **Construir y levantar el entorno:**
   ```bash
   docker compose up --build
   ```

---

## Accesos locales

- **Frontend (React + Vite):** http://localhost:5173
- **Backend (API REST):** http://localhost:3000
- **PostgreSQL:** `localhost:<POSTGRES_PORT>` (por defecto `5432`, credenciales definidas en `.env`)

---

## Estructura del proyecto

```text
├── backend/                 # API REST con Express
│   ├── src/
│   │   ├── config/db.js     # Configuración y Pool de conexión a PostgreSQL
│   │   ├── controllers/     # Lógica de los endpoints
│   │   ├── routes/          # Definición de rutas de la API
│   │   └── index.js         # Punto de entrada del servidor
│   └── Dockerfile
├── frontend/                # Aplicación web React + Vite
│   ├── src/
│   └── Dockerfile
├── database/
│   └── init.sql             # Script SQL inicial (se ejecuta la 1ra vez que se crea la DB)
├── .env.example             # Plantilla de variables de entorno
└── docker-compose.yml       # Orquestación de servicios
```

---

## Flujo de desarrollo

- **Frontend:** Trabaja directamente dentro de `frontend/src/`. Los cambios se reflejan al instante en el navegador.
- **Backend (API REST):** Crea tus rutas en `backend/src/routes/`, tus controladores en `backend/src/controllers/` y regístralos en `backend/src/index.js`. El servidor se reinicia automáticamente al guardar.
- **Instalar nuevas dependencias (`npm install`):** Si instalas un paquete nuevo en `frontend/` o `backend/`, reconstruye los contenedores para que se instale dentro de Docker:
  ```bash
  docker compose up --build
  ```
- **Reiniciar la base de datos desde cero:** Si modificas `database/init.sql` y necesitas volver a ejecutarlo desde cero, elimina los volúmenes y vuelve a levantar:
  ```bash
  docker compose down -v
  docker compose up --build
  ```

---

## Comandos útiles

```bash
# Levantar contenedores en segundo plano
docker compose up -d

# Ver logs en tiempo real
docker compose logs -f

# Detener los contenedores (mantiene los datos de PostgreSQL)
docker compose down
```