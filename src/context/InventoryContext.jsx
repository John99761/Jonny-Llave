import React, { createContext, useContext, useState, useEffect } from 'react';

const InventoryContext = createContext();

export const useInventory = () => useContext(InventoryContext);

export const InventoryProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('locksmith_inventory');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('locksmith_inventory', JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems((prev) => [...prev, { ...item, id: Date.now().toString(), stock: Number(item.stock) }]);
  };

  const updateItem = (id, updatedItem) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...updatedItem } : item)));
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const adjustStock = (id, amount) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, stock: Math.max(0, item.stock + amount) } : item
      )
    );
  };

  return (
    <InventoryContext.Provider value={{ items, addItem, updateItem, deleteItem, adjustStock }}>
      {children}
    </InventoryContext.Provider>
  );
};
