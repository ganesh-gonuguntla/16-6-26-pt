const express = require("express");
const router = express.Router();

const userHandler = require("../handlers/user.handler");

router.post("/", userHandler.createUserHandler);
router.get("/", userHandler.getAllUsersHandler);
router.get("/:id", userHandler.getUserByIdHandler);
router.put("/:id", userHandler.updateUserHandler);
router.delete("/:id", userHandler.deleteUserHandler);
module.exports = router;
