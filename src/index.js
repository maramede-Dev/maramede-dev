import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Aprops from './pages/Apropos';
import Header from './components/Header';
import Error from './components/Error';
import Portfolio from './pages/Portfolio/idex';
import ContactezNous from './pages/ContactezNous';
import Footer from './components/Footer';
import GlobalStyle from './utils/style/GlobalStyle';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
    <GlobalStyle/>
    <Header />
    <Routes>
      <Route path='/' element={ <Home />} />
      <Route path='/Apropos' element={ <Aprops />} />
      <Route path='/Portfolio' element={<Portfolio/>}/>
      <Route path='/ContactezNous' element={<ContactezNous/>}/>
      <Route path='*' element={<Error />}/>
    </Routes>
    <Footer />

   </Router>
  </React.StrictMode>
);

/**
 * 
 */