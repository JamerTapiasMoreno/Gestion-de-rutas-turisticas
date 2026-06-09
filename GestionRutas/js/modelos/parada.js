class Parada {
    constructor(json) {
        this.id = json.id || 0;
        this.orden = json.orden || 0;
        this.nombre = json.nombre || '';
        this.ruta = json.ruta || null;
        this.latitud = json.latitud || 0;
        this.longitud = json.longitud || 0;
        this.tiempo = json.tiempo || 0;
        this.descripcion = json.descripcion || '';
    }
}
