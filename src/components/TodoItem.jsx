import React from 'react';
import { CheckCircle2, Circle, Trash2, Calendar } from 'lucide-react';

const TodoItem = ({ todo, toggleTodo, deleteTodo, priorityColors, categoryIcons }) => (
  <div className={`p-4 hover:bg-gray-50 transition-colors ${todo.completed ? 'bg-gray-50' : ''}`}>
    <div className="flex items-start gap-3">
      <button onClick={() => toggleTodo(todo.id)} className="mt-1 shrink-0">
        {todo.completed ? <CheckCircle2 className="text-green-500" size={24} /> : <Circle className="text-gray-400 hover:text-indigo-500" size={24} />}
      </button>

      <div className="flex-1 min-w-0">
        <div className={`text-lg ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
          {todo.text}
        </div>

        <div className="flex flex-wrap gap-2 mt-2">
          <span className={`px-2 py-1 rounded-md text-xs font-medium border ${priorityColors[todo.priority]}`}>
            {todo.priority.toUpperCase()}
          </span>
          <span className="px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 border border-gray-300">
            {categoryIcons[todo.category]} {todo.category}
          </span>
          <span className="px-2 py-1 rounded-md text-xs text-gray-500">
            <Calendar size={12} className="inline mr-1" />
            {new Date(todo.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <button onClick={() => deleteTodo(todo.id)} className="shrink-0 text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors">
        <Trash2 size={20} />
      </button>
    </div>
  </div>
);

export default TodoItem;
