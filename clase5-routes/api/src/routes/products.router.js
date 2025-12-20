const express = require("express");
const router = express.Router()
const { v4: uuidv4 } = require('uuid');

const tablas = [
  { id: uuidv4(), nombre: 'Longboard Azul', precio: 250 },
  { id: uuidv4(), nombre: 'Funboard Rojo', precio: 300 },
  { id: uuidv4(), nombre: 'Shortboard Amarillo', precio: 350 }, 
  { id: uuidv4(), nombre: 'Longboard Verde', precio: 400 },
  { id: uuidv4(), nombre: 'Longboard Negra', precio: 450 },
  { id: uuidv4(), nombre: 'Shortboard Blanca', precio: 500 },
  { id: uuidv4(), nombre: 'Funboard Naranja', precio: 550 },
  { id: uuidv4(), nombre: 'SUPboard Rosa', precio: 600 }
]                                     

//Ruta para tablas
router.get("/", (req, res) =>{
  try {
    res.status(200).json(tablas)
    console.log("Estas son los productos disponibles: ", tablas)
  } catch (error) {
    res.status(500).json({ message: "Error al obtener las tablas" })
  }
})
//Aca dejo de usar "/api/tablas" porque estoy generando ese middleware al pasarle al "routes/index" el comando router.use sumado al "app.js" con el comando ("/api", routes);
//eso crea automaticamente:
//                 Raiz  ---------------   localhost:3030
//          app.use("/api", ...) -------   localhost:3030/api
//          router.use('/tablas', productsRoutes);-----   localhost:3030/api/tablas
//          router.use('/tablas', productsRoutes);-----   localhost:3030/api/tablas/:id

router.get("/:id", (req, res) => {
  try {
    const {id} = req.params;
    const tabla = tablas.find((t) => t.id === id);
    res.status(200).json(tabla)
  } catch (error) {
    res.status(500).json({status: false, error: "Error al obtener productos"});
  }});

  module.exports = router;
