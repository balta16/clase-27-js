function asincronia() {
  /*
        Proceso sincronico === Linea que se lee, accion que se ejecuta
        Proceso asincronico === Esperar que pase algo antes de ejecutar una accion, sin dejar de realizar otras acciones

        Asincronia - Capacidad de esperar que una accion termine, sin bloquear el resto de las acciones.
            -> settimeout(cb, ms)
                -> Funcion propia de JS que permite retrasar la ejecucion de una funcion en Xms (milisegundos)
            -> JS es un lenguaje sincronico single threaded === No se puede realizar mas de una accion al mismo tiempo
    */

  //Manejo de asincronia mediante callbacks - Las funciones callbacks pasan al Task Queue y esperan a que se termine de ejecutar el resto del programa antes de ejecutarse

  function program() {
    console.log("Inicio");

    function dos() {
      const cbDos = () => {
        consoel.log("Dos");
      };
      setTimeout(cbDos, 1000);
    }

    function uno() {
      const cbUno = () => {
        console.log("Uno");
      };
      setTimeout(cbUno, 0);
      dos();
      console.log("Tres");
    }
    uno();
    console.log("Fin");
  }
}
