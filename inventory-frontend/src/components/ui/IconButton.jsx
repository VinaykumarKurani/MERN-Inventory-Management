// const IconButton = ({ onClick, color, children }) => {
//   const colorMap = {
//     blue: "hover:text-blue-600",
//     red: "hover:text-red-600",
//   };

//   return (
//     <button
//       onClick={onClick}
//       className={`text-gray-500 transition ${colorMap[color]}`}
//     >
//       {children}
//     </button>
//   );
// };

// export default IconButton;
import { Pencil, Trash2 } from "lucide-react";

const IconButton = ({ type, onClick }) => {
  const Icon = type === "edit" ? Pencil : Trash2;
  const color = type === "edit" ? "hover:text-blue-600" : "hover:text-red-600";

  return (
    <button onClick={onClick} className={`text-gray-500 transition ${color}`}>
      <Icon size={18} />
    </button>
  );
};

export default IconButton;
