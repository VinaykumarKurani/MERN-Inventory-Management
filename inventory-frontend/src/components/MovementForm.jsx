import { useState, useEffect } from "react";
import WarehouseSelect from "./WarehouseSelect";

const MovementForm = ({
  inventory,
  onClose,
  onSubmit,
  initialData,
  warehouses,
}) => {
  const [form, setForm] = useState({
    inventory_id: "",
    movement_type: "IN",
    quantity: "",
    from_location: "",
    to_location: "",
    from_warehouse_id: "",
    to_warehouse_id: "",
  });

  const isInward = form.movement_type === "IN";
  const isOutward = form.movement_type === "OUT";
  const isTransfer = form.movement_type === "TRANSFER";

  useEffect(() => {
    if (initialData) {
      setForm({
        inventory_id: initialData.inventory_id || "",
        movement_type: initialData.movement_type || "IN",
        quantity: initialData.quantity || "",
        from_location: initialData.from_location || "",
        to_location: initialData.to_location || "",
        from_warehouse_id: "",
        to_warehouse_id: "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // 🔥 MISSING BEFORE

    const payload = {
      inventory_id: Number(form.inventory_id),
      movement_type: form.movement_type,
      quantity: Number(form.quantity),
    };

    if (isInward) {
      payload.from_location = form.from_location;
      payload.to_warehouse_id = Number(form.to_warehouse_id);
    }

    if (isOutward) {
      payload.from_warehouse_id = Number(form.from_warehouse_id);
      payload.to_location = form.to_location;
    }

    if (isTransfer) {
      payload.from_warehouse_id = Number(form.from_warehouse_id);
      payload.to_warehouse_id = Number(form.to_warehouse_id);
    }

    onSubmit(payload);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl w-[420px] p-6 animate-scaleIn space-y-4"
      >
        <h2 className="text-xl font-bold mb-4">
          {initialData ? "Edit Inventory Movement" : "Add Inventory Movement"}
        </h2>

        <select
          name="inventory_id"
          disabled={!!initialData}
          value={form.inventory_id}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-black transition"
          required
        >
          <option value="">Select Item</option>
          {inventory.map((i) => (
            <option key={i.id} value={i.id}>
              {i.product_name}
            </option>
          ))}
        </select>

        <select
          name="movement_type"
          disabled={!!initialData}
          value={form.movement_type}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-black transition"
        >
          <option value="IN">IN</option>
          <option value="OUT">OUT</option>
          <option value="TRANSFER">TRANSFER</option>
        </select>

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-black transition"
          required
        />

        {/* FROM */}
        {(isOutward || isTransfer) && (
          <WarehouseSelect
            label="From Warehouse"
            name="from_warehouse_id"
            value={form.from_warehouse_id}
            warehouses={warehouses}
            onChange={handleChange}
          />
        )}

        {isInward && (
          <input
            type="text"
            name="from_location"
            placeholder="From Location"
            value={form.from_location}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-black transition"
            required
          />
        )}

        {/* TO */}
        {(isInward || isTransfer) && (
          <WarehouseSelect
            label="To Warehouse"
            name="to_warehouse_id"
            value={form.to_warehouse_id}
            warehouses={warehouses}
            onChange={handleChange}
          />
        )}

        {isOutward && (
          <input
            type="text"
            name="to_location"
            placeholder="To Location"
            value={form.to_location}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-black transition"
            required
          />
        )}

        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-black text-white hover:bg-gray-800 transition"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default MovementForm;
