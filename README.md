# 🐦 MiniTwitter - Frontend

Aplicación frontend para MiniTwitter construida con **React 19 + Vite**.

## 📖 Descripción

MiniTwitter es una aplicación web que replica las funcionalidades básicas de Twitter. Permite a los usuarios publicar tweets, ver tweets de otros usuarios, y realizar retweets. La interfaz está dividida en tres secciones principales: un header de navegación, un panel lateral con la lista de usuarios, y un panel central para visualizar y crear tweets.

## ✨ Características Principales

### 🏠 Home Page

- Listado de todos los tweets (excluye retweets)
- Paginación de **10 tweets por página**
- Ordenamiento por fecha (más recientes primero)
- Navegación con botones Anterior/Siguiente (se deshabilitan cuando no hay más contenido)

### 👥 Panel de Usuarios

- Lista completa de usuarios del sistema
- Click en un usuario para ver sus tweets
- Botón "Ver todos los tweets" para volver al home
- Indicador visual del usuario seleccionado

### 📝 Vista de Usuario

- Muestra tweets y retweets del usuario seleccionado
- Carga inicial de **15 tweets**
- Botón "Mostrar más" para cargar 15 tweets adicionales
- Distinción visual entre tweets originales y retweets
- Información del autor original en los retweets

### ➕ Crear Tweet

- Formulario con validaciones
- Campo para userName (5-25 caracteres)
- Campo de texto (1-280 caracteres)
- Contador de caracteres en tiempo real
- Mensajes de éxito/error

### 📅 Información de Tweets

- Nombre del autor (@username)
- Contenido del tweet
- Fecha y hora de publicación
- Indicador visual para retweets

## 🚀 Instalación

### Prerrequisitos

- Node.js 14+
- Backend de MiniTwitter ejecutándose en `http://localhost:8080`

### Pasos

1. **Instalar dependencias**

```bash
npm install
```

2. **Iniciar servidor de desarrollo**

```bash
npm run dev
```

3. **Abrir en el navegador**

```
http://localhost:5173
```

## 🔧 Configuración

### Backend URL

El frontend está configurado para conectarse al backend en `http://localhost:8080`. Si tu backend usa otro puerto, edita `src/services/api.js`:

```javascript
const API_BASE_URL = "http://localhost:8080"; // Cambiar aquí
```

### CORS

Asegúrate de que tu backend tenga CORS configurado para permitir peticiones desde `http://localhost:5173`.

## 📡 Endpoints del Backend

El frontend consume los siguientes endpoints:

| Método | Endpoint                     | Descripción                     |
| ------ | ---------------------------- | ------------------------------- |
| GET    | `/usuarios`                  | Lista todos los usuarios        |
| GET    | `/tweets`                    | Lista todos los tweets          |
| GET    | `/tweets/usuario/{userName}` | Tweets de un usuario específico |
| POST   | `/tweets`                    | Crea un nuevo tweet             |
| POST   | `/tweets/retweet`            | Crea un retweet                 |

### Formato de Respuesta

**Usuario:**

```json
{
  "userName": "juanperez"
}
```

**Tweet:**

```json
{
  "id": 1,
  "texto": "Mi tweet",
  "autor": "juanperez",
  "fecha": "2025-11-26T19:27:11.710970800",
  "esRetweet": false,
  "tweetOriginalId": null,
  "autorOriginal": null
}
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Header.jsx              # Navegación principal
│   ├── UserList.jsx            # Panel lateral de usuarios
│   ├── TweetList.jsx           # Lista de tweets con paginación
│   ├── TweetItem.jsx           # Componente individual de tweet
│   ├── CreateTweetForm.jsx     # Formulario de creación
│   └── *.css                   # Estilos de cada componente
├── services/
│   └── api.js                  # Cliente API para el backend
├── App.jsx                     # Componente raíz
├── App.css                     # Estilos principales
├── index.css                   # Estilos globales
└── main.jsx                    # Punto de entrada
```

## 🎨 Tecnologías

- **React 19** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **CSS3** - Estilos (sin frameworks)
- **Fetch API** - Peticiones HTTP

## 🛠️ Scripts

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build para producción
npm run preview  # Preview de la build
npm run lint     # Análisis de código
```

## 📱 Características de UX

- ✅ Diseño responsive
- ✅ Feedback visual en acciones
- ✅ Manejo de errores con mensajes descriptivos
- ✅ Carga optimizada de datos
- ✅ Prevención de peticiones duplicadas
- ✅ Reintentos automáticos en caso de error
- ✅ Interfaz inspirada en Twitter/X

## 🐛 Solución de Problemas

### Error de CORS

Configura CORS en tu backend Spring Boot:

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowedHeaders("*");
    }
}
```

### Errores 500 intermitentes

Si usas Hibernate 7.0.7, considera hacer downgrade a 6.4.4 o agregar `synchronized` en los métodos del repositorio.

## 👨‍💻 Autor

Desarrollado como proyecto universitario - Base de Datos 2

## 📄 Licencia

Este proyecto es de uso educativo.
