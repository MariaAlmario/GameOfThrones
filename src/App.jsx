import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Detalle from './Detalle';
import Home from './Home';
import Informativa from './Informativa';
import Favoritos from './Favoritos';
import Original from './Original';
import { AppProvider } from "./Contexto/contexto";
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <AppProvider>
      <Router>
        {/* Menú de navegación */}
        <nav className="c-menu">
          <Link to="/home">Home</Link>
          <Link to="/informativa">Informativa</Link>
          <Link to="/original">Original</Link>
          <Link to="/favoritos">Favoritos</Link>
          <Link to="/detalle">Detalle</Link>
        </nav>

        {/* Rutas */}
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/informativa" element={<Informativa />} />
          <Route path="/original" element={<Original />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="/detalle" element={<Detalle />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
