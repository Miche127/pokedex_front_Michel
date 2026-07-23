# Pokédex Frontend
Aplicación desarrollada en Angular para la administración de Pokémon mediante una interfaz moderna utilizando Angular Material.

## Tecnologías utilizadas

- Angular 17
- TypeScript
- Angular Material
- RxJS
- HTML5
- CSS3


## Requisitos

Instalar previamente:

- Node.js 20 o superior
- Angular CLI 17
- Git

Verificar instalación

```bash
node -v
npm -v
ng version
```

## Instalación

Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
```

Entrar al proyecto

```bash
cd pokedex-front
```

Instalar dependencias

```bash
npm install
```


## Ejecutar el proyecto

```bash
ng serve
```

Abrir el navegador

```
http://localhost:4200
```


## Configuración del Backend

Verificar que el archivo

```
src/environments/environment.ts
```

contenga la URL correcta del backend.

```typescript
export const environment = {
    production: false,
    apiUrl: 'http://localhost:8080/api'
};
```


## Funcionalidades

- Listado de Pokémon
- Registro
- Edición
- Eliminación
- Vista previa de imágenes
- Chips de colores según el tipo
- Barra de HP
- Ordenamiento
- Paginación
- Filtros por columna
- Confirmación de eliminación
- SnackBars informativos
- Diseño Responsive


## Librerías utilizadas

- Angular Material
- MatTable
- MatPaginator
- MatSort
- MatDialog
- MatSnackBar
- MatProgressBar
- MatChip
- Reactive Forms


## Estructura del proyecto

```
src
│
├── app
│   ├── components
│   ├── models
│   ├── services
│   ├── pages
│   ├── environments
│
├── assets
└── styles.css
```


## Scripts disponibles

Instalar dependencias

```bash
npm install
```

Levantar servidor

```bash
ng serve
```

Compilar producción

```bash
ng build
```

Ejecutar pruebas

```bash
ng test
```


## Autor

Michel Méndez
