import { Evento } from "./evento.js";

import {
    buscarPorTexto,
    anadir,
    eliminarPorId
} from "./logica.js";

export class Agenda {

    constructor(eventos) {
        this._eventos = eventos;
    }

    get total() {
        return this._eventos.length;
    }

    listar() {
        return [...this._eventos];
    }

    anadir(evento) {
        return anadir(this._eventos, evento);
    }

    eliminar(id) {
        return eliminarPorId(this._eventos, id);
    }

    buscar(texto) {
        return buscarPorTexto(this._eventos, texto);
    }

    static desdeDatos(datosEventos) {

    const eventos = [];

        for (const datos of datosEventos) {
            eventos.push(new Evento(datos));
        }

        return new Agenda(eventos);
    }

    estadisticas() {
    if (this._eventos.length === 0) {
        return null;
    }

    const plazasTotales =
        this._eventos.reduce(
            (suma, e) => suma + e.plazas,
            0
        );

    const media =
        plazasTotales / this._eventos.length;

    const maximo =
        this._eventos.reduce(
            (max, e) => e.plazas > max.plazas ? e : max
        );

    const economicos =
        this._eventos.filter(
            e => e.precio <= 10
        ).length;

    return {
        total: plazasTotales,
        media: media,
        maximo: maximo.nombre,
        economicos: economicos
    };
    }
}