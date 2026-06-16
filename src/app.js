const express=require("express")
const userRoutes=require("./router/user.routes")
const productRoutes = require("./router/product.routes");
const orderRoutes = require("./router/order.routes");
const app=express()
app.use(express.json())
app.use("/users",userRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
module.exports=app;