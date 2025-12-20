const express = require("express");
const router = express.Router();

const productsRouter = require("./product.router");


//Creacion del endpoint:
// siempre va a ser /api/products porque yo en mi app.js le indiqué el metodo .use (app.use("/api", routes)), de esta forma todo queda luego de "http://localhost:xxxx/api/..."

//Products:
router.use("/products", productsRouter);

module.exports = router;
