import React from "react"
import { Box, Typography, Grid } from "@mui/material"
import InstagramIcon from "@mui/icons-material/Instagram"
import FacebookIcon from "@mui/icons-material/Facebook"
import TwitterIcon from "@mui/icons-material/Twitter"
import { IconButton } from "@mui/material"
import GitHubIcon from '@mui/icons-material/GitHub';

export const Footer = () => {
  return (

    <Box sx={{ backgroundColor: "Black", color: "white", padding: 4, mt: 8 }}>

      <Grid container spacing={4}>

        <Grid item xs={12} md={3}>
          <Typography variant="h6">Camilo's Store</Typography>
          <Typography variant="body2">
            Tu tienda de tecnología y accesorios gamer.
          </Typography>
        </Grid>

        <Grid item xs={12} md={3}>
          <Typography variant="h6">Enlaces</Typography>
          <Typography variant="body2">Inicio</Typography>
          <Typography variant="body2">Artículos</Typography>
          <Typography variant="body2">Ofertas</Typography>
          <Typography variant="body2">Mi cuenta</Typography>
        </Grid>

        <Grid item xs={12} md={3}>
          <Typography variant="h6">Ayuda</Typography>
          <Typography variant="body2">Contacto</Typography>
          <Typography variant="body2">Preguntas frecuentes</Typography>
          <Typography variant="body2">Envíos</Typography>
          <Typography variant="body2">Devoluciones</Typography>
        </Grid>

     <Grid item xs={12} md={3}>
  <Typography variant="h6">Redes</Typography>

  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
    <InstagramIcon fontSize="small" />
    <Typography variant="body2"> DanteX_786</Typography>
    
  </Box>

  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
    <FacebookIcon fontSize="small" />
    <Typography variant="body2"> DanteX786</Typography>
  </Box>

  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
    <TwitterIcon fontSize="small" />
    <Typography variant="body2"> DanteX</Typography>
  </Box>

 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
    <GitHubIcon fontSize="small" />
    <Typography variant="body2">https://github.com/DanteX786/pagina_compras.git</Typography>
  </Box>

</Grid>

      </Grid>
      <Box sx={{ textAlign: "center", marginTop: 4 }}>
        <Typography variant="body2">
          © 2026 DanteX's Store
        </Typography>
      </Box>

    </Box>
  )
}