const WarehouseSelect = ({ label, name, value, warehouses, onChange }) => {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>

      <select
        name={name}
        value={value || ""}
        onChange={onChange}
        className="w-full border p-2"
        required
      >
        <option value="">Select Warehouse</option>
        {warehouses.map((w) => (
          <option key={w.id} value={w.id}>
            {w.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default WarehouseSelect;
