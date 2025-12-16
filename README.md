# Gestión Confecciones - Microservicios

Este proyecto es una aplicación de gestión para una empresa de confecciones, construida con arquitectura de microservicios.

## Requisitos Previos

- **Docker Desktop**: Debe estar instalado y ejecutándose. No necesitas instalar Java ni Node.js en tu máquina local, ya que Docker se encarga de construir todo.

## Cómo Ejecutar el Proyecto

1.  Abre una terminal en la carpeta raíz del proyecto (`gestion_confecciones`).
2.  Ejecuta el siguiente comando para construir e iniciar los servicios:

    ```bash
    docker-compose up --build
    ```

    > **Nota**: La primera vez puede tardar varios minutos porque debe descargar las imágenes de Docker y compilar el código (Java y React).

3.  Espera a que todos los servicios estén listos. Verás logs de los diferentes servicios (`api-gateway`, `user-service`, etc.).

## Acceso a la Aplicación

Una vez que todo esté corriendo, puedes acceder a:

- **Frontend (Web App)**: [http://localhost:3000](http://localhost:3000)
- **Eureka (Monitor de Servicios)**: [http://localhost:8761](http://localhost:8761)
- **API Gateway**: [http://localhost:8080](http://localhost:8080)

## Estructura del Proyecto

- **api-gateway**: Puerta de enlace para las peticiones.
- **discovery-service**: Servidor Eureka para registro de servicios.
- **user-service**: Microservicio de usuarios.
- **product-service**: Microservicio de productos.
- **order-service**: Microservicio de pedidos.
- **frontend**: Aplicación React con Vite.
- **mysql-db**: Base de datos compartida (contenedores MySQL).

## Detener la Aplicación

Para detener los servicios, presiona `Ctrl + C` en la terminal.
Para eliminar los contenedores y liberar recursos, ejecuta:

```bash
docker-compose down
```
