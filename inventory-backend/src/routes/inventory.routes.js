const express = require("express");
const router = express.Router();
const inventoryController = require("../controllers/inventory.controller.js");

router.get("/", inventoryController.getInventory);
router.get("/alerts", inventoryController.getLowStockAlerts);
router.post("/", inventoryController.addInventory);
router.put("/:id", inventoryController.updateInventory);
router.delete("/:id", inventoryController.deleteInventory);

module.exports = router;
