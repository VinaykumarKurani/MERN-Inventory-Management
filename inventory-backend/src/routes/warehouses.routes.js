const express = require("express");
const router = express.Router();
const warehousesController = require("../controllers/warehouses.controller.js");

router.get("/", warehousesController.getWarehouses);

module.exports = router;
