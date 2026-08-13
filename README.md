# Gestor de Colección de Videojuegos

Aplicación CRUD completa (Crear, Leer, Actualizar, Eliminar) para gestionar una colección personal de videojuegos, con autenticación de usuarios mediante JWT. Cada usuario solo puede ver y administrar su propia colección.

## Tecnologías

- **Backend:** Node.js, Express, MySQL (mysql2), JWT (jsonwebtoken), bcrypt, dotenv, cors
- **Frontend:** React (Vite), React Router DOM

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- MySQL (puede instalarse solo, o mediante [XAMPP](https://www.apachefriends.org/), que lo incluye junto con una interfaz de administración)
- Git

## Instalación

### 1. Clonar el repositorio
```
git clone <URL_DEL_REPOSITORIO>
cd gestor-coleccion-videojuegos
```

### 2. Configurar la base de datos
Con MySQL corriendo, crea la base de datos y carga las tablas:
```
mysql -u root -e "CREATE DATABASE videojuegos_db"
mysql -u root videojuegos_db < backend/sql/schema.sql
```
*(En Windows con PowerShell, la segunda línea es: `Get-Content backend/sql/schema.sql | mysql -u root videojuegos_db`)*

### 3. Configurar variables de entorno del backend
Dentro de `backend/`, copia el archivo de ejemplo:
```
cp .env.example .env
```
Y completa `backend/.env` con tus datos:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=videojuegos_db
DB_PORT=3306
JWT_SECRET=<una cadena aleatoria y secreta>
PORT=4000
```
Para generar un `JWT_SECRET` seguro:
```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Instalar dependencias
```
cd backend
npm install
cd ../frontend
npm install
```

## Cómo correr la aplicación

**Backend** (desde `backend/`):
```
npm run dev
```
Queda escuchando en `http://localhost:4000`.

**Frontend** (desde `frontend/`, en otra terminal):
```
npm run dev
```
Normalmente se abre en `http://localhost:5173`.

Con ambos corriendo, abre `http://localhost:5173` en el navegador.

## Cómo probar la aplicación

1. Regístrate con un correo y contraseña.
2. Inicia sesión y agrega, edita o elimina algún juego — los cambios se reflejan de inmediato, sin recargar la página.
3. **Para verificar el aislamiento por usuario (seguridad):** cierra sesión, regístrate con un segundo correo distinto, e inicia sesión. La colección debe aparecer vacía — un usuario nunca ve los juegos de otro.

## Estructura del proyecto
```
gestor-coleccion-videojuegos/
├── backend/       # API REST (Node.js + Express + MySQL)
└── frontend/      # Interfaz de usuario (React + Vite)
```