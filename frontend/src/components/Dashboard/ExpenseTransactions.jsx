import React from "react";
import { LuArrowRight } from "react-icons/lu";
import { LuWallet } from "react-icons/lu"; // Example icon for expenses

const ExpenseTransactions = ({ transactions, onSeeMore }) => {
  return (
    <div className="p-5 bg-white rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-lg font-semibold text-gray-800">Expenses</h5>
        <button
          onClick={onSeeMore}
          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 transition"
        >
          See All <LuArrowRight size={16} />
        </button>
      </div>

      {/* Transaction List */}
      {transactions?.length > 0 ? (
        <div className="space-y-3">
          {transactions.slice(0, 5).map((item, index) => (
            <div
              key={item._id || index}
              className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-xl px-4 py-3 transition cursor-pointer shadow-sm"
            >
              {/* Left side with icon + category */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-100 text-red-600">
                  <LuWallet size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{item.category}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(item.date).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* Right side with amount */}
              <p className="text-sm font-semibold text-red-600">- ₹{item.amount}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500 italic text-center py-6">
          No recent expenses
        </p>
      )}
    </div>
  );
};

export default ExpenseTransactions;
