class Ciudad {
    constructor(json) {
        this.id = json.id || 0;
        this.nombre = json.nombre || '';
        this.pais = json.pais || null;
    }
}
