# Documentación del Proyecto: Sistema de Gestión para Empresa de Confecciones

## 1. Descripción del Problema

### Contexto
Las empresas pequeñas de confecciones de ropa enfrentan desafíos significativos en la gestión de sus operaciones diarias. La falta de sistemas automatizados para llevar el control de inventario, pedidos, productos y usuarios genera problemas como:

- **Pérdida de información**: El uso de hojas de cálculo o registros manuales propicia errores y pérdida de datos.
- **Falta de trazabilidad**: No existe un registro claro de los pedidos realizados, su estado y los productos involucrados.
- **Control de inventario deficiente**: No hay un sistema que permita conocer en tiempo real la disponibilidad de productos.
- **Gestión de usuarios desorganizada**: La administración de empleados y sus roles se realiza de forma manual.

### Usuario Final
El sistema está dirigido a:
- **Administradores**: Personal encargado de gestionar productos, usuarios y supervisar pedidos.
- **Empleados**: Personal operativo que registra pedidos y consulta información de productos e inventario.
- **Empresarios**: Dueños de pequeñas empresas de confecciones que necesitan llevar un control contable y operativo.

### Necesidad que Resuelve
Este sistema permite:
- Gestionar el catálogo de productos de confección (camisas, pantalones, vestidos, etc.) con información detallada (talla, color, categoría, precio).
- Controlar el inventario de productos disponibles.
- Registrar y gestionar pedidos de clientes con sus respectivos ítems.
- Administrar usuarios del sistema con diferentes roles (Administrador, Empleado).
- Mantener un registro histórico de todas las operaciones realizadas.

---

## 2. Objetivo General de la Aplicación

Desarrollar una aplicación web basada en microservicios que permita gestionar la contabilidad y operaciones de una empresa pequeña de confecciones de ropa, con persistencia de datos mediante JPA y despliegue mediante Docker, facilitando el control de productos, inventario, pedidos y usuarios.

---

## 3. Objetivos Específicos

1. **Diseñar la estructura de base de datos** con mínimo 4 tablas relacionadas mediante llaves foráneas para gestionar productos, usuarios, pedidos e inventario.

2. **Implementar un API REST** 100% funcional con operaciones CRUD completas en al menos 3 de las 4 entidades principales (Productos, Usuarios, Pedidos).

3. **Integrar microservicios** utilizando el patrón API Gateway para centralizar las peticiones y el patrón Service Discovery (Eureka) para el registro y descubrimiento de servicios.

4. **Implementar el patrón DTO + Services + Repository** para separar las capas de presentación, lógica de negocio y acceso a datos, mejorando la mantenibilidad del código.

5. **Contenerizar los servicios con Docker** y orquestarlos con docker-compose, permitiendo el despliegue completo del sistema con un solo comando.

6. **Desarrollar una interfaz frontend** con React que permita listar, crear, editar y eliminar entidades, con un menú de navegación intuitivo.

---

## 4. Justificación de la Aplicación

### ¿Por qué se eligió esta temática?
La gestión de confecciones es un sector relevante en la economía local, y las pequeñas empresas de este rubro suelen carecer de herramientas tecnológicas adecuadas. Esta aplicación proporciona una solución accesible y escalable que puede adaptarse a las necesidades específicas del negocio.

### ¿Qué problema real resuelve?
- **Control de inventario en tiempo real**: Evita sobreventas y permite planificar la producción.
- **Registro automatizado de pedidos**: Reduce errores humanos y agiliza el proceso de facturación.
- **Gestión centralizada**: Toda la información está en un solo lugar, accesible desde cualquier dispositivo.
- **Escalabilidad**: La arquitectura de microservicios permite agregar nuevas funcionalidades sin afectar el sistema existente.

### ¿Quién lo usaría?
- **Empresas de confecciones pequeñas** (5-50 empleados) que necesitan digitalizar sus procesos.
- **Talleres de costura** que buscan profesionalizar su gestión.
- **Emprendedores** que inician un negocio de confecciones y requieren un sistema desde el principio.

---

## 5. Patrón de Microservicio Utilizado

### Patrones Implementados:

#### 5.1. API Gateway
**Descripción**: Se implementó Spring Cloud Gateway como punto de entrada único para todas las peticiones del cliente.

**Beneficios**:
- Centraliza el enrutamiento hacia los diferentes microservicios.
- Facilita la implementación de autenticación y autorización centralizada.
- Permite agregar funcionalidades transversales (logging, rate limiting) en un solo lugar.

