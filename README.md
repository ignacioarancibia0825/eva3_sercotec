# Proyecto Sercotec Landing

Este proyecto es una aplicación web moderna basada en **Next.js**, desarrollada para la landing page de **Sercotec**. Utiliza **React**, **TypeScript** y **Tailwind CSS** para un diseño altamente responsivo y estilizado, e incluye endpoints de API estructurados.

## Estructura del Proyecto

```text
front/
├─ .git/                # Metadatos del repositorio Git
├─ .gitignore           # Archivos ignorados por Git (node_modules, builds, etc.)
├─ app/
│  ├─ api/
│  │  └─ v1/
│  │     └─ santiago-center/
│  │        ├─ contact/      # Endpoint de API: /api/v1/santiago-center/contact
│  │        ├─ news/         # Endpoint de API: /api/v1/santiago-center/news
│  │        ├─ offices/      # Endpoint de API: /api/v1/santiago-center/offices
│  │        ├─ services/     # Endpoint de API: /api/v1/santiago-center/services
│  │        └─ workshops/    # Endpoint de API: /api/v1/santiago-center/workshops
│  ├─ globals.css        # Estilos globales y utilidades base de Tailwind CSS
│  ├─ layout.tsx         # Diseño raíz de la aplicación
│  └─ page.tsx           # Página de inicio principal (Landing Page)
├─ public/               # Recursos estáticos (favicon, imágenes, etc.)
├─ next.config.ts        # Configuración de Next.js
├─ package.json          # Dependencias y scripts del proyecto
├─ tsconfig.json         # Configuración del compilador de TypeScript
└─ README.md             # Este archivo de documentación
```

## Instrucciones de Instalación

Para configurar el entorno local:

1. **Clonar el repositorio** (si aún no lo has hecho):
   ```bash
   git clone https://github.com/KevinEscobr/Sercotec.git
   cd Sercotec/front
   ```

2. **Instalar dependencias**:
   Instala los paquetes necesarios utilizando `npm`:
   ```bash
   npm install
   ```

## Servidor de Desarrollo

Para levantar el entorno de desarrollo local con soporte de recarga rápida (Hot-Reload):

```bash
npm run dev
```

