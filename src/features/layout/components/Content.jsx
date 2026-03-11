import React from "react"
import { NavLink } from "react-router-dom"
import { Box, Typography, Button, Grid, Card, CardContent } from "@mui/material"
import { BackHand } from "@mui/icons-material"

export const Content = () => {

return (

<Box sx={{p:4}}>
  <Box sx={{textAlign:"center", mb:8}}>
  <Typography variant="h2" sx={{fontFamily:"Georgia, serif"}} gutterBottom>Bienvenido a DanteX's Store</Typography>
  <Typography variant="h6" color="text.secondary" sx={{mb:3}}>Los mejores accesorios tecnológicos</Typography>
</Box>


<Typography variant="h4" textAlign="center" sx={{mb:4}}>Productos</Typography>

<Grid container spacing={3} justifyContent="center">
  {["Mouse Gamer", "Teclado Mecánico", "Audífonos Gaming", "Mousepad de Cristal" ].map((producto)=>(
    <Grid item xs={12} sm={6} md={3} key={producto}>
      <Card sx={{ p:3, textAlign:"center", transition:"0.3s", "&:hover":{ transform:"scale(1.05)", boxShadow:6 } }}>
        <CardContent> <Typography variant="h6">{producto}</Typography> </CardContent>
      </Card>
  </Grid>
  ))}

</Grid>

<Box sx={{mt:8}}>

  <Typography variant="h4" textAlign="center" sx={{mb:4}}>¿Por qué comprar con nosotros?</Typography>

  <Grid container spacing={3} justifyContent="center">
    {[ "Envíos rápidos", "Pagos seguros", "Garantía en productos", "Soporte 24/7" ].map((item)=>(
      <Grid item xs={12} md={3} key={item}>
      <Card sx={{p:3, textAlign:"center"}}><Typography variant="h6">{item}</Typography></Card>
      </Grid>
    ))}
  </Grid>

</Box>

<Box sx={{textAlign:"center", mt:8}}>

<Typography variant="h5" sx={{mb:2}}> Explora todos nuestros productos </Typography>

<Button sx={{backgroundColor:"black"}} variant="contained" size="large" component={NavLink} to="/Articulos" > Ver catálogo </Button>

</Box>
</Box>

)
}