
---

# 2. README — ANGULAR (frontend web repo)

```md
#  Task Management Web App

##  Descripción

Aplicación web desarrollada en Angular para la gestión de tareas tipo Kanban.  
Permite organizar tareas por proyecto, gestionar usuarios y visualizar el progreso mediante un tablero interactivo.

Esta aplicación consume una API desarrollada en ASP.NET Core.

---

##  Tecnologías

- Angular
- TypeScript
- Angular Material
- RxJS
- CDK Drag & Drop
- HTTP Client

---

##  Funcionalidades

- Selección de proyectos
- Creación y edición de tareas
- Asignación de usuarios
- Tablero Kanban (drag & drop)
- Cambio de estado en tiempo real
- Soft delete de tareas
- Restauración de tareas
- Búsqueda de tareas

---

##  Flujo de uso

- Seleccionar proyecto
- Visualizar tareas por estado
- Crear nuevas tareas
- Editar o eliminar tareas
- Mover tareas entre columnas

---

##  Integración

La aplicación se conecta a una API REST:

 Backend: ASP.NET Core  
 Comunicación: HTTP + SignalR

---

##  Arquitectura

Se utilizó una estructura modular:

- Components → UI
- Services → lógica de comunicación
- Models → estructuras de datos
- Infrastructure → acceso a API

---

##  Estructura

src/
├── app/
│ ├── components/
│ ├── services/
│ ├── models/
│ ├── pages/


---

## ▶️ Ejecución

```bash
npm install
ng serve

Backend: 'https://github.com/LizethOrellana/TodoApp.Api'

# TodoAppAngular