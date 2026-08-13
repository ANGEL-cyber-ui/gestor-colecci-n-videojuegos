# Gestor de Colección de Videojuegos

Aplicación completa de CRUD con autenticación JWT para administrar una colección personal de videojuegos.

## Estructura del proyecto

```
proyecto-crud-videojuegos/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── videojuegosController.js
│   ├── middleware/verificarToken.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── videojuegosRoutes.js
│   ├── sql/schema.sql
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── styles.css
        ├── components/
        │   ├── FormularioJuego.jsx
        │   ├── JuegoCard.jsx
        │   ├── ListaDeJuegos.jsx
        │   ├── Login.jsx
        │   ├── Registro.jsx
        │   └── RutaProtegida.jsx
        ├── context/AuthContext.jsx
        ├── pages/Dashboard.jsx
        └── services/api.js
```

## Backend

### Dependencias

```bash
cd backend
npm install
```

### Configuración

Crea un archivo `.env` en la carpeta `backend/` copiando el contenido de `.env.example` y completando los valores:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=secret
DB_NAME=videojuegos_db
DB_PORT=3306
JWT_SECRET=your_jwt_secret_here
PORT=4000
```

### Base de datos

Ejecuta el script SQL para crear la base de datos y las tablas:

```bash
mysql -u root -p < backend/sql/schema.sql
```

Si usas otro cliente MySQL, asegúrate de ejecutar `backend/sql/schema.sql` con las credenciales correctas.

### Iniciar backend

```bash
cd backend
npm run dev
```

El backend quedará disponible en `http://localhost:4000`.

## Frontend

### Dependencias

```bash
cd frontend
npm install
```

### Iniciar frontend

```bash
cd frontend
npm run dev
```

El frontend quedará disponible en `http://localhost:5173`.

## Flujo de uso

1. Regístrate con nombre, email y contraseña.
2. Inicia sesión.
3. En el dashboard, agrega, edita o elimina juegos.
4. Cada usuario solo ve y modifica sus propios videojuegos.

## Seguridad y buenas prácticas

- La autenticación se maneja con JWT.
- Las contraseñas se guardan con `bcrypt`.
- Las rutas de videojuegos están protegidas con middleware que valida el token.
- Todas las consultas SQL usan parámetros `?` para evitar inyección.
- El `usuario_id` se obtiene desde el token verificado y nunca desde el cliente.
- El archivo `.env` no se incluye en el repositorio gracias a `.gitignore`.
