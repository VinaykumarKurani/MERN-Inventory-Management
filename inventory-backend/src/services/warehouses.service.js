const pool = require("../config/db.js");

exports.fetchWarehouses = async () => {
  try {
    const [rows] = await pool.query(`SELECT * FROM warehouses`);

    return {
      status: true,
      data: rows,
    };
  } catch (error) {
    console.error("fetchWarehouses Service Error:", error);
    throw error;
  }
};

exports.getWarehouseNameById = async (warehouseId) => {
  const [rows] = await pool.query("SELECT name FROM warehouses WHERE id = ?", [
    warehouseId,
  ]);

  if (!rows.length) {
    throw new Error("Invalid warehouse selected");
  }

  return rows[0].name;
};
