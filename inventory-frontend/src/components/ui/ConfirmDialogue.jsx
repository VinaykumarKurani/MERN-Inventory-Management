import Modal from "./Modal";

const ConfirmDialogue = ({ itemName, onCancel, onConfirm }) => {
  return (
    <Modal onClose={onCancel}>
      <h3 className="text-lg font-semibold mb-2">Delete Inventory?</h3>

      <p className="text-gray-600 mb-6">
        Are you sure you want to delete{" "}
        <span className="font-semibold">{itemName}</span>? This action cannot be
        undone.
      </p>

      <div className="flex justify-end gap-3">
        <button
          onClick={onCancel}
          className="px-4 py-2 rounded-lg border hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={onConfirm}
          className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
        >
          Yes, Delete
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmDialogue;
