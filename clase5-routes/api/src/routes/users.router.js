const express = require('express');
const router = express.Router()
const { v4: uuidv4 } = require('uuid');

const users = [
  { id: uuidv4(), nombre: 'Juan Perez', email: 'juan.perez@example.com' },
  { id: uuidv4(), nombre: 'Maria Gomez', email: 'maria.gomez@example.com' },
  { id: uuidv4(), nombre: 'Carlos Sanchez', email: 'carlos.sanchez@example.com'},
  { id: uuidv4(), nombre: 'Ana Martinez', email: 'ana.martinez@example.com'},
  { id: uuidv4(), nombre: 'Luis Rodriguez', email: 'luis.rodriguez@example.com'},
  { id: uuidv4(), nombre: 'Sofia Lopez', email: 'sofia.lopez@example.com'},
  { id: uuidv4(), nombre: 'Diego Fernandez', email: 'diego.fernandez@example.com'}
];

//Ruta para usuarios
router.get("/", (req, res) =>{
  try {
    res.status(200).json(users)
    console.log("Estos son los usuarios registrados: ", users)
  } catch (error) {
    res.status(500).json({ message: "Error al obtener los usuarios" })
  } 
})

router.get("/:id", (req, res) => {
  try {
    const {id} = req.params;
    const user = users.find((u) => u.id === id);
    res.status(200).json(user)
  } catch (error) {
    res.status(500).json({status: false, error: "Error al obtener usuarios"});
  }});

  module.exports = router;
  