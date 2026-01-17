import {
  CubeIcon,
  ArchiveBoxIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const ICONS = {
  products: CubeIcon,
  stock: ArchiveBoxIcon,
  low: ExclamationTriangleIcon,
  out: XCircleIcon,
  location: MapPinIcon,
};

const ACCENTS = {
  blue: "bg-indigo-500",
  green: "bg-emerald-500",
  amber: "bg-amber-500",
  red: "bg-red-500",
  purple: "bg-purple-500",
};

const ICON_BG = {
  blue: "bg-indigo-50 text-indigo-600",
  green: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
  red: "bg-red-50 text-red-600",
  purple: "bg-purple-50 text-purple-600",
};

const SummaryCard = ({ title, value, variant, type }) => {
  const Icon = ICONS[type];

  return (
    <div
      className="relative bg-white rounded-xl border border-slate-200
      p-5 shadow-sm transition-all duration-300
      hover:shadow-md hover:-translate-y-0.5"
    >
      {/* Accent bar */}
      <div
        className={`absolute left-0 top-0 h-full w-1 rounded-l-xl ${ACCENTS[variant]}`}
      />

      <div className="flex items-center justify-between">
        {/* Text */}
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-800">
            {value}
          </h2>
        </div>

        {/* Icon */}
        <div className={`p-3 rounded-lg ${ICON_BG[variant]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
