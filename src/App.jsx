import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import TodoInput from './components/TodoInput';
import SearchFilter from './components/SearchFilter';
import TodoList from './components/TodoList';
import Footer from './components/Footer';

const App = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('personal');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem('todos')) || [];
    setTodos(savedTodos.sort((a,b) => b.createdAt - a.createdAt));
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;
    const newTodo = { id: Date.now(), text: input, completed: false, priority, category, createdAt: Date.now() };
    setTodos([newTodo, ...todos]);
    setInput('');
  };

  const toggleTodo = (id) => setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  const deleteTodo = (id) => setTodos(todos.filter(todo => todo.id !== id));

  const filteredTodos = useMemo(() => todos.filter(todo => {
    const matchesFilter = filter === 'all' ? true : filter === 'active' ? !todo.completed : todo.completed;
    return matchesFilter && todo.text.toLowerCase().includes(searchQuery.toLowerCase());
  }), [todos, filter, searchQuery]);

  const stats = useMemo(() => ({
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  }), [todos]);

  const priorityColors = { low: 'bg-blue-100 text-blue-700 border-blue-300', medium: 'bg-yellow-100 text-yellow-700 border-yellow-300', high: 'bg-red-100 text-red-700 border-red-300' };
  const categoryIcons = { personal: '👤', work: '💼', shopping: '🛒', health: '🏥' };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Header />
        <StatsCards stats={stats} />
        <TodoInput input={input} setInput={setInput} addTodo={addTodo} priority={priority} setPriority={setPriority} category={category} setCategory={setCategory} />
        <SearchFilter searchQuery={searchQuery} setSearchQuery={setSearchQuery} filter={filter} setFilter={setFilter} />
        <TodoList filteredTodos={filteredTodos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} priorityColors={priorityColors} categoryIcons={categoryIcons} />
        <Footer />
      </div>
    </div>
  );
};

export default App;
