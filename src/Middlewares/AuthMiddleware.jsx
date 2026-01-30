import { useContext } from "react"
import { AuthContext } from "../Context/AuthContext"
import { Navigate, Outlet } from "react-router"


/* Nos permite saber si cierto usur pued e entrar o no a una ruta */

function AuthMiddleware (){
    const {isLogged} = useContext(AuthContext)

    if(isLogged){
        return <Outlet/>
    }
    else {
        return <Navigate to = {'/login'}></Navigate>
    }
}

export default AuthMiddleware