import React, { useEffect, useState } from 'react'
import CustomPieChart from '../Cards/CustomPieChart'

const RecentIncomeWithChart = ({ data, totalIncome }) => {
  const [chartData, setChartData] = useState([]);
  const colors = ["#FF8042", "#0088FE", "#00C49F", "#FFBB28", "#AF19FF"];

  const prepareChartData = () => {
    if (!data) return;

    const dataArr = data.map((item) => ({
      name: item?.source,
      amount: item?.amount,   // ✅ renamed back to "amount"
    }));

    setChartData(dataArr);
  };

  useEffect(() => {
    prepareChartData();
  }, [data]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
      <div className="mb-4">
        <h5 className="text-lg font-semibold text-gray-800">Last 60 Days Income</h5>
        <p className="text-sm text-gray-500">
          Total Income: <span className="font-bold text-green-600">₹{totalIncome}</span>
        </p>
      </div>

      <div className="flex justify-center h-64">
        <CustomPieChart 
          data={chartData}
          colors={colors}
          totalAmount={`₹${totalIncome}`}
          showTextAnchor
        />
      </div>
    </div>
  )
}

export default RecentIncomeWithChart
