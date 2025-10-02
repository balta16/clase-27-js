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

  //Callback Hell - Dificultad para leer correctamente el orden en que se van a ejecutar las funciones asincronicas (las callbacks del Task Queue)
  function cbHell() {}

  cbHell();

  /*
    API Web Promise
      -> Herramienta creada para organizar el Task Queue y evitar que se "pierdan" los valores
      -> Crea promesas - Funciones que van a dar una respuesta (puede no ser valida)
        -> .then(cb) - Agregar una accion a una respuesta valida
        -> .catch(cb) - Agregar una accion a una respuesta invalida
        -> .finally(cb) - Agregar una accion para despues de la ejecucion de la accion valida o invalida. Es opcional
  */

  function promiseSolution() {
    //Convertir las callbacks en promesas

    function doA() {
      console.log("A");
      return new Promise((resolve, reject) => {
        //Si quiero generar una respuesta valida uso resolve
        setTimeout(resolve, 0);
        //De forma asincronica, responde que esta todo bien
        //Si quiero generar una respuesta invalida uso reject
      });
    }

    function doB() {
      console.log("B");
    }
    function doC(fallar) {
      console.log("C");
      return new Promise((resolve, reject) =>
        fallar
          ? setTimeout(() => {
              reject(new Error("Hubo un error en la cadena de ejecucion"));
            }, 0)
          : setTimeout(resolve, 0)
      );
    }
    function doD() {
      console.log("D");
    }
    function doE() {
      console.log("E");
    }
    function doF() {
      console.log("F");
    }

    function callBackA() {
      doB();
      doC(doD);
      doE();
    }
    const promise = doA();

    promise
      .then(() => {
        doB();
        const fallar = false;
        return doC(fallar);
      })
      .then(() => {
        doD();
        doE();
      })
      .catch((error) => {
        console.error("error capturado:", error.message);
      })
      .finally(() => {
        console.log(
          "Pipe de ejecucion finalizado (con ejecucion valida o invalida)"
        );
      });
    doF();

    // doA()
    //   .then(() => {
    //     doB();
    //     return doC();
    //   })
    //   .then(() => {
    //     doD();
    //     doE();
    //   });
  }

  promiseSolution();
}
