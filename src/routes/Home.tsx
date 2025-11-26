import React from "react";

export default function DashboardHome() {
  return (
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Welcome to your Dashboard
          </h2>

          <p className="text-gray-700 mb-6">
            This is your overview section. You can access all contracts overview or see them by unit from here.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <a href="/contracts" className="block p-4 bg-gray-300 border rounded-lg  transition-colors hover:bg-blue-400 hover:text-gray-800 cursor-pointer">
              <h3 className="font-semibold text-gray-700 mb-2">Contracts Summary</h3>
              <p className="text-sm text-gray-800">Watch all…</p>
            </a>
            <a href="/contract/1" className="block  p-4 bg-gray-300 border rounded-lg transition-colors hover:bg-blue-400 hover:text-gray-800 cursor-pointer">
              <h3 className="font-semibold text-gray-700 mb-2">Contract Details</h3>
              <p className="text-sm text-gray-800">See details…</p>
            </a>
          </div>
        </section>
  );
}
