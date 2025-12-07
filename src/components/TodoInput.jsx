import React from 'react';
import { Plus } from 'lucide-react';
import { PRIORITIES } from '../constants/Priorities';
import { CATEGORIES } from '../constants/Categories';

const TodoInput = ({ input, setInput, addTodo, priority, setPriority, category, setCategory }) => (
  <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
    <div className="space-y-4">
      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="What needs to be done?"
          className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors text-lg"
        />
        <button
          onClick={addTodo}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="flex gap-3 flex-wrap">
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none"
        >
          {Object.values(PRIORITIES).map(p => (
            <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)} Priority</option>
          ))}
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none"
        >
          {Object.values(CATEGORIES).map(c => (
            <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
          ))}
        </select>
      </div>
    </div>
  </div>
);

export default TodoInput;
