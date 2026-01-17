const pool = require("../config/db.js");
const warehouseService = require("../services/warehouses.service.js");
exports.fetchMovements = async () => {
  try {
    const [rows] = await pool.query(
      `SELECT 
         im.*, 
         i.product_name, 
         i.sku 
       FROM inventory_movements im
       JOIN inventory i ON im.inventory_id = i.id
       ORDER BY im.created_at DESC
       LIMIT 50`
    );

    return {
      status: true,
      data: rows,
    };
  } catch (error) {
    console.error("fetchMovements Service Error:", error);
    throw error;
  }
};

exports.fetchMovementSummary = async () => {
  try {
    const [rows] = await pool.query(
      `SELECT 
         movement_type, 
         SUM(quantity) AS total_quantity 
       FROM inventory_movements 
       GROUP BY movement_type`
    );

    return {
      status: true,
      data: rows,
    };
  } catch (error) {
    console.error("fetchMovementSummary Service Error:", error);
    throw error;
  }
};

exports.addMovements = async (data) => {
  try {
    const {
      inventory_id,
      movement_type,
      quantity,
      from_location,
      to_location,
      from_warehouse_id,
      to_warehouse_id,
    } = data;

    // Basic validation
    if (!inventory_id || !movement_type) {
      return {
        status: false,
        message: "Inventory and Movement Type are required",
      };
    }

    let finalFromLocation = null;
    let finalToLocation = null;

    if (movement_type === "IN") {
      finalFromLocation = from_location; // typed
      finalToLocation = await warehouseService.getWarehouseNameById(
        to_warehouse_id
      );
    }

    if (movement_type === "OUT") {
      finalFromLocation = await warehouseService.getWarehouseNameById(
        from_warehouse_id
      );
      finalToLocation = to_location; // typed
    }

    if (movement_type === "TRANSFER") {
      finalFromLocation = await warehouseService.getWarehouseNameById(
        from_warehouse_id
      );
      finalToLocation = await warehouseService.getWarehouseNameById(
        to_warehouse_id
      );
    }

    const [result] = await pool.query(
      `CALL USP_AddInventoryMovement(?, ?, ?, ?, ?, ?)`,
      [
        inventory_id,
        movement_type,
        quantity ?? 0,
        finalFromLocation ?? null,
        finalToLocation ?? null,
        to_warehouse_id ?? null,
      ]
    );

    return {
      status: true,
      message: "Inventory movement added successfully",
      id: result.insertId,
    };
  } catch (error) {
    console.error("addMovements Service Error:", error);
    throw error;
  }
};

exports.updateMovements = async (id, data) => {
  try {
    const {
      inventory_id,
      movement_type,
      quantity,
      from_location,
      to_location,
      from_warehouse_id,
      to_warehouse_id,
    } = data;

    if (!id) {
      return { status: false, message: "Inventory movement ID is required" };
    }

    let finalFromLocation = null;
    let finalToLocation = null;

    if (movement_type === "IN") {
      finalFromLocation = from_location; // typed
      finalToLocation = await warehouseService.getWarehouseNameById(
        to_warehouse_id
      );
    }

    if (movement_type === "OUT") {
      finalFromLocation = await warehouseService.getWarehouseNameById(
        from_warehouse_id
      );
      finalToLocation = to_location; // typed
    }

    if (movement_type === "TRANSFER") {
      finalFromLocation = await warehouseService.getWarehouseNameById(
        from_warehouse_id
      );
      finalToLocation = await warehouseService.getWarehouseNameById(
        to_warehouse_id
      );
    }

    const [result] = await pool.query(
      `CALL USP_UpdateInventoryMovement(?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        inventory_id,
        movement_type,
        quantity,
        finalFromLocation,
        finalToLocation,
        to_warehouse_id,
      ]
    );

    return {
      status: true,
      message: "Inventory movement updated successfully",
    };
  } catch (error) {
    console.error("updateMovements Service Error:", error);
    throw error;
  }
};

exports.deleteMovements = async (id) => {
  try {
    if (!id) {
      return { status: false, message: "Inventory movement ID is required" };
    }

    const [result] = await pool.query(
      `DELETE FROM inventory_movements WHERE id = ?`,
      [id]
    );

    if (result.affectedRows === 0) {
      return { status: false, message: "Inventory movement not found" };
    }

    return {
      status: true,
      message: "Inventory movement deleted successfully",
    };
  } catch (error) {
    console.error("deleteMovements Service Error:", error);
    throw error;
  }
};
