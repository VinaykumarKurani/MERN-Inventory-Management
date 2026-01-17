import { useEffect, useState } from "react";
import api from "../services/api";
import SummaryCard from "../components/dashboard/SummaryCard.jsx";
import MovementSummaryChart from "../components/dashboard/MovementSummaryChart.jsx";
import RecentMovementsTable from "../components/dashboard/RecentMovementsTable.jsx";
import {
  CubeIcon,
  ChartBarIcon,
  ArrowsRightLeftIcon,
} from "@heroicons/react/24/outline";
import { inventoryMock } from "../mock/inventory.mock";
import { movementsMock } from "../mock/movements.mock";
import { movementSummaryMock } from "../mock/movementSummary.mock";

const Dashboard = () => {
  const [inventory, setInventory] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [movementSummary, setMovementSummary] = useState([]);
  const [movements, setMovements] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const inventoryRes = await api.get("/inventory");
      const alertRes = await api.get("/inventory/alerts");
      const summaryRes = await api.get("/inventory/movements/summary");
      const movementsRes = await api.get("/inventory/movements");

      setInventory(inventoryRes.data.data || []);
      setLowStock(alertRes.data.data || []);
      setMovementSummary(summaryRes.data.data || []);
      setMovements(movementsRes.data.data || []);
    } catch (error) {
      console.warn("API unavailable, using mock data");

      setInventory(inventoryMock);
      setMovementSummary(movementSummaryMock);
      setMovements(movementsMock);
    } finally {
      setLoading(false);
    }
  };

  const totalProducts = inventory.length;
  const totalStock = inventory?.reduce(
    (sum, item) => sum + (item.quantity || 0),
    0
  );
  const outOfStock = inventory.filter((i) => i.quantity === 0).length;
  const totalLocations = new Set(inventory.map((i) => i.warehouse_id)).size;
  const itemWiseStock = Object.values(
    inventory.reduce((acc, item) => {
      if (!acc[item.sku]) {
        acc[item.sku] = {
          product_name: item.product_name,
          sku: item.sku,
          quantity: 0,
        };
      }
      acc[item.sku].quantity += item.quantity || 0;
      return acc;
    }, {})
  );
  const warehouseWiseStock = Object.values(
    inventory.reduce((acc, item) => {
      const key = item.warehouse_id;

      if (!acc[key]) {
        acc[key] = {
          warehouse_id: key,
          warehouse_name: item.warehouse_name,
          totalItems: 0,
          totalQty: 0,
        };
      }

      acc[key].totalItems += 1;
      acc[key].totalQty += item.quantity || 0;

      return acc;
    }, {})
  );

  return (
    <div className="min-h-screen bg-slate-100 space-y-8 p-6">
      <h2 className="text-2xl font-semibold mb-6">Inventory Dashboard</h2>
      <div className="flex items-center gap-2 mb-4">
        <CubeIcon className="w-5 h-5 text-slate-600" />
        <h2 className="text-lg font-semibold text-slate-700">
          Inventory Overview
        </h2>
      </div>
      <div className="animate-fade-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Products"
          value={totalProducts}
          variant="blue"
          type="products"
        />

        <SummaryCard
          title="Total Stock"
          value={totalStock}
          variant="green"
          type="stock"
        />

        <SummaryCard
          title="Low Stock Items"
          value={lowStock.length}
          variant="amber"
          type="low"
        />

        <SummaryCard
          title="Out of Stock"
          value={outOfStock}
          variant="red"
          type="out"
        />

        <SummaryCard
          title="Locations"
          value={totalLocations}
          variant="purple"
          type="location"
        />
      </div>

      <div className="animate-fade-in bg-white rounded-2xl shadow-sm border p-4">
        <div className="flex items-center gap-2 mb-4">
          <CubeIcon className="w-5 h-5 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-700">
            Item-wise Available Stock
          </h3>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-slate-500">
              <th className="py-2 text-left">Item</th>
              <th className="py-2">SKU</th>
              <th className="py-2 text-right">Available Qty</th>
            </tr>
          </thead>
          <tbody>
            {itemWiseStock.map((item) => (
              <tr key={item.sku} className="border-b last:border-0">
                <td className="py-2 font-medium text-slate-800">
                  {item.product_name}
                </td>
                <td className="py-2 text-center">{item.sku}</td>
                <td className="py-2 text-right font-semibold">
                  {item.quantity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="animate-fade-in bg-white rounded-2xl shadow-sm border p-4">
        <div className="flex items-center gap-2 mb-4">
          <CubeIcon className="w-5 h-5 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-700">
            Location / Warehouse-wise Stock
          </h3>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-slate-500">
              <th className="py-2 text-left">Warehouse</th>
              <th className="py-2 text-right">Total Items</th>
              <th className="py-2 text-right">Total Stock</th>
            </tr>
          </thead>
          <tbody>
            {warehouseWiseStock.map((w) => (
              <tr key={w.warehouse_id} className="border-b last:border-0">
                <td className="py-2 font-medium text-slate-800">
                  {w.warehouse_name}
                </td>
                <td className="py-2 text-right">{w.totalItems}</td>
                <td className="py-2 text-right font-semibold">{w.totalQty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {lowStock.length > 0 && (
        <div className="animate-fade-in bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-2 mb-3">
            <ChartBarIcon className="w-5 h-5 text-red-600" />
            <h3 className="text-lg font-semibold text-red-600">
              Low Stock Alerts
            </h3>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-600 border-b">
                <th className="py-2">Product</th>
                <th className="py-2">SKU</th>
                <th className="py-2 text-right">Qty</th>
                <th className="py-2 text-right">Threshold</th>
                <th className="py-2">Location</th>
              </tr>
            </thead>
            <tbody>
              {lowStock.map((item) => (
                <tr key={item.id} className="border-b last:border-0">
                  <td className="py-2 font-medium text-slate-800">
                    {item.product_name}
                  </td>
                  <td className="py-2">{item.sku}</td>
                  <td className="py-2 text-right text-red-600 font-semibold">
                    {item.quantity}
                  </td>
                  <td className="py-2 text-right">{item.threshold}</td>
                  <td className="py-2">{item.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
        <MovementSummaryChart data={movementSummary} />
      </div>
      <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
        <RecentMovementsTable data={movements} />
      </div>
    </div>
  );
};

export default Dashboard;
