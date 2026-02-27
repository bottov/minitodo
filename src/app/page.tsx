'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PlusIcon, TrashIcon, CheckIcon } from '@heroicons/react/24/outline';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [isClient, setIsClient] = useState(false);

  // Проверяем, что мы на клиенте
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Загрузка данных из localStorage при инициализации
  useEffect(() => {
    if (!isClient) return;

    try {
      const savedTodos = localStorage.getItem('todos');
      console.log('Loading todos from localStorage:', savedTodos);
      if (savedTodos) {
        const parsedTodos = JSON.parse(savedTodos);
        console.log('Parsed todos:', parsedTodos);
        setTodos(parsedTodos);
      }
    } catch (error) {
      console.error('Error loading todos:', error);
    }
  }, [isClient]);

  // Сохранение данных в localStorage при изменении todos
  useEffect(() => {
    if (!isClient) return;

    try {
      console.log('Saving todos to localStorage:', todos);
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  }, [todos, isClient]);

  const addTodo = () => {
    if (newTodo.trim()) {
      const newTodoItem = { id: Date.now(), text: newTodo, completed: false };
      console.log('Adding new todo:', newTodoItem);
      setTodos(prevTodos => [...prevTodos, newTodoItem]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id: number) => {
    console.log('Toggling todo:', id);
    setTodos(prevTodos => 
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    console.log('Deleting todo:', id);
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  // Очистка всех задач (для тестирования)
  const clearAllTodos = () => {
    console.log('Clearing all todos');
    setTodos([]);
    localStorage.removeItem('todos');
  };

  // Если мы еще не на клиенте, показываем загрузку
  if (!isClient) {
    return (
      <main className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-2xl mx-auto text-center">
          Loading...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-8 text-gray-800"
        >
          Твои делишки
        </motion.h1>

        <div className="flex gap-2 mb-8">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Новое делишко"
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addTodo}
            className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-600 transition-colors"
          >
            <PlusIcon className="w-5 h-5" />
            Add
          </motion.button>
        </div>

        {todos.length > 0 && (
          <div className="mb-4 text-right">
            <button
              onClick={clearAllTodos}
              className="text-red-500 hover:text-red-600 text-sm"
            >
              Очистить
            </button>
          </div>
        )}

        <div className="space-y-3">
          {todos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                    ${todo.completed ? 'bg-secondary border-secondary' : 'border-gray-300'}`}
                >
                  {todo.completed && <CheckIcon className="w-4 h-4 text-white" />}
                </button>
                <span className={`${todo.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                  {todo.text}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-600"
              >
                <TrashIcon className="w-5 h-5" />
              </motion.button>
            </motion.div>
          ))}
        </div>

        {todos.length === 0 && (
          <div className="text-center text-gray-500 mt-8">
            Ещё нет делишек. Скорее добавь!
          </div>
        )}
      </div>
    </main>
  );
} 
