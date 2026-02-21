import React from 'react'
import { BrowserRouter,Routes, Route } from 'react-router';
import Home from './Pages/home';
import Login from './Pages/login';

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
