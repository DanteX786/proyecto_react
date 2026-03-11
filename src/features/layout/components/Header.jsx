import * as React from 'react'
import { NavLink } from "react-router-dom"
//MUI
import { TextField, InputAdornment, IconButton, Badge, Button, AppBar, Toolbar, Typography } from "@mui/material"
import FavoriteIcon from "@mui/icons-material/Favorite"
import SearchIcon from "@mui/icons-material/Search"
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import PersonIcon from '@mui/icons-material/Person'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'
import HomeIcon from '@mui/icons-material/Home'

export const Header = ({ favoritos = [], carrito = [] }) => {
  return (
    <AppBar position='sticky' color='inherit' sx={{ padding:'1rem', border:2, background:'black', borderColor:'white', mb:8 }}> 
      <Toolbar>
        <Typography sx={{ flexGrow: 1, fontSize: "2rem", fontWeight: "bold", fontFamily: "Roboto", color: "white", letterSpacing: 2 }}>
          DanteX'Store
        </Typography>

        <Button sx={{ color:'white' }} component={NavLink} to="/" startIcon={<HomeIcon />}>Inicio</Button>
        <Button sx={{ color:'white' }} component={NavLink} to="/Ofertas" startIcon={<LocalOfferIcon sx={{ color:'red' }} />}>Ofertas</Button>
        <Button sx={{ color:'white' }} component={NavLink} to="/Articulos" startIcon={<ShoppingBagIcon sx={{ color:'#64b5f6' }} />}>Articulos</Button>
        <Button sx={{ color:'white' }} component={NavLink} to="/Mycuenta" startIcon={<PersonIcon sx={{ color:"#cccccc" }} />}>My cuenta</Button>

        <IconButton component={NavLink} to="/MisFavoritos" sx={{ color: "white" }}>
          <Badge badgeContent={favoritos.length} color="error">
            <FavoriteIcon />
          </Badge>
        </IconButton>

        <form role="search">
          <TextField
            placeholder="Buscar productos"
            variant="outlined"
            size="small"
            sx={{ backgroundColor:"white", borderRadius:2, mx:1 }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton type="submit"><SearchIcon /></IconButton>
                </InputAdornment>
              )
            }}
          />
        </form>

        <IconButton component={NavLink} to="/Carrito" sx={{ color: "white", ml:1 }}>
          <Badge badgeContent={carrito.length} color="error">
            <ShoppingBagIcon />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}