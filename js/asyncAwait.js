const asyncAwait = async () => {
  /*
        async/await
            -> Palabras reservadas creadas para trabajar con promesas "de forma sincronica"


        async
            -> Se agrega a la declaracion de una funcion
            -> Toda funcion que tiene async en su declaracion debe ser ejecutada usando await

        await
            -> Se agrega para avisar a JS que hay que esperar a que se termine de ejecutar el codigo asincronico
            -> await solo puede usarse dentro de una funcion async
    */

  const baseUrl = "https://jsonplaceholder.typicode.com";

  // Funcion de codigo asyncronico
  const asyncFetch = async (url) => {
    try {
      // Equivalente a .then
      const respuestaDelServidor = await fetch(url); // Estamos esperando a que la promesa tenga status: fulfilled
      // fetch -> fulfilled (resolve) === Obtuve una respuesta

      // Validar que tenga datos
      if (!respuestaDelServidor.ok) {
        throw new Error("Error en el fetch");
        //Forzar el status reject
      }
      //Convertir el JSON de la respuesta a objeto JS y retornar el valor
      return await respuestaDelServidor.json(); //Espero a que la promesa del .json() tenga status fulfilled
      //.json() -> fulfilled (resolve) === Obtuve el objeto JS
    } catch (error) {
      // Equivalente a .catch
      console.log(error);
    } finally {
      // Equivalente a .finally
    }
  };
  const dato = await asyncFetch();
  console.log(dato);
};