**Implementación**: El API Gateway escucha en el puerto 8080 y redirige las peticiones según el prefijo:
- `/api/products/*` → `product-service`
- `/api/users/*` → `user-service`
- `/api/orders/*` → `order-service`

#### 5.2. Service Discovery (Eureka)
**Descripción**: Se implementó Netflix Eureka como servidor de registro de servicios.

**Beneficios**:
- Los microservicios se registran automáticamente al iniciar.
- El API Gateway descubre dinámicamente las instancias disponibles.
- Facilita el escalado horizontal (múltiples instancias del mismo servicio).
- Permite la recuperación automática ante fallos.

**Implementación**: 
- Servidor Eureka en el puerto 8761.
- Todos los microservicios se registran como clientes Eureka.
- El API Gateway consulta Eureka para obtener las URLs de los servicios.

#### 5.3. DTO + Services + Repository
**Descripción**: Separación de responsabilidades en tres capas claramente definidas.

**Beneficios**:
- **DTOs**: Desacoplan la estructura de datos de la base de datos de la API expuesta al cliente.
- **Services**: Contienen la lógica de negocio, validaciones y transformaciones.
- **Repository**: Abstrae el acceso a datos mediante Spring Data JPA.

**Implementación**: Cada microservicio sigue esta estructura:
```
controller/     → Expone endpoints REST, convierte entre DTO y Entity
dto/            → Objetos de transferencia de datos
service/        → Lógica de negocio
repository/     → Interfaces JPA para acceso a datos
model/          → Entidades JPA
```

---

## 6. Arquitectura General

### Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENTE (Navegador)                   │
└────────────────────────────┬────────────────────────────────┘
                              │
                              │ HTTP
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    API GATEWAY (Puerto 8080)                 │
│              Spring Cloud Gateway                            │
└──────────┬───────────────┬───────────────┬──────────────────┘
           │               │               │
           │               │               │
           ▼               ▼               ▼
    ┌──────────┐    ┌──────────┐    ┌──────────┐
    │  Eureka  │    │  Eureka  │    │  Eureka  │
    │ Discovery│    │ Discovery│    │ Discovery│
    │  (8761)  │    │  (8761)  │    │  (8761)  │
    └────┬─────┘    └────┬─────┘    └────┬─────┘
         │               │               │
         │               │               │
         ▼               ▼               ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│   PRODUCT    │ │    USER      │ │    ORDER     │
│   SERVICE    │ │   SERVICE    │ │   SERVICE    │
│   (8082)     │ │   (8081)     │ │   (8083)     │
└──────┬───────┘ └──────┬───────┘ └──────┬───────┘
       │                │                │
       │                │                │
       ▼                ▼                ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│   MySQL      │ │   MySQL      │ │   MySQL      │
│ db_products  │ │  db_users    │ │  db_orders   │
│   (3307)     │ │   (3307)     │ │   (3307)     │
└──────────────┘ └──────────────┘ └──────────────┘
```

### Descripción de Componentes

#### Frontend (React)
- **Puerto**: 3000
- **Tecnología**: React con Vite
- **Funcionalidades**: 
  - Listado de productos, usuarios y pedidos
  - Formularios de creación y edición
  - Navegación mediante React Router

#### API Gateway
- **Puerto**: 8080
- **Tecnología**: Spring Cloud Gateway
- **Función**: Enrutar peticiones a los microservicios correspondientes

#### Service Discovery (Eureka)
- **Puerto**: 8761
- **Tecnología**: Netflix Eureka Server
- **Función**: Registrar y descubrir servicios dinámicamente

#### Microservicios

1. **Product Service** (Puerto 8082)
   - Gestiona el catálogo de productos
   - Base de datos: `db_products`
   - Entidad principal: `Product`

2. **User Service** (Puerto 8081)
   - Gestiona usuarios y roles
   - Base de datos: `db_users`
   - Entidad principal: `User`

3. **Order Service** (Puerto 8083)
   - Gestiona pedidos e inventario
   - Base de datos: `db_orders`
   - Entidades: `Order`, `OrderItem`, `Inventory`

#### Base de Datos
- **Tecnología**: MySQL 8.0
- **Puerto**: 3307
- **Estructura**: Base de datos separada por servicio

### Comunicación entre Servicios

- **Síncrona**: HTTP REST mediante el API Gateway
- **Service Discovery**: Los servicios se registran en Eureka al iniciar
- **Base de datos**: Cada servicio tiene su propia base de datos (patrón Database per Service)

---

## 7. Estructura de Base de Datos

### Tablas Implementadas

#### Tabla A: `products` (Principal)
```sql
- id (PK, BIGINT, AUTO_INCREMENT)
- name (VARCHAR, NOT NULL)
- description (TEXT)
- price (DECIMAL, NOT NULL)
- size (VARCHAR)
- color (VARCHAR)
- category (VARCHAR)
```

#### Tabla B: `users` (Principal)
```sql
- id (PK, BIGINT, AUTO_INCREMENT)
- username (VARCHAR, UNIQUE, NOT NULL)
- password (VARCHAR, NOT NULL)
- role (ENUM: ADMIN, EMPLOYEE)
```

#### Tabla C: `orders` y `order_items` (Relación con FK a A y B)
```sql
-- orders
- id (PK, BIGINT, AUTO_INCREMENT)
- user_id (BIGINT) -- Referencia a users (FK lógica)
- order_date (DATETIME)
- total_amount (DECIMAL)
- status (VARCHAR)

