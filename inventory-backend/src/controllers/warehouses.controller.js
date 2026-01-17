const warehousesService = require("../services/warehouses.service.js");

exports.getWarehouses = async (req, res) => {
  try {
    const result = await warehousesService.fetchWarehouses();

    return res.status(200).json({
      status: true,
      data: result.data,
    });
  } catch (error) {
    console.error("getwarehouses Controller Error:", error);
    return res.status(500).json({
      status: false,
      message: "Failed to fetch warehouses",
    });
  }
};
