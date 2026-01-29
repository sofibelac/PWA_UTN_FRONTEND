import { useNavigate } from "react-router"
import useRequest from "./useRequest"
import { login } from "../servicies/authService"
import useForm from "./useForm"
import { useContext, useEffect } from "react"
import { AUTH_TOKEN_KEY, AuthContext } from "../context/AuthContext"

/* responsabilidad -> logica del login */

function useLogin (){

    const navigate = useNavigate()
    const {saveSession, isLoggeed, session} = useContext(AuthContext)

    console.log({isLoggeed, session})

    const initialLoginForm = {
        email: '',
        password: '',
    }
    
    const {response, error, loading, sendRequest} = useRequest()

    function logearse (){
        sendRequest (
            ()=>{
                return login(form_state.email, form_state.password)
            }
        )
    }

    const {onChangeFieldValue, onSubmitForm, form_state} = useForm({initial_form_fields: initialLoginForm, onSubmit: logearse})

    /* 
    Se ejecuta cada vez que cambie la response,
    checkea si la response esta ok y si todo esta bien guarda
    en el localstorage eel auth_token
    */
    useEffect(
        () => {
            if (response && response.ok){
                /* el locastoage es una tabla clave-valor q se gaurda
                en el navegador y permite guardar valores aunque
                la pagina se recargue
                Solo permite guardar strings
                */
                saveSession(response.data.auth_token)
                navigate('/home')
            }
        },
        [response]
    )

    return {
        form_state,
        onChangeFieldValue,
        onSubmitForm,
        loading,
        error,
        response
    }
}

export default useLogin