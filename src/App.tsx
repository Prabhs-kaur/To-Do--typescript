import { useState } from 'react';
import Todos from './components/Todos'
import './App.css';

import NewTodo from './components/NewTodo';

function App() {

const  [todos, setTodos]= useState();

  const addTodoHandler = (todoText: string ) =>{};

  return (
    <div>
      <NewTodo onAddTodo={addTodoHandler}/>
     
    </div>
  );
}

export default App;
