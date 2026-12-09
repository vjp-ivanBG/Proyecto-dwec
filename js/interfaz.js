let agenda = null;

import { Agenda } from "./agenda.js";

import {
    ordenar
} from "./logica.js";

document.querySelector("#ordenNumero")
.addEventListener("click", () =>
    elegirOrden("plazas")
);

const listado = document.querySelector("#listado");
const resumen = document.querySelector("#resumen");

const panel =
    document.querySelector("#estadisticas");

const estadoCarga =
    document.querySelector("#estadoCarga");

let textoBuscado = "";
let criterio = "ninguno";

function crearTarjeta(evento) {

    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const titulo = document.createElement("h3");
    titulo.textContent = evento.nombre;

    const categoria = document.createElement("p");
    categoria.textContent = "Categoría: " + evento.categoria;

    const lugar = document.createElement("p");
    lugar.textContent = "Lugar: " + evento.lugar;

    const fecha = document.createElement("p");
    fecha.textContent = "Fecha: " + evento.fecha;

    const precio = document.createElement("p");
    precio.textContent = "Precio: " + evento.precio + " €";

    fecha.textContent =
    "Fecha: " + evento.fechaLegible;

    const hoy = new Date();
    const fechaEvento =
    new Date(evento.fecha);

    const diferencia =
    fechaEvento - hoy;

    if (
    diferencia > 0 &&
    diferencia < 30 * 24 * 60 * 60 * 1000
    )   
    {
    tarjeta.classList.add("reciente");
    }

    tarjeta.append(titulo);
    tarjeta.append(categoria);
    tarjeta.append(lugar);
    tarjeta.append(fecha);
    tarjeta.append(precio);

    return tarjeta;
}

function pintar(lista) {

    listado.replaceChildren();

    for (const evento of lista) {
        listado.append(crearTarjeta(evento));
    }

    resumen.textContent =
    `Mostrando ${lista.length} de ${agenda.total} eventos`;
}

function actualizar() {

    if (agenda === null) {
        return;
    }


    let resultado =
        agenda.buscar(textoBuscado);

    resultado =
        ordenar(resultado, criterio);

    pintar(resultado);

    pintarEstadisticas();
}

function guardarCookie(nombre, valor, dias) {

    const segundos = dias * 24 * 60 * 60;
    const texto = encodeURIComponent(valor);

    document.cookie =
        `${nombre}=${texto}; max-age=${segundos}; path=/`;
}

function leerCookie(nombre) {

    const partes = document.cookie.split("; ");

    for (const parte of partes) {

        const [clave, valor] = parte.split("=");

        if (clave === nombre) {
            return decodeURIComponent(valor);
        }
    }

    return null;
}

function elegirOrden(nuevo) {

    criterio = nuevo;

    guardarCookie("criterio", criterio, 30);

    actualizar();
}

document.querySelector("#buscador")
.addEventListener("input", (e) => {

    textoBuscado = e.target.value;

    actualizar();
});

document.querySelector("#ordenNombre")
.addEventListener("click", () =>
    elegirOrden("nombre")
);

document.querySelector("#ordenNumero")
.addEventListener("click", () =>
    elegirOrden("tiempo")
);

criterio = leerCookie("criterio") || "ninguno";



//Sesion 15


function pintarEstadisticas() {

    const datos = agenda.estadisticas();

    panel.replaceChildren();

    if (datos === null) {
        panel.textContent = "No hay eventos";
        return;
    }

    const lineas = [
        `Plazas totales: ${datos.total}`,
        `Media de plazas: ${datos.media.toFixed(1)}`,
        `Mayor aforo: ${datos.maximo}`,
        `Eventos económicos: ${datos.economicos}`
    ];

    for (const texto of lineas) {

        const li = document.createElement("li");

        li.textContent = texto;

        panel.append(li);
    }
}

function esperar(ms) {
    return new Promise(resolve =>
        setTimeout(resolve, ms)
    );
}

async function cargarEventos() {

    const respuesta =
        await fetch("datos/eventos.json");

    if (!respuesta.ok) {
        throw new Error(
            "Error " + respuesta.status
        );
    }

    return await respuesta.json();
}
async function iniciar() {

    estadoCarga.textContent = "Cargando...";

    try {

        await esperar(2000);

        const lista =
            await cargarEventos();

        console.log(lista);

        agenda =
            Agenda.desdeDatos(lista);

        estadoCarga.textContent = "";

        actualizar();

    } catch (error) {

        console.error(error);

        estadoCarga.textContent =
            "No se pudieron cargar los eventos.";

    }
}

iniciar();