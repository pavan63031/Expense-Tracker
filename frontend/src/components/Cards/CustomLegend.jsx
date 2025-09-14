import React from 'react'

const CustomLegend = ({ payload }) => {
  return (
    <div className="flex flex-col gap-2 mt-3">
      {payload.map((entry, index) => (
        <div
          key={`legend-${index}`}
          className="flex items-center gap-2 text-sm text-gray-700"
        >
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          ></div>
          <span>{entry.value}</span>
        </div>
      ))}
    </div>
  )
}

export default CustomLegend
