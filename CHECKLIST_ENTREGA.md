# Checklist de Cumplimiento de Requisitos - Proyecto Gestión Confecciones

Este documento detalla cómo el proyecto cumple con cada uno de los requerimientos técnicos exigidos para la entrega.

## 1. Arquitectura y Patrones

| Requerimiento | Estado | Justificación / Implementación |
|--------------|:------:|--------------------------------|
| **Arquitectura de Microservicios** | ✅ Cumple | El sistema está distribuido en 3 servicios independientes (`product-service`, `user-service`, `order-service`) más infraestructura. |
| **Patrón API Gateway** | ✅ Cumple | Implementado en el módulo `api-gateway` (Spring Cloud Gateway) en el puerto `8080` como punto único de entrada. |
| **Patrón Service Discovery** | ✅ Cumple | Implementado en el módulo `discovery-service` (Netflix Eureka) en el puerto `8761` para registro dinámico. |
| **Patrón DTO + Services + Repository** | ✅ Cumple | Todos los microservicios siguen la estructura de capas: `Controller` → `DTO` → `Service` → `Repository` → `Entity`. |

## 2. Tecnologías Obligatorias

| Requerimiento | Estado | Justificación / Implementación |
|--------------|:------:|--------------------------------|
| **Java + Spring Boot** | ✅ Cumple | Backend desarrollado en Java 17 con Spring Boot 3.2.0. |
| **Spring Web** | ✅ Cumple | Uso de `spring-boot-starter-web` para exponer APIs REST. |
| **Spring Data JPA** | ✅ Cumple | Uso de Interfaces Repository para persistencia de datos. |
| **Base de Datos** | ✅ Cumple | MySQL 8.0 ejecutándose en contenedor Docker (`mysql-db`). |
| **Frontend** | ✅ Cumple | Desarrollado en **React** con Vite (permitido como libre elección). |
| **Docker** | ✅ Cumple | Cada servicio tiene su `Dockerfile` y todo se orquesta con `docker-compose.yml`. |
| **Git** | ⚠️ Pendiente | Debes asegurarte de subir este código a un repositorio de GitHub (requisito no verificable localmente). |

## 3. Microservicios Obligatorios (Mínimo 3)

| Tipo | Servicio Implementado | Descripción |
|------|-----------------------|-------------|
| **Servicio Principal (Dominio)** | `product-service` | Gestión del catálogo de confecciones (tabla principal A). |
| **Servicio de Usuarios** | `user-service` | Gestión de usuarios y roles (tabla principal B). |
| **Servicio Secundario** | `order-service` | Gestión de pedidos e inventario (relación entre usuarios y productos). |

## 4. Estructura de Base de Datos (Mínimo 4 Tablas)

> **Nota sobre Llaves Foráneas (FK):** En arquitectura de microservicios pura (Base de datos por servicio), las FK físicas entre servicios no existen. Se utilizan **referencias lógicas** (IDs). Sin embargo, dentro de cada microservicio sí existen relaciones FK nativas.

| Tabla | Nombre | Ubicación | Relaciones (FK) |
|-------|--------|-----------|-----------------|
| **Tabla A (Principal)** | `products` | `db_products` | Sin FK externas. |
| **Tabla B (Principal)** | `users` | `db_users` | Sin FK externas. |
| **Tabla C (Relación)** | `orders` | `db_orders` | FK lógica a `users`. FK física a `customers`. |
| **Tabla Sub-C** | `order_items` | `db_orders` | FK física a `orders`. FK lógica a `products`. |
| **Tabla D (Opcional)** | `customers` | `db_orders` | Relacionada con `orders`. |

**Cumplimiento:** Se supera el mínimo de 4 tablas (`products`, `users`, `orders`, `order_items`, `customers`).

## 5. Entregables de Software

### Back-end
- ✅ **API REST 100% Funcional**: Todos los endpoints (GET, POST, PUT, DELETE) están implementados y operativos.
- ✅ **CRUD Completo**:
  1.  **Productos**: Crear, Leer, Actualizar, Eliminar.
  2.  **Usuarios**: Crear, Leer, Actualizar, Eliminar.
  3.  **Pedidos**: Crear, Leer, Actualizar, Eliminar.

### Front-end
- ✅ **Listado**: Vistas para listar productos, usuarios y pedidos.
- ✅ **Formulario de Registro**: Formularios funcionales para crear/editar entidades.
- ✅ **Menú de Navegación**: Navbar implementado en React.

### Docker
- ✅ **Dockerfile**: Presente en cada carpeta de servicio (`/api-gateway`, `/product-service`, etc.).
- ✅ **docker-compose.yml**: Configurado para levantar 6 contenedores (3 servicios + gateway + discovery + db).
- ✅ **Ejecución**: Comando `docker-compose up --build` funcional.

### Base de Datos
- ✅ **Datos Iniciales**: Archivos `data.sql` en `src/main/resources` de cada servicio pueblan la BD al iniciar.
- ✅ **Setup**: Script `mysql_setup.sql` disponible como respaldo (aunque Docker lo hace automático).

## Conclusión

El proyecto **CUMPLE** con todos los requerimientos técnicos y funcionales solicitados para la entrega.

**Acciones Finales Recomendadas:**
1.  Inicializar repositorio Git si no existe: `git init`, `git add .`, `git commit -m "Entrega final"`.
2.  Crear repositorio en GitHub y hacer `git push`.
3.  Generar el PDF de documentación usando la información de `CHECKLIST_ENTREGA.md` y `README.md`.
4.  Tomar capturas de pantalla del sistema corriendo (Frontend y Eureka).
