# Agenda de Eventos Locales

## Descripción
Aplicación en javascript que almacena y muestra la colección de eventos locales mediante un array de objetos.

## Campos del evento

Cada evento contiene:

- id: identificador único
- nombre: nombre del evento
- fecha: fecha de celebración
- lugar: ubicación del evento
- categoria: tipo de evento
- precio: coste de entrada en euros
- plazas: número máximo de asistentes

## Ejecución

1. Abrir el proyecto en Visual Studio Code.
2. Abrir la terminal.
3. Ejecutar:

## Sesión 7
1. Listar todos
2. Filtrar
3. Contar por categoría

## Sesión 8
1. Listar 
2. Buscar por texto
3. Añadir
4. Eliminar por ID

## Sesión 9 
1. Estadísticas

## Sesión 10
1. Crear tarjetas
2. pintar tarjetas

## Sesión 11
1. Reutilizar buscarportexto
2. Ordenar el buscarportexto

## Sesión 12
1. guardarCookie
2. leerCookie
3. elegirOrden

# Sprint 2

## Módulos

- datos/eventos.json: datos externos.
- evento.js: clase Evento.
- agenda.js: clase Agenda.
- logica.js: funciones auxiliares.
- interfaz.js: interacción con la página.

## Clases

### Evento
Representa un evento.

### Agenda
Gestiona la colección de eventos.

## Datos

Los datos se cargan desde eventos.json mediante fetch y async/await.
```bash
node app.js