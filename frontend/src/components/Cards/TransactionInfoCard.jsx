import React from "react";
import {
  LuUtensils,
  LuTrendingUp,
  LuTrendingDown,
  LuTrash2,
} from "react-icons/lu";

const TransactionInfoCard = ({
  title,
  icon,
  date,
  amount,
  type,
  hideDeleteBtn,
  onDelete,
}) => {
  const getAmountStyles = () =>
    type === "income"
      ? "text-green-600 bg-green-100"
      : "text-red-600 bg-red-100";

  return (
    <div className="p-4 flex items-center justify-between border rounded-xl shadow-sm hover:shadow-md transition-all bg-white">
      {/* Left section */}
      <div className="flex items-center gap-4">
        {/* Icon container */}
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100">
          {icon ? (
            <img src={icon} alt="transaction icon" className="w-8 h-8" />
          ) : (
            <LuUtensils className="w-6 h-6 text-gray-600" />
          )}
        </div>

        {/* Title & Date */}
        <div>
          <p className="font-semibold text-gray-800">{title}</p>
          <p className="text-sm text-gray-500">{date}</p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Delete Button */}
        {!hideDeleteBtn && (
          <button
            onClick={onDelete}
            className="text-gray-400 hover:text-red-500 transition-colors"
          >
            <LuTrash2 size={18} />
          </button>
        )}

        {/* Amount */}
        <div
          className={`flex items-center gap-1 px-3 py-1 rounded-full font-semibold ${getAmountStyles()}`}
        >
          <h6>
            {type === "income" ? "+" : "-"}${amount}
          </h6>
          {type === "income" ? (
            <LuTrendingUp className="w-4 h-4" />
          ) : (
            <LuTrendingDown className="w-4 h-4" />
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionInfoCard;
