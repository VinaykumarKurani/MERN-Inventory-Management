const Modal = ({ children, onClose, width = "w-[420px]" }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${width} bg-white rounded-2xl shadow-xl p-6 animate-scaleIn`}
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
