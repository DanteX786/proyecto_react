import React, { useState } from "react"
import { Box, TextField, Button, Typography, inputAdornmentClasses } from "@mui/material"
import { InputAdornment, IconButton } from "@mui/material"
import { Visibility, VisibilityOff } from "@mui/icons-material"
import AccountCircleIcon from "@mui/icons-material/AccountCircle"

export const Mycuenta = () => {

const [nombre, setNombre] = useState("")
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")

const [errores, setErrores] = useState({})

const [mostrarPassword, setMostrarPassword] = useState(false)

const togglePassword = () => {setMostrarPassword(!mostrarPassword)}

const validar = () => {

let nuevosErrores = {}

if (!nombre.trim()) {
nuevosErrores.nombre = "El nombre es obligatorio"
}

if (!email.trim()) {
nuevosErrores.email = "El email es obligatorio"
}
else if (!/\S+@\S+\.\S+/.test(email)){
    nuevosErrores.email = "El correo debe ser valido"
}

if (!password.trim()) {
nuevosErrores.password = "La contraseña es obligatoria"
}
setErrores(nuevosErrores)
return Object.keys(nuevosErrores).length === 0
}
const handleSubmit = (e) => {
e.preventDefault()

if (validar()) {
alert("Formulario enviado correctamente")
}
}
return (

<Box component="form" onSubmit={handleSubmit}  sx={{minHeight: "55svh",width: 450, margin: 'auto', display: "flex",

    flexDirection: "column", justifyContent: "center",gap:2, border: "2px solid #000000", boxShadow:3, p:4, borderRadius:2}}>

    <Box sx={{display:"flex", justifyContent:"center", mb:2}}><AccountCircleIcon sx={{fontSize:60, color:"#333"}}/></Box>

    <Typography variant="body1" textAlign="center" sx={{mb:2, color:"black"}}>Ingresa a tu cuenta para continuar</Typography>
  
  <Box>
    <Typography variant="h2" textAlign="center" gutterBottom  sx={{fontFamily: "Georgia, serif"}}> Iniciar sesión </Typography>

    <TextField Text label="Nombre" fullWidth margin="normal" value={nombre} onChange={(e) => setNombre(e.target.value)}
    error={!!errores.nombre} helperText={errores.nombre}/>

    <TextField label="Email" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)}
    error={!!errores.email}helperText={errores.email}/>

    <TextField label="Contraseña" type={mostrarPassword ?"text" : "password"} fullWidth margin="normal" 
    InputProps={{endAdornment: 
    (<InputAdornment position="end"> 
        <IconButton onClick={togglePassword}> 
          {mostrarPassword ? <VisibilityOff /> : <Visibility />}
        </IconButton>
      </InputAdornment>)}} value={password} onChange={(e) =>
    setPassword(e.target.value)} error={!!errores.password} helperText={errores.password}/>
    <Button type="submit" variant="contained" fullWidth sx={{backgroundColor:"black",my:2, py:1.2, fontWeight:"bold" }} > Iniciar sesión </Button>
  </Box>

</Box>
)
}