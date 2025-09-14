import React from 'react'
import { FaMoneyBillWave } from "react-icons/fa"; // Example icon

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex">
      {/* Left Section with image */}
      <div className="hidden md:flex w-1/2 bg-indigo-600 text-white flex-col justify-center items-center p-10">
        <FaMoneyBillWave className="text-6xl mb-6" />
        <h2 className="text-3xl font-bold mb-4">Expense Tracker</h2>
        <p className="text-lg text-indigo-100 text-center">
          Track your expenses, save money, and stay on top of your budget with ease.
        </p>
        <img
          src="https://img.freepik.com/free-vector/finance-app-concept-illustration_114360-25885.jpg"
          alt="Expense illustration"
          className="mt-8 max-w-sm rounded-lg shadow-lg"
        />
      </div>

      {/* Right Section with form */}
      <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-50">
        <div className="w-full max-w-md p-6">{children}</div>
      </div>
    </div>
  );
}

export default AuthLayout;
