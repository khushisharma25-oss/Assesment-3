import React, { createContext, useReducer, useContext } from 'react';

const initialState = {
  user: null, 
  expenses: [] 
};

function expenseReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload };
    case 'LOGOUT':
      return { ...state, user: null, expenses: [] }; // Clears dashboard on logout
    case 'ADD_EXPENSE':
      return { ...state, expenses: [...state.expenses, action.payload] };
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense.id !== action.payload)
      };
    default:
      return state;
  }
}

const ExpenseStateContext = createContext();
const ExpenseDispatchContext = createContext();

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  return (
    <ExpenseStateContext.Provider value={state}>
      <ExpenseDispatchContext.Provider value={dispatch}>
        {children}
      </ExpenseDispatchContext.Provider>
    </ExpenseStateContext.Provider>
  );
}
export const useExpenseState = () => useContext(ExpenseStateContext);
export const useExpenseDispatch = () => useContext(ExpenseDispatchContext);