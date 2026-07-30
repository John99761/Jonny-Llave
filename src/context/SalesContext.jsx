import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

const SalesContext = createContext();

export const useSales = () => useContext(SalesContext);

export const SalesProvider = ({ children }) => {
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSales();
    }, []);

    const fetchSales = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('sales')
            .select('*')
            .order('date', { ascending: false });

        if (error) {
            console.error('Error fetching sales:', error);
        } else {
            const mappedData = (data || []).map(s => ({
                id: s.id,
                date: s.date,
                total: s.total,
                itemId: s.item_id,
                itemName: s.item_name,
                itemBrand: s.item_brand,
                itemCategory: s.item_category,
                quantity: s.quantity,
                price: s.price
            }));
            setSales(mappedData);
        }
        setLoading(false);
    };

    const addSale = async (sale) => {
        const newSale = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            item_id: sale.itemId,
            item_name: sale.itemName,
            item_brand: sale.itemBrand,
            item_category: sale.itemCategory,
            quantity: Number(sale.quantity),
            price: Number(sale.price),
            total: Number(sale.price) * Number(sale.quantity),
        };

        const { error } = await supabase
            .from('sales')
            .insert([newSale]);

        if (error) {
            console.error('Error adding sale:', error);
            alert('Error al registrar venta: ' + error.message);
        } else {
            // Map back to camelCase for local state consistency if needed, 
            // but the app seems to expect camelCase from fetchSales. 
            // Let's check fetchSales mapping.
            setSales((prev) => [sale, ...prev]);
            fetchSales(); // Refresh to get correct mapping from DB
        }
    };

    return (
        <SalesContext.Provider value={{ sales, addSale, loading }}>
            {children}
        </SalesContext.Provider>
    );
};
