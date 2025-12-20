const express = require("express");
const router = express.Router();

const productsRoutes = require('./products.router');
const usersRoutes = require('./users.router');
const cartRouter = require('./carts.router');


router.use('/tablas', productsRoutes);
router.use('/users', usersRoutes);
// router.use('/carts', cartRouter);

module.exports = router;
