const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const orderCollection = () => {
  return getDB().collection("orders");
};

const createOrder = async (data) => {
  return await orderCollection().insertOne(data);
};

const getAllOrders = async () => {
  return await orderCollection().find().toArray();
};

const getOrderById = async (id) => {
  return await orderCollection().findOne({
    _id: new ObjectId(id),
  });
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
};