import { PRECIO_BAJO } from "./datos.js";

export function listarTodos(coleccion) {

    console.log("--- LISTADO DE EVENTOS ---");

    for (const evento of coleccion) {

        const etiqueta =
            evento.precio <= PRECIO_BAJO
                ? "económico"
                : "premium";

        console.log(`${evento.id}. ${evento.nombre} - ${etiqueta}`);
    }
}

export function filtrarEventos(coleccion, limite) {

    let encontrados = 0;

    console.log(`--- EVENTOS CON PRECIO <= ${limite}€ ---`);

    for (let i = 0; i < coleccion.length; i++) {

        const evento = coleccion[i];

        if (
            evento.precio <= limite &&
            evento.plazas >= 100
        ) {

            console.log(
                `${evento.nombre} - ${evento.precio}€ - ${evento.plazas} plazas`
            );

            encontrados++;
        }
    }

    return encontrados;
}

export function contarPorCategoria(coleccion) {

    let musica = 0;
    let cultura = 0;
    let deporte = 0;
    let formacion = 0;

    for (const evento of coleccion) {

        switch (evento.categoria) {

            case "Música":
                musica++;
                break;

            case "Cultura":
                cultura++;
                break;

            case "Deporte":
                deporte++;
                break;

            case "Formación":
                formacion++;
                break;
        }
    }

    console.log(`Música: ${musica}`);
    console.log(`Cultura: ${cultura}`);
    console.log(`Deporte: ${deporte}`);
    console.log(`Formación: ${formacion}`);
}

export function listar(lista) {

    for (const evento of lista) {
        console.log(
            `${evento.id} - ${evento.nombre} - ${evento.categoria}`
        );
    }
}

export function buscarPorTexto(lista, texto) {

    const resultado = [];

    for (const evento of lista) {

        if (
            evento.nombre.toLowerCase()
            .includes(texto.toLowerCase())
        ) {
            resultado.push(evento);
        }
    }

    return resultado;
}

export function anadir(lista, elemento) {

    let mayorId = 0;

    for (const evento of lista) {

        if (evento.id > mayorId) {
            mayorId = evento.id;
        }
    }

    elemento.id = mayorId + 1;

    lista.push(elemento);

    return elemento.id;
}

export function eliminarPorId(lista, id) {

    for (let i = 0; i < lista.length; i++) {

        if (lista[i].id === id) {

            lista.splice(i, 1);

            return true;
        }
    }

    return false;
}

export function estadisticas(lista) {

    if (lista.length === 0) {
        console.warn("No hay eventos");
        return;
    }

    let suma = 0;
    let maximo = lista[0];

    for (const evento of lista) {

        suma += evento.plazas;

        if (evento.plazas > maximo.plazas) {
            maximo = evento;
        }
    }

    const media = suma / lista.length;

    console.log(`Eventos: ${lista.length}`);
    console.log(`Plazas totales: ${suma}`);
    console.log(`Media de plazas: ${media.toFixed(1)}`);
    console.log(`El evento con más plazas es "${maximo.nombre}" con ${maximo.plazas} plazas`);
}

export function ordenar(lista, criterio) {

    const copia = [...lista];

    if (criterio === "nombre") {

        copia.sort((a, b) =>
            a.nombre.localeCompare(b.nombre)
        );

    } else if (criterio === "plazas") {

        copia.sort((a, b) =>
            a.plazas - b.plazas
        );

    }

    return copia;
}