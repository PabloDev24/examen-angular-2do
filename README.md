# NebulaTech Market

Proyecto frontend SPA para examen universitario de Desarrollo Web Integral.

**Alumno:** Juan Pablo Rea Cano  
**Grupo:** IDGS 901  
**Universidad:** Universidad Tecnológica de León

## Requisitos

- Node.js 22+
- npm 10+
- Angular CLI
- API ASP.NET Core disponible en `http://localhost:5273/api`.
- Angular usa `proxy.conf.json` para consumir `/api` sin problemas de CORS en desarrollo.

## Endpoints esperados

- `GET /api/products`
- `GET /api/categories`

## Ejecutar

```bash
npm install
npm start
```

Abrir `http://localhost:4200` o `http://127.0.0.1:4200`.

## Build

```bash
npm run build
```

La salida se genera en `dist/ExamenAngular`.
