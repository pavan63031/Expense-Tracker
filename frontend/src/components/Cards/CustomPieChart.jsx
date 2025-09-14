import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import CustomToolTip from "./CustomToolTip";

const CustomPieChart = ({ data, totalAmount, colors, showTextAnchor }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="amount"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius="70%"
          innerRadius="50%"
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>

        {/* Tooltip */}
        <Tooltip
          contentStyle={{
            backgroundColor: "#fff",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            border: "none",
          }}
          content={CustomToolTip}
        />

        {/* Legend - horizontal */}
        <Legend
          layout="horizontal"
          align="center"
          verticalAlign="bottom"
          iconType="circle"
        />

        {/* Center Text */}
        {showTextAnchor && (
          <text
            x="50%"
            y="50%"
            dy={6}
            textAnchor="middle"
            fill="#111"
            fontSize="18px"
            fontWeight="700"
          >
            {totalAmount}
          </text>
        )}
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CustomPieChart;
