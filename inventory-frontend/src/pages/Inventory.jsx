import { useEffect, useState } from "react";
import {
  getInventory,
  createInventory,
  updateInventory,
  deleteInventory,
} from "../services/inventoryService";
import { getWarehouses } from "../services/warehouseService";
import InventoryForm from "../components/InventoryForm";
import Modal from "../components/ui/Modal";
import IconButton from "../components/ui/IconButton";
import ConfirmDialogue from "../components/ui/ConfirmDialogue";

const Inventory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [warehouses, setWarehouses] = useState([]);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchInventory = async () => {
    try {
      const [inventoryRes, warehouseRes] = await Promise.all([
        getInventory(),
        getWarehouses(),
      ]);

      setItems(inventoryRes.data.data || []);
      setWarehouses(warehouseRes.data.data || []);
    } catch (err) {
      console.error(err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleAdd = () => {
    setEditItem(null);
    setShowForm(true);
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setShowForm(true);
  };

  const handleSave = async (formData) => {
    try {
      if (editItem) {
        await updateInventory(editItem.id, formData);
      } else {
        await createInventory(formData);
      }
      setShowForm(false);
      fetchInventory();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save");
    }
  };

  if (loading) return <p>Loading inventory...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Inventory</h1>
          <p className="text-gray-500 text-sm">
            Manage products across warehouses
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition"
        >
          + Add Product
        </button>
      </div>

      <div className="animate-fade-in bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider">
            <tr>
              <th className="px-6 py-4 text-left">Product</th>
              <th className="px-6 py-4 text-left">Warehouse</th>
              <th className="px-6 py-4 text-right">Qty</th>
              <th className="px-6 py-4 text-right">Threshold</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No inventory records
                </td>
              </tr>
            )}

            {items.map((item) => (
              <tr
                key={item.id}
                className="border-b group hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900">
                      {item.product_name}
                    </p>
                    <p className="text-xs text-gray-500">{item.sku}</p>
                  </div>
                </td>

                <td className="p-2">{item.warehouse_name}</td>

                <td className="px-6 py-4 text-right">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
                      ${
                        item.quantity < item.threshold
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                  >
                    {item.quantity}
                  </span>
                </td>

                <td className="p-2 text-right">{item.threshold}</td>

                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition">
                    <IconButton type="edit" onClick={() => handleEdit(item)} />
                    <IconButton
                      type="delete"
                      onClick={() => setConfirmDelete(item)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {confirmDelete && (
        <ConfirmDialogue
          itemName={confirmDelete.product_name}
          onCancel={() => setConfirmDelete(null)}
          onConfirm={async () => {
            await deleteInventory(confirmDelete.id);
            setConfirmDelete(null);
            fetchInventory();
          }}
        />
      )}

      {showForm && (
        <Modal onClose={() => setShowForm(false)} width="max-w-xl">
          <InventoryForm
            onClose={() => setShowForm(false)}
            onSubmit={handleSave}
            initialData={editItem}
            warehouses={warehouses}
          />
        </Modal>
      )}
    </div>
  );
};

export default Inventory;
