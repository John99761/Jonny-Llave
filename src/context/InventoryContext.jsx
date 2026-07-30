import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

const InventoryContext = createContext();

export const useInventory = () => useContext(InventoryContext);

export const InventoryProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('inventory')
      .select('*')
      .order('name', { ascending: true });

    if (error) {
      console.error('Error fetching inventory:', error);
    } else {
      setItems(data || []);
    }
    setLoading(false);
  };

  const addItem = async (item) => {
    const newItem = { ...item, id: Date.now().toString(), stock: Number(item.stock) };

    const { error } = await supabase
      .from('inventory')
      .insert([newItem]);

    if (error) {
      console.error('Error adding inventory item:', error);
      alert('Error al guardar en el inventario: ' + error.message);
    } else {
      fetchInventory();
    }
  };

  const updateItem = async (id, updatedItem) => {
    const { error } = await supabase
      .from('inventory')
      .update(updatedItem)
      .eq('id', id);

    if (error) {
      console.error('Error updating inventory item:', error);
    } else {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...updatedItem } : item)));
    }
  };

  const deleteItem = async (id) => {
    const { error } = await supabase
      .from('inventory')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting inventory item:', error);
    } else {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const adjustStock = async (id, amount) => {
    const item = items.find(i => i.id === id);
    if (!item) return;

    const newStock = Math.max(0, item.stock + amount);

    const { error } = await supabase
      .from('inventory')
      .update({ stock: newStock })
      .eq('id', id);

    if (error) {
      console.error('Error adjusting stock:', error);
    } else {
      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, stock: newStock } : item
        )
      );
    }
  };

  return (
    <InventoryContext.Provider value={{ items, addItem, updateItem, deleteItem, adjustStock, loading }}>
      {children}
    </InventoryContext.Provider>
  );
};
