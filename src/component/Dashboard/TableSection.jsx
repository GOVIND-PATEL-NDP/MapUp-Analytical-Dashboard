import React from "react";
import { TrendingDown, TrendingUp } from "lucide-react";

const TableSection = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="p-6 text-center text-slate-500 dark:text-slate-400">
        No EV data available
      </div>
    );
  }

  // 1. Group by Make + Model
  const modelCounts = data.reduce((acc, d) => {
    const modelKey = `${d.Make} ${d.Model}`;

    if (!acc[modelKey]) {
      acc[modelKey] = { name: modelKey, sales: 0, electricRange: 0 };
    }

    acc[modelKey].sales += 1;
    acc[modelKey].electricRange += parseInt(d["Electric Range"] || 0, 10);

    return acc;
  }, {});

  // 2. Convert to array and sort
  const topEVModels = Object.values(modelCounts)
    .map((m) => ({
      ...m,
      avgRange: m.sales > 0 ? Math.round(m.electricRange / m.sales) : 0,
      trend: m.sales % 2 === 0 ? "up" : "down", // placeholder logic
      change: m.sales % 2 === 0 ? "+5%" : "-3%", // placeholder logic
    }))
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Top EV Models */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Top EV Models
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Based on registration count
              </p>
            </div>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>
          </div>
        </div>

        {/* Dynamic Data */}
        <div className="p-6 space-y-4">
          {topEVModels.map((ev, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-slate-800 dark:text-white">
                  {ev.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Sales: {ev.sales} | Avg Range: {ev.avgRange} mi
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1">
                  {ev.trend === "up" ? (
                    <TrendingUp className="w-3 h-3 text-emerald-500" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-500" />
                  )}
                  <span
                    className={`text-xs font-medium ${
                      ev.trend === "up" ? "text-emerald-500" : "text-red-500"
                    }`}
                  >
                    {ev.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TableSection;
