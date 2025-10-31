# 📁 Directorio de Usuarios - XYZ Corp

Portal web de directorio de usuarios desarrollado con React.js y la API de GoRest.

## 📁 Estructura del Proyecto

app-directorio/
├── src/
│   ├── components/      # Componentes reutilizables
│   │   ├── Navbar.jsx
│   │   ├── UserCard.jsx
│   │   ├── PostCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── UserForm.jsx
│   │   └── PostForm.jsx
│   ├── pages/          # Páginas principales
│   │   ├── Login.jsx
│   │   ├── Users.jsx
│   │   └── UserPosts.jsx
│   ├── services/       # Servicios de API
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── userService.js
│   │   └── postService.js
│   ├── utils/          # Utilidades
│   │   └── validators.js
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
└── vite.config.js