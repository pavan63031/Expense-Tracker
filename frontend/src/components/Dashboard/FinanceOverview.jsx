import React from 'react'
import CustomPieChart from '../Cards/CustomPieChart'

const COLORS = ['#875CF5', '#FA2C37', '#FF6900']

const FinanceOverview = ({ totalBalance, totalIncome, totalExpense }) => {
  const balanceData = [
    { name: 'Total Balance', amount: totalBalance },
    { name: 'Total Expenses', amount: totalExpense },
    { name: 'Total Income', amount: totalIncome },
  ]

  return (
    <div className="p-5 bg-white rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
      <h5 className="text-lg font-semibold text-gray-800 mb-4">
        Financial Overview
      </h5>

      {/* Chart container controls size */}
      <div className="h-80 w-full flex items-center justify-center">
        <CustomPieChart
          data={balanceData}
          label="Total Balance"
          totalAmount={`₹${totalBalance}`}
          colors={COLORS}
          showTextAnchor
        />
      </div>
    </div>
  )
}

export default FinanceOverview
