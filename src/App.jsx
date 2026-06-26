import React from 'react'
import { useState } from 'react';
import TodoList from './components/TodoList'
import './App.css'
import { createTheme , ThemeProvider } from '@mui/material'
import { TodosContext } from './contexts/TodosContext'
import { v4 as uuidv4 } from "uuid";

const theme = createTheme({
  typography: {
    fontFamily: 'Alexandria',
  }})

const App = () => {
  const initialTodos = [
    {}]
const [todos, setTodos] = React.useState(initialTodos);
  return (
<TodosContext.Provider value={{ todos, setTodos }}>
    <ThemeProvider theme={theme}>
      <div className='app'>
         <TodoList/>
      </div>
    </ThemeProvider>
  </TodosContext.Provider>
)} 

export default App
