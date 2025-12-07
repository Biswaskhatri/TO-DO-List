import React from 'react';

const StatsCards = ({ stats }) => (
  <div className="grid grid-cols-3 gap-4 mb-8">
    <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-indigo-500">
      <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
      <div className="text-sm text-gray-600">Total Tasks</div>
    </div>
    <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-green-500">
      <div className="text-2xl font-bold text-gray-800">{stats.active}</div>
      <div className="text-sm text-gray-600">Active</div>
    </div>
    <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-purple-500">
      <div className="text-2xl font-bold text-gray-800">{stats.completed}</div>
      <div className="text-sm text-gray-600">Completed</div>
    </div>
  </div>
);

export default StatsCards;
