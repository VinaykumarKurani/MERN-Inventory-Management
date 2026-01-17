const movementService = require("../services/inventoryMovements.service.js");

exports.getMovements = async (req, res) => {
  try {
    const result = await movementService.fetchMovements();

    return res.status(200).json({
      status: true,
      data: result.data
    });
  } catch (error) {
    console.error("getMovements Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to fetch inventory movements"
    });
  }
};

exports.getMovementSummary = async (req, res) => {
  try {
    const result = await movementService.fetchMovementSummary();

    return res.status(200).json({
      status: true,
      data: result.data
    });
  } catch (error) {
    console.error("getMovementSummary Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to fetch movement summary"
    });
  }
};

exports.addMovements = async (req, res) => {
  try {
    const result = await movementService.addMovements(req.body);

    if (!result.status) {
      return res.status(400).json({
        status: false,
        message: result.message
      });
    }

    return res.status(201).json({
      status: true,
      message: result.message,
      id: result.id
    });
  } catch (error) {
    console.error("addMovements Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to add inventory"
    });
  }
};

exports.updateMovements = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await movementService.updateMovements(id, req.body);

    if (!result.status) {
      return res.status(404).json({
        status: false,
        message: result.message
      });
    }

    return res.status(200).json({
      status: true,
      message: result.message
    });
  } catch (error) {
    console.error("updateMovements Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to update inventory"
    });
  }
};

exports.deleteMovements = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await movementService.deleteMovements(id);

    if (!result.status) {
      return res.status(404).json({
        status: false,
        message: result.message
      });
    }

    return res.status(200).json({
      status: true,
      message: result.message
    });
  } catch (error) {
    console.error("deleteMovements Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to delete inventory"
    });
  }
};
