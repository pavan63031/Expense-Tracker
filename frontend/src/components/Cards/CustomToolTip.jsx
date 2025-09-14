import React from 'react'

const CustomToolTip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-md text-sm">
        <p className="font-medium text-gray-800">{payload[0].name}</p>
        <p className="text-gray-600">
          Amount: <span className="font-semibold text-blue-600">${payload[0].value}</span>
        </p>
      </div>
    )
  }
  return null
}

export default CustomToolTip
