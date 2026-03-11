import React, { useState, useEffect, useRef, useReducer, createContext } from "react"
import { Box, Typography, Button, Card, Grid, TextField } from "@mui/material"
import WifiIcon from "@mui/icons-material/Wifi"
import WifiOffIcon from "@mui/icons-material/WifiOff"

/* context carrito */
const CarritoContext = createContext()

/* reducer */
const reducer = (state, action) => {
switch (action.type) {
case "sumar":
    return { ofertas: state.ofertas + 1 }
case "restar":
    return { ofertas: state.ofertas - 1 }
default:
    return state
}
}

export const Ofertas = () => {

/* estado online */
const [isOnline, setIsOnline] = useState(navigator.onLine)

useEffect(() => {

function handleOnline() {
setIsOnline(true)
}

function handleOffline() {
setIsOnline(false)
}

window.addEventListener("online", handleOnline)
window.addEventListener("offline", handleOffline)

return () => {
window.removeEventListener("online", handleOnline)
window.removeEventListener("offline", handleOffline)
}

}, [])

/* carrito */
const [carrito, setCarrito] = useState(0)

/* descuento */
const [precio, setPrecio] = useState(80000)
const [descuento, setDescuento] = useState(false)

const toggleDescuento = () => {
if (descuento) {
setPrecio(80000)
setDescuento(false)
} else {
setPrecio(60000)
setDescuento(true)
}
}

/* reloj */
const [hora, setHora] = useState(
new Date().toLocaleTimeString("es-CO", { hour12: true })
)

useEffect(() => {
const intervalo = setInterval(() => {
setHora(new Date().toLocaleTimeString("es-CO", { hour12: true }))
}, 1000)

return () => clearInterval(intervalo)

}, [])

/* ref */
const inputRef = useRef(null)

const enfocarInput = () => {
inputRef.current.focus()
}

/* reducer */
const [state, dispatch] = useReducer(reducer, { ofertas: 1 })

return (
<CarritoContext.Provider value={{ carrito, setCarrito }}>

<Box sx={{ p: 3 }}>

<Typography variant="h1" textAlign="center" gutterBottom  sx={{fontFamily: "Georgia, serif"}}> "Ofertas" </Typography>

{/* estado de conexión */}
<Typography
sx={{mb: 2, color: isOnline ? "limegreen" : "red", p: 2, backgroundColor:"#242424", display: "inline-flex",  alignItems: "center",gap: 1,}}>
{isOnline ? <WifiIcon /> : <WifiOffIcon />}
{isOnline ? "En línea" : "Sin conexión"}
</Typography>


<Grid container spacing={3} justifyContent="center">

{/* descuento */}
<Grid item xs={12} md={4}>
<Card sx={{ p: 2, backgroundColor:"#242424" }}>
<Typography variant="h6" color="white">
Oferta Mouse Gamer
</Typography>

<Typography
sx={{ textDecoration: descuento ? "line-through" : "none" }}
color="white"
>
$80.000
</Typography>

{descuento && (
<Typography color="error">
${precio}
</Typography>
)}

<Button
sx={{ mt: 2, backgroundColor: "white", color: "black" }}
onClick={toggleDescuento}
>
{descuento ? "Quitar descuento" : "Aplicar descuento"}
</Button>

</Card>
</Grid>

{/* contador */}
<Grid item xs={12} md={4}>
<Card sx={{ p: 2, backgroundColor:"#242424" }}>
<Typography variant="h6" color="white">
Ofertas activas
</Typography>

<Typography variant="h4" color="white">
{state.ofertas}
</Typography>

<Box sx={{ display: "flex", gap: 2, mt: 2 }}>
<Button
sx={{ backgroundColor: "white", color: "black", flex: 1 }}
onClick={() => dispatch({ type: "sumar" })}
>
+
</Button>

<Button
sx={{ backgroundColor: "white", color: "black", flex: 1 }}
onClick={() => dispatch({ type: "restar" })}
>
-
</Button>
</Box>

</Card>
</Grid>

{/* buscador */}
<Grid item xs={12} md={4}>
<Card sx={{ p: 2, backgroundColor:"#242424" }}>
<Typography variant="h6" color="white">
Buscar ofertas
</Typography>

<TextField
inputRef={inputRef}
label="Buscar producto"
fullWidth
sx={{
mt: 1,
backgroundColor: "white",
borderRadius: 1,
"& .MuiInputBase-input": { color: "black" },
"& .MuiInputLabel-root": { color: "gray" }
}}
/>

<Button
sx={{ mt: 2, backgroundColor: "white", color: "black" }}
onClick={enfocarInput}
>
Enfocar buscador
</Button>

</Card>
</Grid>

{/* carrito */}
<Grid item xs={12} md={4}>
<Card sx={{ p: 2, backgroundColor:"#242424" }}>
<Typography variant="h6" color="white">
Carrito de compras
</Typography>

<Typography variant="h4" color="white">
{carrito} productos
</Typography>

<Button
sx={{ mt: 2, mr: 1, backgroundColor: "white", color: "black" }}
onClick={() => setCarrito(carrito + 1)}
>
Agregar producto
</Button>

<Button
sx={{ mt: 2, backgroundColor: "white", color: "black" }}
onClick={() => carrito > 0 && setCarrito(carrito - 1)}
>
Quitar producto
</Button>

</Card>
</Grid>

{/* reloj */}
<Grid item xs={12} md={4}>
<Card
sx={{
p: 2,
display: "flex",
justifyContent: "flex-end",
alignItems: "flex-end",
backgroundColor: "#242424"
}}
>
<Typography variant="h5" color="white">
{hora}
</Typography>
</Card>
</Grid>

</Grid>
</Box>
</CarritoContext.Provider>
)
}