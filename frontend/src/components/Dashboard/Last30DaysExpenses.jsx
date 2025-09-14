import React, { useEffect, useState } from "react";
import { prepareExpenseBarChartData } from "../../utils/helper";
import CustomBarChart from "../Cards/CustomBarChart";

const Last30DaysExpenses = ({ data }) => {
  console.log(data);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareExpenseBarChartData(data);
    setChartData(result);
  }, [data]);

  return (
    <div className="p-5 bg-white rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-lg font-semibold text-gray-800">
          Last 30 Days Expenses
        </h5>
        <span className="text-sm text-gray-500">
          {data?.length || 0} categories
        </span>
      </div>

      {/* Chart */}
      <div className="h-72">
        <CustomBarChart data={chartData} />
      </div>
    </div>
  );
};

export default Last30DaysExpenses;
