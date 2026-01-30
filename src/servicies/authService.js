import { ServerError } from "../utils/errorUtils"
/* 
En estos archivos buscamos centralizar la configuracion 
y llamadas a servicios externos de nuestra aplicacion 
Un ejemplo puede ser:
- Api interna
- Api externa
- Libreria
*/

/* 
Fetch es una funcion q nos permite hacer peticiones HTTP a un servidor
Se lo usa entre otras cosas para comunicarnos con API (servidores HTTP)
En criolllo es la forma de interactuar con el back end y lo podriamos comoarar
con hacr una solicitud http desde postman
*/

/* 
fetch recibe 2 parametros:
url de consulta -> direccion de nuestro servidor
un objeto de configuracion
*/

const URL_API = import.meta.env.VITE_API_URL

// Funcion login
export async function login (email, password) {
    const response_http = await fetch(
        URL_API + '/api/auth/login',
        {
            method: 'POST',
            headers: {
                // config q voy a enviar json en la petición
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(
                {
                    password: password,
                    email: email
                }
            )
        }
    )
    const response = await response_http.json()

    if(!response.ok){
         throw new ServerError(response.message + ' ' + response.status)
    }
    return response
}

// Funcion registro
export async function register (username, password, email) {

    const response_http = await fetch(
        // direcciion o url -> donde vamos a hacer el registro
        URL_API + '/api/auth/register',

        // objeto de configuración
        {
            method: 'POST',
            headers: {
                // config q voy a enviar json en la petición
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(
                {
                    username: username,
                    password: password,
                    email: email
                }
            )
        }
    )

    //Transformar la respuesta HTTP para obtener los datos q nos
    //envió por body el servidor
    // Como el serv envia JSON debemos tomar la response como json (.json())
    const response = await response_http.json()

    if(!response.ok){
         throw new ServerError(response.message + ' ' + response.status)
    }
    return response
}

/* 
JSON.stringify transforma un objeto a json en formato string
*/