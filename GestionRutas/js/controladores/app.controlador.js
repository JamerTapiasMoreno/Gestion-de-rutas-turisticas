app.controller("RutasControlador", function($scope) {

    $scope.vistaActual = "";
    $scope.cambiarVista = (vista) => {
        $scope.vistaActual = vista;
    }
});