-- order_items
- id (PK, BIGINT, AUTO_INCREMENT)
- order_id (FK → orders.id)
- product_id (BIGINT) -- Referencia a products (FK lógica)
- quantity (INT)
- price (DECIMAL)
```

#### Tabla D: `inventory` (Entidad opcional con FK a A)
```sql
- id (PK, BIGINT, AUTO_INCREMENT)
- product_id (BIGINT, UNIQUE, NOT NULL) -- Referencia a products (FK lógica)
- quantity (INT)
```

### Relaciones

1. **Order → OrderItem**: Relación One-to-Many (una orden tiene muchos ítems)
2. **OrderItem → Order**: Relación Many-to-One (muchos ítems pertenecen a una orden)
3. **Order → User**: Referencia lógica mediante `userId` (FK lógica entre servicios)
4. **OrderItem → Product**: Referencia lógica mediante `productId` (FK lógica entre servicios)
5. **Inventory → Product**: Referencia lógica mediante `productId` (FK lógica entre servicios)

---

## 8. Funcionalidades Implementadas

### Back-end

#### API REST - CRUD Completo

**Product Service**:
- ✅ `GET /api/products` - Listar todos los productos
- ✅ `GET /api/products/{id}` - Obtener producto por ID
- ✅ `POST /api/products` - Crear producto
- ✅ `PUT /api/products/{id}` - Actualizar producto
- ✅ `DELETE /api/products/{id}` - Eliminar producto

**User Service**:
- ✅ `GET /api/users` - Listar todos los usuarios
- ✅ `GET /api/users/{id}` - Obtener usuario por ID
- ✅ `POST /api/users` - Crear usuario
- ✅ `PUT /api/users/{id}` - Actualizar usuario
- ✅ `DELETE /api/users/{id}` - Eliminar usuario

**Order Service**:
- ✅ `GET /api/orders` - Listar todas las órdenes
- ✅ `GET /api/orders/{id}` - Obtener orden por ID
- ✅ `POST /api/orders` - Crear orden (con validación de inventario)
- ✅ `PUT /api/orders/{id}` - Actualizar orden
- ✅ `DELETE /api/orders/{id}` - Eliminar orden
- ✅ `GET /api/orders/inventory` - Listar inventario
- ✅ `POST /api/orders/inventory` - Actualizar inventario

### Front-end

- ✅ **Listado**: Visualización de productos, usuarios y pedidos en tablas/tarjetas
- ✅ **Formulario de registro**: Creación de productos y usuarios
- ✅ **Formulario de edición**: Actualización de productos y usuarios
- ✅ **Menú de navegación**: Barra de navegación con enlaces a todas las secciones
- ✅ **Creación de pedidos**: Formulario interactivo para crear pedidos con múltiples productos

### Docker

- ✅ **Dockerfile** para cada microservicio
- ✅ **Dockerfile** para el frontend
- ✅ **docker-compose.yml** que orquesta todo el sistema
- ✅ Ejecución completa con `docker-compose up`

### Base de Datos

- ✅ **data.sql** con datos iniciales para cada servicio
- ✅ Inserción automática al iniciar los servicios

---

## 9. Tecnologías Utilizadas

### Back-end
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Web** (REST APIs)
- **Spring Data JPA** (Persistencia)
- **Spring Cloud Gateway** (API Gateway)
- **Netflix Eureka** (Service Discovery)
- **MySQL 8.0** (Base de datos)
- **Lombok** (Reducción de código boilerplate)
- **Maven** (Gestión de dependencias)

### Front-end
- **React 18**
- **React Router** (Navegación)
- **Axios** (Peticiones HTTP)
- **Vite** (Build tool)
- **Nginx** (Servidor web en producción)

### DevOps
- **Docker** (Contenedorización)
- **Docker Compose** (Orquestación)

---

## 10. Instrucciones de Instalación y Ejecución

### Requisitos Previos
- Docker Desktop instalado y ejecutándose
- Git (para clonar el repositorio)

### Pasos para Ejecutar

1. **Clonar el repositorio** (o usar el proyecto actual)

2. **Abrir una terminal en la carpeta raíz del proyecto**

3. **Ejecutar el siguiente comando**:
   ```bash
   docker-compose up --build
   ```

4. **Esperar a que todos los servicios estén listos** (puede tardar varios minutos la primera vez)

5. **Acceder a la aplicación**:
   - Frontend: http://localhost:3000
   - Eureka Dashboard: http://localhost:8761
   - API Gateway: http://localhost:8080

### Detener la Aplicación
- Presionar `Ctrl + C` en la terminal
- O ejecutar: `docker-compose down`

---

## 11. Conclusiones Finales del Proyecto

### Dificultades Encontradas

1. **Configuración de Eureka**: La configuración inicial de Service Discovery requirió ajustes en las URLs y tiempos de espera para que los servicios se registraran correctamente.

2. **Comunicación entre servicios**: Al implementar referencias lógicas entre servicios (como `userId` y `productId`), fue necesario validar la existencia de estas entidades en otros servicios, lo que añadió complejidad.

3. **Gestión de DTOs**: La conversión entre entidades JPA y DTOs en múltiples puntos del código requirió crear métodos de mapeo consistentes.

4. **Configuración de Docker**: Asegurar que todos los servicios se iniciaran en el orden correcto y que las bases de datos estuvieran disponibles cuando los servicios las necesitaran.

5. **Integración Frontend-Backend**: Configurar el proxy en el frontend para que las peticiones se dirigieran correctamente al API Gateway.

### Aprendizajes

1. **Arquitectura de Microservicios**: Comprendimos la importancia de la separación de responsabilidades y cómo cada servicio debe ser independiente y desplegable por separado.

2. **Patrones de Diseño**: Aprendimos a implementar patrones como API Gateway y Service Discovery, que son fundamentales en sistemas distribuidos.

3. **Docker y Contenedorización**: Adquirimos experiencia práctica en contenerizar aplicaciones Spring Boot y React, así como en orquestar múltiples contenedores.

4. **Spring Cloud**: Conocimos las herramientas de Spring Cloud para construir sistemas distribuidos, especialmente Eureka y Gateway.

5. **DTO Pattern**: Aprendimos la importancia de separar las entidades de dominio de los objetos de transferencia, mejorando la seguridad y la flexibilidad de la API.

6. **Gestión de Estado en React**: Mejoramos nuestras habilidades en React, especialmente en el manejo de estado y navegación entre componentes.

### Recomendaciones

1. **Autenticación y Autorización**: Implementar Spring Security para proteger los endpoints y gestionar sesiones de usuario.

2. **Validación de Datos**: Agregar validaciones más robustas usando Bean Validation (JSR-303) en los DTOs.

3. **Manejo de Errores**: Implementar un sistema centralizado de manejo de excepciones con respuestas HTTP consistentes.

4. **Logging**: Configurar un sistema de logging centralizado (por ejemplo, ELK Stack) para facilitar el debugging en producción.

5. **Testing**: Agregar tests unitarios y de integración para asegurar la calidad del código.

6. **Documentación de API**: Implementar Swagger/OpenAPI para documentar automáticamente los endpoints REST.

7. **Circuit Breaker**: Implementar Resilience4j para manejar fallos en la comunicación entre servicios.

8. **Monitoreo**: Agregar herramientas de monitoreo como Prometheus y Grafana para observar el comportamiento del sistema.

9. **CI/CD**: Configurar un pipeline de integración y despliegue continuo para automatizar el proceso de publicación.

10. **Escalabilidad**: Considerar la implementación de balanceadores de carga y múltiples instancias de servicios para mejorar la disponibilidad.

---

## 12. Referencias y Recursos

- Spring Boot Documentation: https://spring.io/projects/spring-boot
- Spring Cloud Documentation: https://spring.io/projects/spring-cloud
- React Documentation: https://react.dev/
- Docker Documentation: https://docs.docker.com/
- MySQL Documentation: https://dev.mysql.com/doc/

---

**Proyecto desarrollado para**: Desarrollo de Software III  
**Programa**: Tecnología en Sistemas  
**Docente**: Mg(c). Juan Pablo Pinillos Reina







