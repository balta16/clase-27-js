const apiWebFetch = () => {
  /*
        API Web Fetch
            -> Herramienta que combina la posibilidad de realizar peticiones al servidor (Objeto XMLHttpRequest) con la API Web Promise, para simplificar la concatenacion de peticiones (evitar el pyramid of doom)
            -> fetch(url, config?)
                -> Ejecutar la funcion fetch equivale a crear una promesa de que voy a obtener una respuesta del servidor
                -> Promesa -> Vas a recibir una respuesta 
                    -> resolve - Tengo respuesta
                    -> reject - No tengo respuesta. La unica forma de no recibir la respuesta es no tener internet


        API Rest 
            -> Herramienta para solicitar datos/tareas al servidor
                -> Verbos
                    -> GET - ¿Tenes esta informacion?
                    -> POST - ¿Podes guardar esta informacion?
                    -> DELETE - ¿Podes borrar esta informacion?
                    -> PUT/PATCH - ¿Podes modificar esta informacion?


        Status de respuesta de servidor
            -> 100 - 199 - Respuestas informativas
            -> 200 - 299 - Respuestas exitosa (ok = true)
            -> 300 - 399 - Redirecciones
            -> 400 - 499 - Errores del cliente (ok = false)
            -> 500 - 599 - Errores del servidor (ok = false)


        Status de Promise
            -> Loading - Estoy esperando la respuesta
            -> Fulfilled - Tengo la respuesta (resolve)
            -> Reject - No tengo la respuesta (reject)
                    
    */

  const baseUrl = "https://jsonplaceholder.typicode.com";

  // Cuando hago la peticion se que tengo que esperar (status de peticion loading)
  fetch(`${baseUrl}/users`)
    .then((respuestaDelServidor) => {
      console.log(respuestaDelServidor); //Status fulfilled

      //Siempre que trabajamos con fetch tenemos que validar la respuesta del servidor, para eso utilizamos la clase "ok" que se encuentra dentro del Objeto response
      if (!respuestaDelServidor.ok) {
        //throw => Lanza un error === Manda la cadena al .catch
        throw new Error("Error al obtener los usuarios");
        //Forzamos el reject
      }

      //.json() -> Retorna una promesa con los datos JSON convertidos a objetos JS
      return respuestaDelServidor.json();
    })
    .then((usuarios) => {
      console.log(usuarios);

      const userId = usuarios.find((user) => user.name === "Leanne Graham").id;

      return fetch(`${baseUrl}/posts/${userId}`);
    })
    .then((nuevaRespuestaDelServidor) => {
      if (!nuevaRespuestaDelServidor.ok) {
        throw new Error("Error al obtener los posts del usuario");
      }
      return nuevaRespuestaDelServidor.json();
    })
    .then((posts) => console.log(posts))
    .catch((error) =>
      console.error(`Error en la cadena de posts de usuarios: ${error.message}`)
    );

  //Este console.log se va a ejecutar ANTES que toda la cadena de la promesa creada por el fetch (Call Stack)
  console.log("Hola");
};
