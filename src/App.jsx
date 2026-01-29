import React from 'react'
import { Route } from 'react-router'
import { Routes } from 'react-router'
import LoginScreen from './Screens/LoginScreen/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen/RegisterScreen'
import AuthContextProvider from './context/AuthContext'
import AuthMiddleware from './Middlewares/AuthMiddleware'

function App() {

  return (
    <AuthContextProvider>
      <Routes>
        <Route path='/' element={<LoginScreen />}></Route>
        <Route path='/register' element={<RegisterScreen />}></Route>
        <Route path='/login' element={<LoginScreen />}></Route>
        <Route element={<AuthMiddleware/>}>
          <Route path='/home'element={<h1>Home</h1>}></Route>
        </Route>
      </Routes>
    </AuthContextProvider>
  )
}

export default App
