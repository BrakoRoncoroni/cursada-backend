const express = require("express");
const router = express.Router();

const products =[
    {id: "1", name: "Producto 1", price: 100},
    {id: "2", name: "Producto 2", price: 200},
    {id: "3", name: "Producto 3", price: 300},
];

router.get("/", (req,res)=>{
    res.json(products);
});

router.get("/:id", (req, res)=>{
  try {
    const {id} = req.params;
    const product = products.find((p) => p.id === id);
    res.status(200).json(product)
  } catch (error) {
    res.status(500).json({status: false, error: "Error al obtener usuarios"});
  }});

module.exports = router;