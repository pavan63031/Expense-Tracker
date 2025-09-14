import React from "react";
import { LuDownload } from "react-icons/lu";
import TransactionInfoCard from "../components/Cards/TransactionInfoCard";
import moment from "moment";

const IncomeList = ({ transactions, onDelete, onDownload }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h5 className="text-xl font-semibold text-gray-800">Income Sources</h5>
        <button
          onClick={onDownload}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow hover:bg-green-700 transition"
        >
          <LuDownload className="text-lg" />
          Download
        </button>
      </div>

      {/* Income Cards */}
      {transactions?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {transactions.slice(0, 5).map((item) => (
            <TransactionInfoCard
              key={item._id}
              title={item.source}
              icon={item.icon}
              date={moment(item.date).format("DD MMM YYYY")}
              amount={item.amount}
              type="income"
              onDelete={() => onDelete(item._id)}
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-sm text-center py-4 italic">
          No recent income transactions
        </p>
      )}
    </div>
  );
};

export default IncomeList;
