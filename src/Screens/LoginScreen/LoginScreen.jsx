import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import './login.css'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import {login} from '../../servicies/authService'
import useLogin from '../../hooks/useLogin'

/* solo tiene la responsibilidad de mostrar */

const LoginScreen = () => {

const {
    form_state,
    onChangeFieldValue,
    onSubmitForm,
    loading,
    error,
    response
} = useLogin()

return (
    <div>
        <h1>Inicia sesion</h1>
        <form action="" onSubmit={onSubmitForm}>
            <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id='email' name='email' onChange={onChangeFieldValue} value={form_state.email} />
            </div>
            <div>
                <label htmlFor="password">Contraseña:</label>
                <input type="password" id='password' name='password' onChange={onChangeFieldValue} value={form_state.password} />
            </div>
            
            <div>
                <button type='submit' disabled={(loading || (response && response.ok))}>Iniciar sesión</button>
            </div>
            {
                error && <span style={{color: 'red'}}>{error.message}</span>
            }
            {
                response
                && 
                response.ok 
                && 
                <span style={{color: 'green'}}>
                    Te has logueado exitosamente!
                </span>
            }
        </form>
        <span>Aún no tiene cuenta? <Link to="/register" >Registrate</Link></span>
    </div>
  )
}

export default LoginScreen