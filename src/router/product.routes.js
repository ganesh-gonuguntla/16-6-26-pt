const express = require("express");
const router = express.Router();

const productHandler = require("../handlers/product.handler");

router.post("/products", productHandler.createProductHandler);

router.get("/products", productHandler.getAllProductsHandler);

router.get("/products/:id", productHandler.getProductByIdHandler);

router.put("/products/:id", productHandler.updateProductHandler);

router.delete("/products/:id", productHandler.deleteProductHandler);

module.exports = router;