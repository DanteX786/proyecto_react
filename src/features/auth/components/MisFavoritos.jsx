import React from "react"
import { Box, Grid, Card, Typography, IconButton } from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"

export const MisFavoritos = ({ favoritos, eliminarFavorito }) => {
  return (
    <Box sx={{ p:3 }}>
      <Typography variant="h3" textAlign="center" gutterBottom>
        Mis Favoritos
      </Typography>

      {favoritos.length === 0 ? (
        <Typography textAlign="center">No tienes productos favoritos</Typography>
      ) : (
        <Grid container spacing={3} justifyContent="center">
          {favoritos.map((producto, index) => (
            <Grid item key={index} xs={12} sm={6} md={3}>
              <Card sx={{ p:2, textAlign:"center" }}>
                <img src={producto.img} width="120" alt={producto.nombre} />
                <Typography variant="h6">{producto.nombre}</Typography>
                <Typography>$ {producto.precio.toLocaleString()}</Typography>

                <IconButton color="error" onClick={() => eliminarFavorito(producto.nombre)}>
                  <DeleteIcon />
                </IconButton>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  )
}