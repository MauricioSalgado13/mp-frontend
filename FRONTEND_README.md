# MP Frontend - Angular 21 + Material Design

Frontend para la aplicación MP Project que consume servicios de backend NestJS.

## Características Implementadas

- ✅ **Página de Registro** con validación de edad (mínimo 12 años) y selección de Pokémon (2-6)
- ✅ **Obtención de Ubicación** por permisos del navegador (almacenada en localStorage)
- ✅ **Página de Login** con manejo de errores del servicio
- ✅ **Página de Perfil** para editar contraseña y pokémon
- ✅ **Componente de Clima** mostrando: ciudad, temperatura (actual/mín/máx), humedad y descripción del día siguiente
- ✅ **Componente de Pokémon** mostrando: nombre, habilidades e imagen frontal
- ✅ **Navegación con Guards** protegida por JWT
- ✅ **Interceptor HTTP** que inyecta token JWT en todas las peticiones
- ✅ Diseño responsivo con **Angular Material**

## Requisitos Previos

- Node.js 18+
- Angular CLI 21+
- Backend NestJS ejecutándose en `http://localhost:3000`

## Instalación

```bash
cd mp-frontend
npm install
```

## Desarrollo

```bash
npm start
# o
ng serve
```

Abre http://localhost:4200/ en el navegador.

## Build Producción

```bash
npm run build
```

Los archivos compilados estarán en `dist/mp-frontend`.

## Estructura del Proyecto

```
src/app/
├── pages/
│   ├── register/          # Página de registro con edad y pokémon
│   ├── login/             # Página de login
│   └── profile/           # Página de perfil (editable)
├── components/
│   ├── pokemon-selection/ # Selector de pokémon (2-6)
│   ├── weather/           # Componente de clima (día siguiente)
│   └── pokemon-details/   # Detalles de pokémon del usuario
├── services/
│   ├── auth.service       # Autenticación (login, token)
│   ├── users.service      # CRUD de usuarios
│   ├── pokemon.service    # Consultas de pokémon (PokeAPI)
│   ├── weather.service    # Clima (OpenWeatherMap)
│   └── location.service   # Geolocalización
├── guards/
│   └── auth.guard         # Protege rutas autenticadas
├── interceptors/
│   └── auth.interceptor   # Inyecta JWT en peticiones
└── app.routes.ts          # Rutas principales
```

## Flujo de Usuario

1. **Registro** (`/register`)
   - Ingresar email, contraseña, fecha de nacimiento (>= 12 años)
   - Seleccionar 2-6 pokémon de los primeros 12 disponibles
   - Permite solicitar ubicación del navegador (clave para clima)

2. **Login** (`/login`)
   - Ingresar email y contraseña
   - Token JWT almacenado en localStorage (45 min)
   - Ubicación guardada en localStorage

3. **Perfil** (`/profile`)
   - Ver email
   - Cambiar contraseña
   - Modificar pokémon seleccionados

4. **Clima** (`/weather`)
   - Muestra clima del siguiente día
   - Requiere ubicación guardada del registro/login
   - OpenWeatherMap (API Free tier)

5. **Mis Pokémon** (`/pokemon`)
   - Galería con pokémon del usuario
   - Nombre, imagen frontal y habilidades

## Validaciones

- Email único y formato válido
- Contraseña mínimo 6 caracteres
- Edad mínimo 12 años
- Pokémon: 2-6 seleccionados (validados contra PokeAPI)
- Todos los campos obligatorios

## Variables de Entorno

Por defecto:
- Backend: `http://localhost:3000`
- OpenWeatherMap API Key: `ac7c6e5a32c00cdc9bfc59a39e41b0ba` (Free tier)

Para producción, crear `environment.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://tu-api.com',
  weatherApiKey: 'tu-key'
};
```

## Dependencias Principales

- Angular 21
- Angular Material 21
- RxJS 7.8
- TypeScript 5.2

## Troubleshooting

### Problema: "Cannot find module"
```bash
npm install
ng serve --poll=2000  # Si hay problemas de cambio de archivos
```

### Problema: CORS - Backend no responde
Asegurate que NestJS esté ejecutándose:
```bash
cd ../mp-project
npm run start
```

### Problema: Ubicación no funciona
- Requiere HTTPS en producción (excepto localhost)
- Verifica permisos del navegador
- Algunos navegadores requieren interacción del usuario primero

## Tests

```bash
npm test          # Unit tests
npm run e2e       # E2E tests
npm run coverage  # Coverage report
```

## Notas Técnicas

- **Standalone Components**: Todos los componentes usan la sintaxis standalone (Angular 14+)
- **Reactive Forms**: Validación con FormGroup y validadores custom
- **RxJS**: Manejo asincrónico con observables
- **HttpInterceptor**: Inyección automática de JWT
- **Material Design**: Componentes modernos y responsivos
- **Geolocalización**: API nativa del navegador
- **LocalStorage**: Persistencia de token y ubicación

## Licencia

UNLICENSED

## Autor

Desarrollado como parte del proyecto MP.