Una vez iniciado, abre [http://localhost:3000](http://localhost:3000) en tu navegador para visualizar la aplicación. Puedes comenzar a modificar el archivo `app/page.tsx` para ver los cambios reflejados en tiempo real.

---

## Guía de Uso de Componentes y Diseño

### 1. Diseño Principal (`app/layout.tsx`)
Este componente define la envoltura global y estructura HTML para todo el sitio, inyectando la tipografía y cargando la hoja de estilos de Tailwind.

```tsx
import "./globals.css";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <title>Sercotec - Santiago Center</title>
      </head>
      <body className="bg-sercotec-blue text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
```

### 2. Estilos y Colores Corporativos (`app/globals.css`)
El proyecto integra una paleta personalizada para Sercotec usando variables CSS integradas en Tailwind CSS v4:

```css
:root {
  --color-sercotec-blue: #0f4c81;
  --color-sercotec-blue-dark: #0a3256;
  --color-sercotec-red: #ef4444;
}

.bg-sercotec-blue { background-color: var(--color-sercotec-blue); }
.text-sercotec-blue { color: var(--color-sercotec-blue); }
.bg-sercotec-blue-dark { background-color: var(--color-sercotec-blue-dark); }
.text-sercotec-red { color: var(--color-sercotec-red); }
```

Puedes utilizar estas clases utilitarias en cualquier elemento JSX, por ejemplo:
```tsx
<div className="bg-sercotec-blue text-white p-6 rounded-lg">
  Contenido con el azul oficial de Sercotec.
</div>
```

### 3. Rutas y Endpoints de API (`app/api/v1/...`)
Cada carpeta dentro de `app/api/v1/santiago-center/` contiene un archivo `route.ts` que maneja las solicitudes HTTP del backend de manera modular.

#### Endpoints Disponibles:

| Método | Endpoint | Descripción | Estado / Mock |
|---|---|---|---|
| `POST` | `/api/v1/santiago-center/contact` | Envía solicitudes de asesoría o contacto de pymes. | Activo (con validación de datos) |
| `GET` | `/api/v1/santiago-center/offices` | Retorna los datos y coordenadas geográficas de las oficinas físicas. | Activo |
| `GET` | `/api/v1/santiago-center/services` | Retorna el catálogo completo de servicios de los Centros de Negocios. | Activo |
| `GET` | `/api/v1/santiago-center/workshops` | Lista los talleres de capacitación vigentes (para la vista de Agenda). | Activo |
| `GET` | `/api/v1/santiago-center/news` | Retorna las noticias, anuncios corporativos y convocatorias oficiales. | Activo |

---

#### Detalle de Consumo de Nuevos Endpoints:

##### A. Endpoint de Agenda y Talleres (`/api/v1/santiago-center/workshops`)
Retorna la agenda estructurada de cursos y mentorías. Cada objeto incluye:
* `id` (Identificador numérico).
* `title` (Título del taller).
* `objective` (Resumen u objetivo de aprendizaje).
* `location` (Lugar físico u online).
* `date` y `time` (Calendario del taller).
* `modality` (`ONLINE` o `PRESENCIAL`).
* `category` (Legal, Finanzas, Marketing, Digitalización).
* `speakers` (Listado de relatores/expertos).
* `imagePoster` (Afiche promocional o `FALLBACK_LOGO`).
* `availableSeats` (Cupos disponibles).

**Ejemplo de consumo en Frontend (`app/agenda/page.tsx`):**
```typescript
async function fetchAgendaTalleres() {
  const res = await fetch("/api/v1/santiago-center/workshops");
  if (res.ok) {
    const talleres = await res.json();
    // Procesar talleres en el estado...
  }
}
```

##### B. Endpoint de Noticias y Convocatorias (`/api/v1/santiago-center/news`)
Retorna los artículos informativos de actualidad, clasificados por áreas de interés:
* `category` (`Financiamiento`, `Casos de Éxito`, `Talleres`, `Anuncios`, `Comunidad`).
* `readTime` (Tiempo estimado de lectura).
* `imageUrl` (Imagen representativa local o vectorial).
* `featured` (Boolean indicando si debe destacarse en portada).

**Ejemplo de respuesta JSON (`GET`):**
```json
[
  {
    "id": 1,
    "title": "Sercotec abre postulaciones al fondo Capital Semilla Emprende 2026",
    "excerpt": "Un subsidio no reembolsable de hasta $3.5 millones para formalizar...",
    "category": "Financiamiento",
    "date": "2026-05-28",
    "readTime": "Lectura: 4 min",
    "imageUrl": "/noticia_semilla.png",
    "author": "Equipo de Financiamiento Sercotec"
  }
]
```

**Ejemplo de consumo en Frontend (`app/noticias/page.tsx`):**
```typescript
async function fetchNoticias() {
  const res = await fetch("/api/v1/santiago-center/news");
  if (res.ok) {
    const articulos = await res.json();
    // Actualizar grilla de noticias...
  }
}
```

### 4. Sistema de Seguridad y Validaciones de Formularios

El formulario de contacto e inscripción de asesorías implementa un flujo robusto de validación en dos capas (Cliente y Servidor) para asegurar la integridad de la base de datos y evitar el spam o datos basura.

#### A. Mecanismo de Seguridad Anti-Spam (HoneyPot)
* **Descripción**: Se implementa un campo invisible a los usuarios humanos llamado `website` (`HoneyPot`). 
* **Acción**: Si un bot automatizado de spam lee el HTML del formulario y autocompleta el campo `website`, tanto el cliente (React) como la API del servidor (Next.js route) rechazan la solicitud inmediatamente devolviendo un estado de error `400` y previniendo el procesamiento del correo.

#### B. Validaciones en el Cliente (React Frontend)
Antes de enviar los datos mediante `fetch`, la función `handleFormSubmit` realiza las siguientes comprobaciones en JavaScript:
1. **Campos Obligatorios**: Valida que los campos `name`, `email`, `phone` y `message` no estén vacíos.
2. **Expresión Regular de Email**: Comprueba que el correo ingresado cumpla con el estándar RFC utilizando la expresión regular `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
3. **Control de Teléfono**: Remueve cualquier carácter no numérico y verifica que el número contenga al menos **8 dígitos numéricos** reales para asegurar la viabilidad de la llamada telefónica del asesor.

#### C. Validaciones en el Servidor (Next.js API Route)
En el archivo `app/api/v1/santiago-center/contact/route.ts` se vuelve a validar cada dato como última línea de defensa contra accesos externos directos:
1. **Verificación de Campos Requeridos**: Si se omiten campos obligatorios en el JSON enviado, responde con un código de error HTTP `400`.
2. **Formato Regex de Correo**: Vuelve a validar la cadena del correo mediante expresión regular antes de procesarla.
3. **Limpieza y Dígitos de Teléfono**: Remueve caracteres de formato y rechaza cualquier teléfono que tenga menos de 8 dígitos numéricos.

---

## Ejemplos de Código

### Ejemplo de Integración en la Página Principal (`app/page.tsx`)
A continuación se muestra un ejemplo práctico de cómo consumir los endpoints internos y renderizar la interfaz utilizando las clases y paleta del proyecto:

```tsx
"use client";

import { useEffect, useState } from "react";

export default function PaginaInicio() {
  const [oficinas, setOficinas] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("/api/v1/santiago-center/offices")
      .then((res) => res.json())
      .then((data) => {
        setOficinas(data);
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error cargando oficinas:", err);
        setCargando(false);
      });
  }, []);

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-sercotec-red">
          Centro de Negocios Sercotec
        </h1>
        <p className="text-gray-300 mt-2">Santiago Center</p>
      </header>

      {cargando ? (
        <p className="text-center">Cargando oficinas...</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {oficinas.map((oficina) => (
            <div 
              key={oficina.id} 
              className="p-6 bg-sercotec-blue-dark rounded-xl border border-sercotec-blue"
            >
              <h2 className="text-xl font-bold text-white">{oficina.name}</h2>
              <p className="text-gray-300 text-sm mt-1">{oficina.address}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
```
