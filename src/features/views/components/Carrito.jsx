import React from "react"
import { Box, Typography, Button, Divider } from "@mui/material"

export const Carrito = ({ carrito, agregarAlCarrito, eliminarUnidadDelCarrito, eliminarDelCarrito }) => {
  const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h3" textAlign="center" gutterBottom sx={{ fontFamily: "Georgia, serif" }}>
        Carrito de Compras
      </Typography>

      {carrito.length === 0 ? (
        <Typography textAlign="center">Tu carrito está vacío</Typography>
      ) : (
        carrito.map(producto => (
          <Box key={producto.nombre} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, backgroundColor:"#242424", color:"white", p:2, borderRadius:2 }}>
            <Typography>{producto.nombre}</Typography>
            <Typography>${(producto.precio * producto.cantidad).toLocaleString()}</Typography>
            <Typography>Cantidad: {producto.cantidad}</Typography>

            <Box>
              <Button onClick={() => eliminarUnidadDelCarrito(producto.nombre)} sx={{color:"white", backgroundColor:"red", mr:1}}>-</Button>
              <Button onClick={() => agregarAlCarrito(producto)} sx={{color:"white", backgroundColor:"green", mr:1}}>+</Button>
              <Button onClick={() => eliminarDelCarrito(producto.nombre)} sx={{color:"white", backgroundColor:"black"}}>Eliminar</Button>
            </Box>
          </Box>
        ))
      )}

      <Divider sx={{my:3}} />

      <Typography variant="h5" textAlign="right">
        Total: ${total.toLocaleString()}
      </Typography>
    </Box>
  )
}