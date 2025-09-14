import React from "react";
import { LuArrowRight } from "react-icons/lu";
import moment from "moment";
import TransactionInfoCard from "../Cards/TransactionInfoCard";

function RecentTransactions({ transactions, onSeeMore }) {
  // console.log("Transactions received:", transactions);
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-lg font-semibold text-gray-800">
          Recent Transactions
        </h5>
        <button
          onClick={onSeeMore}
          className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium transition"
        >
          See All <LuArrowRight size={16} />
        </button>
      </div>

      {/* Transaction list */}
      <div className="space-y-3">
        {transactions?.length > 0 ? (
          transactions.slice(0, 5).map((item) => (
            <TransactionInfoCard
              key={item._id}
              title={item.type === "expense" ? item.category : item.source}
              icon={item.icon}
              date={moment(item.date).format("DD MMM YYYY")}
              amount={item.amount}
              type={item.type}
              hideDeleteBtn
            />
          ))
        ) : (
          <p className="text-gray-500 text-sm text-center py-4">
            No recent transactions
          </p>
        )}
      </div>
    </div>
  );
}

export default RecentTransactions;
