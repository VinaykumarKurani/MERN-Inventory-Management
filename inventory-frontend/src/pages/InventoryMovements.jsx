import { useEffect, useState } from "react";
import {
  getMovements,
  createMovement,
  deleteMovement,
  updateMovement,
} from "../services/inventoryMovementService";
import { getWarehouses } from "../services/warehouseService";
import { getInventory } from "../services/inventoryService";
import MovementForm from "../components/MovementForm";

import Modal from "../components/ui/Modal";
import IconButton from "../components/ui/IconButton";
import ConfirmDialogue from "../components/ui/ConfirmDialogue";

const InventoryMovements = () => {
  const [movements, setMovements] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editMovement, setEditMovement] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchData = async () => {
    try {
      const [movRes, invRes, warehouseRes] = await Promise.all([
        getMovements(),
        getInventory(),
        getWarehouses(),
      ]);

      setMovements(movRes.data.data || []);
      setInventory(invRes.data.data || []);
      setWarehouses(warehouseRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <p>Loading movements...</p>;

  return (
    <div>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Inventory Movements
          </h1>
          <p className="text-gray-500 text-sm">
            Track inward, outward and transfers
          </p>
        </div>

        <button
          onClick={() => {
            setEditMovement(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition"
        >
          + Add Movement
        </button>
      </div>

      {/* TABLE */}
      <div className="animate-fade-in bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider">
            <tr>
              <th className="px-6 py-4 text-left">Item</th>
              <th className="px-6 py-4 text-left">Type</th>
              <th className="px-6 py-4 text-center">Qty</th>
              <th className="px-6 py-4">From</th>
              <th className="px-6 py-4">To</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {movements.length === 0 && (
              <tr>
                <td colSpan="7" className="p-6 text-center text-gray-500">
                  No movement records
                </td>
              </tr>
            )}

            {movements.map((m) => (
              <tr
                key={m.id}
                className="border-b group hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-medium">{m.product_name}</td>

                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold
                      ${
                        m.movement_type === "IN"
                          ? "bg-indigo-100 text-indigo-700"
                          : m.movement_type === "OUT"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-teal-100 text-teal-700"
                      }`}
                  >
                    {m.movement_type}
                  </span>
                </td>

                <td className="px-6 py-4 text-center font-medium">
                  {m.quantity}
                </td>

                <td className="px-6 py-4 text-center">
                  {m.from_location || "-"}
                </td>
                <td className="px-6 py-4 text-center">
                  {m.to_location || "-"}
                </td>

                <td className="px-6 py-4 text-xs text-gray-500 text-center">
                  {new Date(m.created_at).toLocaleString()}
                </td>

                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition">
                    <IconButton
                      type="edit"
                      onClick={() => {
                        setEditMovement(m);
                        setShowForm(true);
                      }}
                    />

                    <IconButton
                      type="delete"
                      onClick={() => setConfirmDelete(m)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* DELETE CONFIRM */}
      {confirmDelete && (
        <ConfirmDialogue
          itemName={confirmDelete.product_name}
          onCancel={() => setConfirmDelete(null)}
          onConfirm={async () => {
            await deleteMovement(confirmDelete.id);
            setConfirmDelete(null);
            fetchData();
          }}
        />
      )}

      {/* FORM MODAL */}
      {showForm && (
        <Modal
          onClose={() => {
            setShowForm(false);
            setEditMovement(null);
          }}
        >
          <MovementForm
            inventory={inventory}
            warehouses={warehouses}
            initialData={editMovement}
            onClose={() => {
              setShowForm(false);
              setEditMovement(null);
            }}
            onSubmit={async (data) => {
              if (editMovement) {
                await updateMovement(editMovement.id, data);
              } else {
                await createMovement(data);
              }
              setShowForm(false);
              setEditMovement(null);
              fetchData();
            }}
          />
        </Modal>
      )}
    </div>
  );
};

export default InventoryMovements;
