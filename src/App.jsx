import { BrowserRouter, Routes, Route } from 'react-router';
import './App.css';
import { useEffect } from 'react';
import instituicoes from './datasets/instituicoes.json';

import Home from './views/Home';
import InstituicaoEnsino from './views/InstituicaoEnsino';
import MainLayout from './layouts/MainLayout';

function App() {

  useEffect(() => {
  if (!localStorage.getItem('instituicoes')) {
    localStorage.setItem(
      'instituicoes',
      JSON.stringify(instituicoes)
    );

    console.log('Dataset salvo no LocalStorage');
  }
}, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route
            path="/instituicaoensino"
            element={<InstituicaoEnsino />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;