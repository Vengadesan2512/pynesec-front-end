import { useState } from 'react'
import './App.css'
import LoginPage from './Pages/LoginPage'
import {Route,Routes} from "react-router-dom"
import Home from './Pages/Home'

function App() {

  return (
  <>

 <Routes>
  <Route path='/login' element={<LoginPage/>}/>
  <Route path='/home' element={<Home/>}/>
 </Routes>
  </>
  )
}

export default App
