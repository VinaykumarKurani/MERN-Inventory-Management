const express = require("express");
const router = express.Router();
const movementsController = require("../controllers/inventoryMovements.controller.js");

router.get("/", movementsController.getMovements);
router.get("/summary", movementsController.getMovementSummary);
router.post("/", movementsController.addMovements);
router.put("/:id", movementsController.updateMovements);
router.delete("/:id", movementsController.deleteMovements);
module.exports = router;
