//Sesion 15
export class Evento {

    constructor(datos) {

        this.id = datos.id;
        this.nombre = datos.nombre;
        this.fecha = datos.fecha;
        this.lugar = datos.lugar;
        this.categoria = datos.categoria;
        this.precio = datos.precio;
        this.plazas = datos.plazas;
    }

    get precio() {
        return this._precio;
    }

    set precio(valor) {

        if (typeof valor !== "number" || valor < 0) {
            throw new Error(`Precio no válido: ${valor}`);
        }

        this._precio = valor;
    }    

    descripcion() {
        return `${this.nombre} - ${this.categoria} - ${this.precio} €`;
    }

    get fechaLegible() {

    return new Date(this.fecha)
        .toLocaleDateString("es-ES");
    }
}