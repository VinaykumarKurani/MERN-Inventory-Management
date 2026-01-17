import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ChartBarIcon } from "@heroicons/react/24/outline";

const COLORS = {
  IN: "#a5b4fc",
  OUT: "#fdba74",
  TRANSFER: "#5eead4",
};

const LEGEND = [
  { label: "Inward", key: "IN" },
  { label: "Outward", key: "OUT" },
  { label: "Transfer", key: "TRANSFER" },
];

const MovementSummaryChart = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
      <div className="flex items-center gap-2 mb-4">
        <ChartBarIcon className="w-5 h-5 text-slate-600" />
        <h3 className="text-lg font-semibold text-slate-700">
          Inventory Movement Summary
        </h3>
      </div>

      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap={30}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="movement_type" tick={{ fill: "#475569" }} />
            <YAxis tick={{ fill: "#475569" }} />
            <Tooltip
              cursor={{ fill: "#f1f5f9" }}
              contentStyle={{
                backgroundColor: "#ffffff",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                fontSize: "14px",
              }}
            />
            <Bar dataKey="total_quantity" radius={[8, 8, 0, 0]} opacity={0.9}>
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[entry.movement_type]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🔽 CUSTOM LEGEND */}
      <div className="flex justify-center gap-6 mt-4">
        {LEGEND.map((item) => (
          <div key={item.key} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[item.key] }}
            />
            <span className="text-sm text-slate-600">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovementSummaryChart;
