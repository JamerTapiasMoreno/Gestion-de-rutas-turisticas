app.controller('RutaControlador', function($scope, CiudadServicio, RutaServicio, ParadaServicio, TipoServicio) {
    $scope.ciudades = [];
    $scope.rutas = [];
    $scope.paradas = [];
    $scope.tipos = [];
    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;
    $scope.nuevaParada = {};
    $scope.nuevaRuta = {};
    $scope.mostrarFormRuta = false;
    $scope.mostrarFormParada = false;

    // --- MAPA ---
    var visorMapa = L.map('map').setView([0, 0], 2);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(visorMapa);
    var capaDeMarcadores = L.layerGroup().addTo(visorMapa);
    var trazadoRuta;

    $scope.actualizarMapa = function() {
        capaDeMarcadores.clearLayers();
        if(trazadoRuta) visorMapa.removeLayer(trazadoRuta);
        var coords = [];
        $scope.paradas.forEach(p => {
            L.marker([p.latitud, p.longitud]).addTo(capaDeMarcadores).bindPopup('<b>' + p.nombre + '</b>');
            coords.push([p.latitud, p.longitud]);
        });
        if(coords.length > 0) {
            trazadoRuta = L.polyline(coords, {color: '#3b82f6', weight: 4, dashArray: '6, 8'}).addTo(visorMapa);
            visorMapa.fitBounds(trazadoRuta.getBounds());
        }
    };

    // --- CARGA DE DATOS ---
    $scope.inicializar = function() {
        CiudadServicio.listar().then(data => {
            $scope.ciudades = data.map(c => new Ciudad(c));
            if ($scope.ciudades.length > 0) $scope.seleccionarCiudad($scope.ciudades[0]);
        });
        TipoServicio.listar().then(data => $scope.tipos = data.map(t => new Tipo(t)));
    };

    $scope.seleccionarCiudad = function(ciudad) {
        $scope.ciudadSeleccionada = ciudad;
        RutaServicio.listarPorCiudad(ciudad.id).then(data => {
            $scope.rutas = data.map(r => new Ruta(r));
            $scope.paradas = [];
            $scope.rutaSeleccionada = null;
            if ($scope.rutas.length > 0) $scope.seleccionarRuta($scope.rutas[0]);
        });
    };

    $scope.cancelarRuta = function() {
        $scope.nuevaRuta = {};
        $scope.mostrarFormRuta = false;
    };

    $scope.prepararEditarRuta = function(ruta) {
        $scope.nuevaRuta = angular.copy(ruta);
        $scope.mostrarFormRuta = true;
    };

    $scope.agregarRuta = function() {
        if (!$scope.ciudadSeleccionada) return;
        
        var r = new Ruta($scope.nuevaRuta);
        r.ciudad = $scope.ciudadSeleccionada;

        var peticion = (r.id > 0) ? RutaServicio.modificar(r) : RutaServicio.agregar(r);

        peticion.then(() => {
            $scope.cancelarRuta();
            $scope.seleccionarCiudad($scope.ciudadSeleccionada);
        });
    };

    $scope.seleccionarRuta = function(ruta) {
        $scope.rutaSeleccionada = ruta;
        ParadaServicio.listarPorRuta(ruta.id).then(data => {
            $scope.paradas = data.map(p => new Parada(p));
            $scope.actualizarMapa();
        });
    };

    $scope.cancelarParada = function() {
        $scope.nuevaParada = {};
        $scope.mostrarFormParada = false;
    };

    $scope.prepararEditarParada = function(parada) {
        $scope.nuevaParada = angular.copy(parada);
        $scope.mostrarFormParada = true;
    };

    $scope.agregarParada = function() {
        if (!$scope.rutaSeleccionada) return;
        
        var p = new Parada($scope.nuevaParada);
        p.ruta = $scope.rutaSeleccionada;

        if (!p.id || p.id === 0) {
            p.orden = $scope.paradas.length + 1;
        }

        var peticion = (p.id > 0) ? ParadaServicio.modificar(p) : ParadaServicio.agregar(p);

        peticion.then(() => {
            $scope.cancelarParada();
            $scope.seleccionarRuta($scope.rutaSeleccionada);
        });
    };

    $scope.eliminarRuta = function(id) {
        if (confirm("¿Eliminar ruta?")) {
            RutaServicio.eliminar(id).then(() => $scope.seleccionarCiudad($scope.ciudadSeleccionada));
        }
    };

    $scope.eliminarParada = function(id) {
        if (confirm("¿Eliminar parada?")) {
            ParadaServicio.eliminar(id).then(() => $scope.seleccionarRuta($scope.rutaSeleccionada));
        }
    };

    $scope.inicializar();
});