// Este hook tiene la responsabilidad de manejar las consultas
// particularmente maneja el estado de consulta q siempre suele los mismo

import { useState } from "react"

function useRequest () {
    
    const [loading, setLoading] = useState(false)
    const [response, setResponse] = useState(null)
    const [error, setError] = useState(null)

    async function sendRequest (requestCallback){
        try{
            setLoading(true)
            setResponse(null)
            setError(null)
            const response = await requestCallback()
            setResponse(response)
            setLoading(false)
        }
        catch(error){
            if (error.status){
                setError(error)
            }
            else{
                setError(
                    {
                        message: 'Ha ocurrido una excepción'
                    }
                )
            }
        }
        finally{
            setLoading(false)
        }
    }
    return {
        loading,
        response,
        error,
        sendRequest
    }

}

export default useRequest