const express = require("express");
const router = express.Router();

const orderHandler = require("../handlers/order.handler");

router.post("/orders", orderHandler.createOrderHandler);

router.get("/orders", orderHandler.getAllOrdersHandler);

router.get("/orders/:id", orderHandler.getOrderByIdHandler);

router.put("/orders/:id", orderHandler.updateOrderHandler);

router.delete("/orders/:id", orderHandler.deleteOrderHandler);

module.exports = router;