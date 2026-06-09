class Ruta {
    constructor(json) {
        this.id = json.id || 0;
        this.nombre = json.nombre || '';
        this.ciudad = json.ciudad || null;
        this.tipo = json.tipo || null;
        this.descripcion = json.descripcion || '';
    }
}
