import { ArrowsRightLeftIcon } from "@heroicons/react/24/outline";

const RecentMovementsTable = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-2">Recent Movements</h3>
        <p className="text-sm text-slate-500">
          No recent inventory movements available.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mt-6 border border-slate-200">
      <div className="flex items-center gap-2 mb-4">
        <ArrowsRightLeftIcon className="w-5 h-5 text-slate-600" />
        <h3 className="text-lg font-semibold text-slate-700">
          Recent Movements
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-100 text-slate-600">
              <th className="px-4 py-3 text-left font-medium">Product</th>
              <th className="px-4 py-3 text-left font-medium">Type</th>
              <th className="px-4 py-3 text-left font-medium">From Location</th>
              <th className="px-4 py-3 text-left font-medium">To Location</th>
              <th className="px-4 py-3 text-left font-medium">Quantity</th>
              <th className="px-4 py-3 text-left font-medium">Date</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {data.map((row, index) => (
              <tr key={row.id} className="hover:bg-slate-50 transition">
                {/* Product */}
                <td className="px-4 py-3 font-medium text-slate-700">
                  {row.product_name}
                </td>

                {/* Movement Type Badge */}
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold
                      ${
                        row.movement_type === "IN"
                          ? "bg-indigo-100 text-indigo-700"
                          : row.movement_type === "OUT"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-teal-100 text-teal-700"
                      }`}
                  >
                    {row.movement_type}
                  </span>
                </td>

                {/* From Location */}
                <td className="px-4 py-3 text-slate-700">
                  {row.from_location}
                </td>

                {/* To Location */}
                <td className="px-4 py-3 text-slate-700">{row.to_location}</td>

                {/* Quantity */}
                <td className="px-4 py-3 text-slate-700">{row.quantity}</td>

                {/* Date */}
                <td className="px-4 py-3 text-slate-500">
                  {new Date(row.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentMovementsTable;
