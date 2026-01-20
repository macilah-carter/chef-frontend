import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import React from 'react';
import Home from './components/home/home';
import Login from './components/login/login';
import Client from './components/client/clienthome/client';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/login' element={<Login/>} />
        <Route path='/client' element={<Client/>} />
      </Routes>
    </Router>
  );
}

export default App;
