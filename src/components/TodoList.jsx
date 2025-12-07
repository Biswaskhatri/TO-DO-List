import React from 'react';
import TodoItem from './TodoItem';
import { Circle } from 'lucide-react';

const TodoList = ({ filteredTodos, toggleTodo, deleteTodo, priorityColors, categoryIcons }) => {
  if (filteredTodos.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden p-12 text-center text-gray-500">
        <Circle size={64} className="mx-auto mb-4 text-gray-300" />
        <p className="text-lg">No tasks found. Add your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden divide-y divide-gray-100">
      {filteredTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          priorityColors={priorityColors}
          categoryIcons={categoryIcons}
        />
      ))}
    </div>
  );
};

export default TodoList;
