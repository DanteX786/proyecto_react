import React from "react"
import { Box, Typography, Button, Grid, Card, IconButton } from "@mui/material"
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"

export const Articulos = ({ agregarFavorito, agregarAlCarrito }) => {

  const productos = [
    { nombre: "Mouse Gamer RGB", precio: 80000, img: "/img/razer.png" },
    { nombre: "Audifonos Corsair RGB", precio: 480000, img: "/img/audifonos.png" },
    { nombre: "Alfombrilla de cristal GPX", precio: 160000, img: "/img/cristal.png" },
    { nombre: "Teclado mecanico Corsair", precio: 199900, img: "/img/teclado.png" },
  ]

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h1" textAlign="center" gutterBottom sx={{ fontFamily: "Georgia, serif" }}>
        Artículos
      </Typography>

      <Grid container spacing={3} justifyContent={'center'}>
        {productos.map((producto, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ p: 2, textAlign: "center", height: 380, backgroundColor:"#242424"}}>
              <Box sx={{ height: 220, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#c2c2c2", borderRadius: 2, mb: 2 }}>
                <img src={producto.img} alt={producto.nombre} style={{ height:'160px', width: "160px", objectFit:'contain'}}/>
              </Box>

              <Typography variant="h6" color="white">{producto.nombre}</Typography>
              <Typography color="white">$ {producto.precio.toLocaleString()}</Typography>

              <Button 
                variant="contained" 
                fullWidth 
                startIcon={<AddShoppingCartIcon />} 
                sx={{ backgroundColor:"black", mt:2 }} 
                onClick={() => agregarAlCarrito(producto)}
              >
                Agregar al carrito
              </Button>

              <Box sx={{ display:"flex", justifyContent:"center", gap:1, mt:1, mb:2 }}>
                <IconButton color="error" onClick={() => agregarFavorito(producto)}>
                  <FavoriteBorderIcon />
                </IconButton>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}