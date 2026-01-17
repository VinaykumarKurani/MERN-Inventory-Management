const inventoryService = require("../services/inventory.service.js");

exports.getInventory = async (req, res) => {
  try {
    const result = await inventoryService.fetchInventory();

    return res.status(200).json({
      status: true,
      data: result.data,
    });
  } catch (error) {
    console.error("getInventory Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to fetch inventory",
    });
  }
};

exports.getLowStockAlerts = async (req, res) => {
  try {
    const result = await inventoryService.fetchLowStockItems();

    return res.status(200).json({
      status: true,
      count: result.data.length,
      data: result.data,
    });
  } catch (error) {
    console.error("getLowStockAlerts Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to fetch low stock alerts",
    });
  }
};

exports.addInventory = async (req, res) => {
  try {
    const result = await inventoryService.addInventory(req.body);

    if (!result.status) {
      return res.status(400).json({
        status: false,
        message: result.message,
      });
    }

    return res.status(201).json({
      status: true,
      message: result.message,
      id: result.id,
    });
  } catch (error) {
    console.error("addInventory Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to add inventory",
    });
  }
};

exports.updateInventory = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await inventoryService.updateInventory(id, req.body);

    if (!result.status) {
      return res.status(404).json({
        status: false,
        message: result.message,
      });
    }

    return res.status(200).json({
      status: true,
      message: result.message,
    });
  } catch (error) {
    console.error("updateInventory Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to update inventory",
    });
  }
};

exports.deleteInventory = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await inventoryService.deleteInventory(id);

    if (!result.status) {
      return res.status(404).json({
        status: false,
        message: result.message,
      });
    }

    return res.status(200).json({
      status: true,
      message: result.message,
    });
  } catch (error) {
    console.error("deleteInventory Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to delete inventory",
    });
  }
};
