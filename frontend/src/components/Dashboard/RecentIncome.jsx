import React from 'react'
import { LuArrowRight } from 'react-icons/lu'
import moment from 'moment'
import TransactionInfoCard from '../Cards/TransactionInfoCard'

const RecentIncome = ({ transactions, onSeeMore }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-lg font-semibold text-gray-800">Income</h5>
        <button
          onClick={onSeeMore}
          className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
        >
          See All <LuArrowRight size={16} />
        </button>
      </div>

      {/* Transactions List */}
      {transactions?.length > 0 ? (
        <div className="space-y-3">
          {transactions.slice(0, 5).map((item) => (
            <TransactionInfoCard
              key={item._id}
              title={item.source}
              icon={item.icon}
              date={moment(item.date).format("DD MMM YYYY")}
              amount={item.amount}
              type="income"
              hideDeleteBtn
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-sm text-center py-4">
          No recent transactions
        </p>
      )}
    </div>
  )
}

export default RecentIncome
