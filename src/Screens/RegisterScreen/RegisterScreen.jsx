import React from 'react'
import { Link } from 'react-router'
import './register.css'
import useRegister from '../../hooks/useRegister'

const RegisterScreen = () => {

    const {form_state, onChangeFieldValue, onSubmitForm, loading, response, error} = useRegister
    
  return (
    <div>
        <h1>Registrate</h1>
        <form onSubmit={onSubmitForm}>
            <div>
                <label htmlFor="username">Nombre de usuario:</label>
                <input 
                    type="text" 
                    id='username' 
                    name='username' 
                    value={form_state.username} 
                    onChange={onChangeFieldValue} 
                />
            </div>
            
            <div>
                <label htmlFor="password">Contraseña:</label>
                <input 
                    type="password" 
                    id='password' 
                    name='password' 
                    value={form_state.password} 
                    onChange={onChangeFieldValue} 
                />
            </div>

            <div>
                <label htmlFor="email">Email:</label>
                <input 
                    type="email" 
                    id='email' 
                    name='email' 
                    value={form_state.value} 
                    onChange={onChangeFieldValue} 
                />
            </div>

            <div>
                <button type='submit' disabled={loading}>Registrarse</button>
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
                    Usuario registrado exitosamente. Te enviaremos un mail con instrucciones!
                </span>
            }
        </form>

        <span>Ya tienes una cuenta? <Link to="/login" >Iniciar sesión</Link></span>
    </div>
  )
}

export default RegisterScreen