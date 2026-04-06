import React, { createContext, useContext, useState } from "react";
import defaultTransactions from "../data/transactions";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(defaultTransactions);
  const [role, setRole] = useState("viewer");

  function addTransaction(tx) {
    const newTx = { ...tx, id: Date.now() };
    setTransactions((prev) => [...prev, newTx]);
  }

  function updateTransaction(updated) {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === updated.id ? updated : tx))
    );
  }

  return (
    <AppContext.Provider value={{ transactions, role, setRole, addTransaction, updateTransaction }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
