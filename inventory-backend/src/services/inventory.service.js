const pool = require("../config/db.js");

exports.fetchInventory = async () => {
  try {
    const [rows] = await pool.query(
      `SELECT i.*, wh.name AS warehouse_name FROM inventory i
      INNER JOIN warehouses wh ON wh.id = i.warehouse_id`
    );

    return {
      status: true,
      data: rows,
    };
  } catch (error) {
    console.error("fetchInventory Service Error:", error);
    throw error;
  }
};

exports.fetchLowStockItems = async () => {
  try {
    const [rows] = await pool.query(
      `SELECT id, product_name, sku, quantity, threshold 
       FROM inventory
       WHERE quantity < threshold`
    );

    return {
      status: true,
      data: rows,
    };
  } catch (error) {
    console.error("fetchLowStockItems Service Error:", error);
    throw error;
  }
};

exports.addInventory = async (data) => {
  try {
    const { product_name, sku, quantity, threshold, warehouse_id } = data;

    // Basic validation
    if (!product_name || !sku) {
      return {
        status: false,
        message: "Product name and SKU are required",
      };
    }

    const [result] = await pool.query(
      `INSERT INTO inventory 
       (product_name, sku, quantity, threshold, warehouse_id) 
       VALUES (?, ?, ?, ?, ?)`,
      [product_name, sku, quantity ?? 0, threshold ?? 0, warehouse_id ?? null]
    );

    return {
      status: true,
      message: "Inventory added successfully",
      id: result.insertId,
    };
  } catch (error) {
    console.error("addInventory Service Error:", error);
    throw error;
  }
};

exports.updateInventory = async (id, data) => {
  try {
    const { product_name, sku, quantity, threshold, warehouse_id } = data;

    if (!id) {
      return { status: false, message: "Inventory ID is required" };
    }

    const [result] = await pool.query(
      `UPDATE inventory
       SET product_name = ?,
           sku = ?,
           quantity = ?,
           threshold = ?,
           warehouse_id = ?
       WHERE id = ?`,
      [product_name, sku, quantity, threshold, warehouse_id, id]
    );

    if (result.affectedRows === 0) {
      return { status: false, message: "Inventory not found" };
    }

    return {
      status: true,
      message: "Inventory updated successfully",
    };
  } catch (error) {
    console.error("updateInventory Service Error:", error);
    throw error;
  }
};

exports.deleteInventory = async (id) => {
  try {
    if (!id) {
      return { status: false, message: "Inventory ID is required" };
    }

    const [result] = await pool.query(`DELETE FROM inventory WHERE id = ?`, [
      id,
    ]);

    if (result.affectedRows === 0) {
      return { status: false, message: "Inventory not found" };
    }

    return {
      status: true,
      message: "Inventory deleted successfully",
    };
  } catch (error) {
    console.error("deleteInventory Service Error:", error);
    throw error;
  }
};
