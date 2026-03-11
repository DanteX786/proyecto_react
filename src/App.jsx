import { useState } from "react"
import { HashRouter, Routes, Route } from "react-router-dom"

// Layout
import { Header } from "./features/layout/components/Header"
import { Footer } from "./features/layout/components/Footer"
import { Content } from "./features/layout/components/Content"

// Auth
import { Articulos } from "./features/auth/components/Articulos"
import { MisFavoritos } from "./features/auth/components/MisFavoritos"
import { Mycuenta } from "./features/auth/components/Mycuenta"

// Views
import { Ofertas } from "./features/views/components/Ofertas"
import { Carrito } from "./features/views/components/Carrito"

function App() {
  const [favoritos, setFavoritos] = useState([]);
  const [carrito, setCarrito] = useState([]);

  // Favoritos
  const agregarFavorito = (producto) => {
    setFavoritos(prev => {
      if (prev.some(p => p.nombre === producto.nombre)) return prev
      return [...prev, producto]
    })
  }

  const eliminarFavorito = (nombre) => {
    setFavoritos(prev => prev.filter(p => p.nombre !== nombre))
  }

  // Carrito
  const agregarAlCarrito = (producto) => {
    setCarrito(prev => {
      const existe = prev.find(p => p.nombre === producto.nombre);
      if (existe) {
        return prev.map(p => 
          p.nombre === producto.nombre ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      } else {
        return [...prev, { ...producto, cantidad: 1 }];
      }
    });
  };

  const eliminarUnidadDelCarrito = (nombre) => {
    setCarrito(prev =>
      prev
        .map(p => p.nombre === nombre ? { ...p, cantidad: p.cantidad - 1 } : p)
        .filter(p => p.cantidad > 0)
    );
  };

  const eliminarDelCarrito = (nombre) => {
    setCarrito(prev => prev.filter(p => p.nombre !== nombre));
  };

  return (
    <HashRouter>
      <Header favoritos={favoritos} carrito={carrito} />

      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/Articulos" element={<Articulos agregarFavorito={agregarFavorito} agregarAlCarrito={agregarAlCarrito} />} />
        <Route path="/MisFavoritos" element={<MisFavoritos favoritos={favoritos} eliminarFavorito={eliminarFavorito} />} />
        <Route path="/Ofertas" element={<Ofertas />} />
        <Route path="/Carrito" element={
        <Carrito carrito={carrito} agregarAlCarrito={agregarAlCarrito} eliminarUnidadDelCarrito={eliminarUnidadDelCarrito} eliminarDelCarrito={eliminarDelCarrito} />} />
        <Route path="/Mycuenta" element={<Mycuenta />} />
      </Routes>

      <Footer />
    </HashRouter>
  )
}

export default App