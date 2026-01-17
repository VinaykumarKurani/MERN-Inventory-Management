const express = require("express");
const cors = require("cors");
const inventoryRoutes = require("./routes/inventory.routes.js");
const inventoryMovementsRoutes = require("./routes/inventoryMovements.routes.js");
const usersRoutes = require("./routes/users.routes.js");
const warehousesRoutes = require("./routes/warehouses.routes.js");
const authRoutes = require("./routes/auth.routes.js");
const auth = require("./middlewares/auth.middleware.js");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/inventory", auth, inventoryRoutes);
app.use("/api/inventory/movements", auth, inventoryMovementsRoutes);
app.use("/api/users", auth, usersRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/warehouses", auth, warehousesRoutes);

module.exports = app;
